---
name: kotoons-25d-video-github
description: Generate 60-second KoToons-style 2.5D cartoon storytelling video specs (story.json) ready to render automatically on GitHub Actions using Remotion and Edge-TTS. Use when the user asks to create a 1-minute vertical Shorts/Reels/TikTok storytelling video, generate a story.json for the GitHub video renderer, or make an educational fable/village animation script in the KoToons 2.5D style.
---

# KoToons 2.5D Video GitHub

Generate a complete, render-ready `story.json` payload for a 60-second vertical (9:16, 1080x1920) 2.5D cartoon storytelling video inspired by the KoToons style, designed to be rendered automatically via Remotion and Edge-TTS on GitHub Actions.

## When to Use

- User asks to create a 60-second (or 1-minute) storytelling video for YouTube Shorts, TikTok, or Reels to render on GitHub.
- User asks to generate a `story.json` file or storyboard for the Remotion 2.5D GitHub pipeline.
- User provides a topic, fable, life lesson, or educational fact and wants it turned into a KoToons-style 2.5D animated short.

## Story & Pacing Formula (Target: 55-65 Seconds)

Keep total Indonesian narration between **135 and 165 words** (around 2.3-2.6 words per second with `id-ID-ArdiNeural`) so the rendered video lands cleanly near 60 seconds. Structure every story into **7 to 9 scenes** following this 5-act arc:

1. **Hook (0-10s, 1-2 scenes):** Introduce an unusual rule, mystery, or paradox immediately.
2. **Setup & Conflict (10-25s, 2 scenes):** Introduce a character who doubts or breaks the rule and feels proud at first.
3. **Consequence / Climax (25-38s, 1-2 scenes):** Show the unexpected consequence hitting hard, contrasted against someone who followed the rule.
4. **Educational Reveal / Cutaway (38-52s, 1-2 scenes):** Explain the science or practical logic using a `cutaway` scene (left vs. right cross-section diagram).
5. **Resolution (52-60s, 1 scene):** Show the character changing their habit with a memorable visual closing beat.

## Steps

1. **Inspect the Schema:** Read `references/story-schema.json` to confirm all valid enum values for `backdrop`, `camera`, `particles`, `outfit`, `mood`, `prop`, and `cutaway`. Never invent enum values outside the schema, because the Remotion components map directly to those exact keys.
2. **Draft the 5-Act Script:** Write natural, punchy Indonesian storytelling narration (no stiff textbook phrasing, short sentences that sound great in TTS). Avoid abbreviations or symbols that TTS misreads.
3. **Map Visual Direction per Scene:** For each scene, choose:
   - `backdrop`: match the emotional and physical setting (`village_leaves`, `village_dry`, `village_fence`, `village_well`, `village_shed`, `village_sunset`, `cutaway`).
   - `camera`: vary camera movement (`zoom_in`, `zoom_out`, `pan_left`, `pan_right`, `orbit_subtle`) so consecutive scenes never feel static.
   - `characters`: place 1-2 characters with `position` (`left`, `center`, `right`), consistent `outfit` across scenes, expressive `mood`, and relevant `prop`.
   - `particles`: add subtle atmosphere (`falling_leaves`, `fire_smoke`, `heat_shimmer`, `dust`, `none`).
   - `cutaway`: include a `cutaway` object on the educational reveal scene comparing `leftLabel` vs. `rightLabel` with short, scannable labels.
4. **Validate Word Count & JSON:** Verify the total narration word count is between 135 and 165 words and that the JSON is strictly valid (double quotes, no trailing commas, valid enum values).
5. **Deliver Output for GitHub:** Present the complete `story.json` inside a clean JSON code block (or save as a `.json` file if requested) and give concise 2-step instructions:
   - **Cara cepat (tanpa commit):** Buka tab **Actions** di repo GitHub -> pilih workflow **Render KoToons 2.5D Video** -> klik **Run workflow** -> tempel isi JSON ke kolom `story_json` -> download `.mp4` dari bagian **Artifacts**.
   - **Cara arsip (commit):** Simpan file ke folder `stories/<nama-cerita>.json` lalu push ke branch `main`; GitHub Actions akan merender otomatis.

## Gotchas

- **Narration too long:** Over 175 words pushes the video past 70 seconds. Trim filler words so the pacing stays tight like a viral Short.
- **Inconsistent character outfits:** Keep each character's `id` and `outfit` identical across every scene so viewers immediately recognize who is who.
- **Missing cutaway data:** Whenever `backdrop` is `"cutaway"`, always populate the `cutaway` object (`leftLabel`, `rightLabel`, `leftStatus`, `rightStatus`, `caption`).
- **Voice overrides:** Use `"voice": "id-ID-ArdiNeural"` as default narrator; optionally set `"rate": "-8%"` or `"pitch": "-6Hz"` on a single scene when an elder character delivers a quote.
