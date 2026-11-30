#!/usr/bin/env python3
"""
Generate per-scene Indonesian voiceover via free Edge-TTS, concatenate with FFmpeg,
and build a frame-accurate Remotion timeline + 1-3 word subtitle chunks.
"""

import argparse
import asyncio
import json
import math
import subprocess
from pathlib import Path
from typing import Any, Dict, List

import edge_tts

FPS = 30
SCENE_GAP_SECONDS = 0.25


def probe_duration_seconds(audio_path: Path) -> float:
    cmd = [
        "ffprobe",
        "-v",
        "error",
        "-show_entries",
        "format=duration",
        "-of",
        "default=noprint_wrappers=1:nokey=1",
        str(audio_path),
    ]
    out = subprocess.check_output(cmd, text=True).strip()
    return float(out)


async def synth_scene(
    text: str,
    out_mp3: Path,
    voice: str,
    rate: str,
    pitch: str,
) -> List[Dict[str, Any]]:
    communicate = edge_tts.Communicate(text=text, voice=voice, rate=rate, pitch=pitch)
    words: List[Dict[str, Any]] = []
    with open(out_mp3, "wb") as f:
        async for chunk in communicate.stream():
            if chunk["type"] == "audio":
                f.write(chunk["data"])
            elif chunk["type"] == "WordBoundary":
                start_sec = chunk["offset"] / 10_000_000.0
                dur_sec = chunk["duration"] / 10_000_000.0
                words.append(
                    {
                        "text": chunk["text"],
                        "start": start_sec,
                        "end": start_sec + dur_sec,
                    }
                )
    return words


def chunk_words(
    words: List[Dict[str, Any]],
    scene_start_sec: float,
    max_words: int = 2,
) -> List[Dict[str, Any]]:
    chunks: List[Dict[str, Any]] = []
    buf: List[Dict[str, Any]] = []

    def flush():
        if not buf:
            return
        text = " ".join(w["text"] for w in buf).strip()
        start_frame = max(0, int(round((scene_start_sec + buf[0]["start"]) * FPS)))
        end_frame = max(
            start_frame + 4, int(round((scene_start_sec + buf[-1]["end"]) * FPS))
        )
        chunks.append(
            {
                "text": text,
                "startFrame": start_frame,
                "endFrame": end_frame,
            }
        )
        buf.clear()

    for w in words:
        buf.append(w)
        ends_punct = w["text"].endswith((".", ",", "!", "?", ";", ":"))
        if len(buf) >= max_words or ends_punct or len(" ".join(x["text"] for x in buf)) > 18:
            flush()
    flush()
    return chunks


def make_silence(out_mp3: Path, duration_sec: float):
    subprocess.run(
        [
            "ffmpeg",
            "-y",
            "-f",
            "lavfi",
            "-i",
            "anullsrc=r=24000:cl=mono",
            "-t",
            f"{duration_sec:.3f}",
            "-q:a",
            "9",
            "-acodec",
            "libmp3lame",
            str(out_mp3),
        ],
        check=True,
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )


async def build_timeline(story_path: Path):
    story = json.loads(story_path.read_text(encoding="utf-8"))
    default_voice = story.get("voice", "id-ID-ArdiNeural")
    default_rate = story.get("rate", "+5%")
    default_pitch = story.get("pitch", "+0Hz")

    tmp_dir = Path("public/audio/tmp_scenes")
    tmp_dir.mkdir(parents=True, exist_ok=True)
    silence_mp3 = tmp_dir / "silence.mp3"
    make_silence(silence_mp3, SCENE_GAP_SECONDS)

    concat_list_lines: List[str] = []
    timeline_scenes: List[Dict[str, Any]] = []
    all_subtitles: List[Dict[str, Any]] = []
    cursor_sec = 0.0

    for idx, scene in enumerate(story["scenes"]):
        override = scene.get("voiceOverride") or {}
        voice = override.get("voice", default_voice)
        rate = override.get("rate", default_rate)
        pitch = override.get("pitch", default_pitch)

        scene_mp3 = tmp_dir / f"scene_{idx:02d}.mp3"
        words = await synth_scene(
            text=scene["narration"],
            out_mp3=scene_mp3,
            voice=voice,
            rate=rate,
            pitch=pitch,
        )
        dur_sec = probe_duration_seconds(scene_mp3)

        # Fallback word timing if Edge-TTS omits WordBoundary events
        if not words:
            raw_tokens = scene["narration"].split()
            step = dur_sec / max(1, len(raw_tokens))
            words = [
                {"text": tok, "start": i * step, "end": (i + 1) * step}
                for i, tok in enumerate(raw_tokens)
            ]

        all_subtitles.extend(chunk_words(words, cursor_sec, max_words=2))

        start_frame = int(round(cursor_sec * FPS))
        scene_total_sec = dur_sec + SCENE_GAP_SECONDS
        dur_frames = max(FPS, int(round(scene_total_sec * FPS)))

        enriched_scene = dict(scene)
        enriched_scene["startFrame"] = start_frame
        enriched_scene["durationInFrames"] = dur_frames
        timeline_scenes.append(enriched_scene)

        concat_list_lines.append(f"file '{scene_mp3.resolve()}'")
        concat_list_lines.append(f"file '{silence_mp3.resolve()}'")
        cursor_sec += scene_total_sec

    concat_txt = tmp_dir / "concat.txt"
    concat_txt.write_text("\n".join(concat_list_lines) + "\n", encoding="utf-8")

    out_narration = Path("public/audio/narration.mp3")
    out_narration.parent.mkdir(parents=True, exist_ok=True)
    subprocess.run(
        [
            "ffmpeg",
            "-y",
            "-f",
            "concat",
            "-safe",
            "0",
            "-i",
            str(concat_txt),
            "-c:a",
            "libmp3lame",
            "-b:a",
            "128k",
            str(out_narration),
        ],
        check=True,
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )

    total_frames = max(
        FPS * 5,
        int(math.ceil((cursor_sec + 0.5) * FPS)),
    )
    has_bgm = Path("public/audio/bgm.mp3").exists()

    timeline = {
        "title": story.get("title", "KoToons 2.5D Story"),
        "fps": FPS,
        "durationInFrames": total_frames,
        "hasBgm": has_bgm,
        "scenes": timeline_scenes,
        "subtitles": all_subtitles,
    }

    out_json = Path("src/data/generated-timeline.json")
    out_json.parent.mkdir(parents=True, exist_ok=True)
    out_json.write_text(json.dumps(timeline, ensure_ascii=False, indent=2), encoding="utf-8")
    print(
        f"Generated {out_narration} ({cursor_sec:.2f}s / {total_frames} frames) "
        f"with {len(timeline_scenes)} scenes and {len(all_subtitles)} subtitle chunks."
    )


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--story", required=True, help="Path to story.json")
    args = parser.parse_args()
    asyncio.run(build_timeline(Path(args.story)))


if __name__ == "__main__":
    main()
