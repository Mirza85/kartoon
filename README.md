# KoToons 2.5D Remotion Video Renderer (GitHub Actions)

Repositori template untuk merender video vertikal 9:16 (1080x1920, durasi ~60 detik) bergaya animasi 2.5D storytelling (karakter 2D ekspresif + lingkungan 2.5D parallax + diagram potongan melintang + voiceover Indonesia gratis via Edge-TTS + subtitle 1-3 kata otomatis) langsung di **GitHub Actions**.

## Cara Setup (Sekali Saja)

1. Buat repositori baru di GitHub (bisa Private atau Public).
2. Ekstrak seluruh isi ZIP ini dan push ke branch `main`:
   ```bash
   git init
   git add .
   git commit -m "Initial KoToons 2.5D Remotion pipeline"
   git branch -M main
   git remote add origin https://github.com/<USERNAME>/<REPO_NAME>.git
   git push -u origin main
   ```
3. Pastikan **GitHub Actions** aktif di tab **Actions** pada repositori kamu.

## Cara Pakai (Prompt di Chat -> Render Otomatis di GitHub)

### Opsi A: Paling Cepat (Tanpa Commit File)
1. Minta AI membuat cerita 60 detik (skill `kotoons-25d-video-github` akan menghasilkan JSON `story.json`).
2. Buka repo GitHub kamu -> tab **Actions** -> pilih workflow **Render KoToons 2.5D Video**.
3. Klik **Run workflow** -> tempel JSON ke kolom `story_json` -> klik **Run workflow**.
4. Tunggu ~2-4 menit, lalu download file `video.mp4` di bagian **Artifacts**.

### Opsi B: Simpan Arsip Cerita (Auto-Trigger via Push)
1. Simpan JSON dari chat ke folder `stories/<nama-cerita>.json`.
2. Commit & push ke branch `main`.
3. GitHub Actions otomatis mendeteksi file JSON terbaru di `stories/` dan merender videonya.

## Render Lokal (Opsional)

```bash
npm install
pip install edge-tts
python3 scripts/generate-tts.py --story stories/daun-kering-demo.json
npm run studio   # Preview interaktif di browser
npm run render   # Render ke out/video.mp4
```

## Menambahkan Musik Latar (Opsional)

Jika ingin menambahkan BGM (musik latar belakang), letakkan file MP3 bebas hak cipta di `public/audio/bgm.mp3`. Remotion otomatis memutarnya dengan volume pelan (14%) di belakang narasi.
