# CLAUDE.md: aturan kerja proyek Skin Chest

Baca file ini dan `BLUEPRINT.md` setiap kali sesi baru dimulai.

## Pemilik
Pemilik proyek ini studio kreatif, bukan programmer.
- Jelaskan setiap langkah dengan bahasa sehari-hari, dalam bahasa Indonesia.
- Kalau ada pilihan, beri 2–3 opsi dengan untung ruginya, sarankan satu, lalu tanya dulu.
- Jangan menyuruh pemilik mengedit kode sendiri.

## Proyek
Skin Chest adalah web database skin Minecraft untuk tim studio. Isinya landing animasi peti dan kunci, library bersama, level per skin, preview 3D, inspektor 64×64, editor ala Blockbench, dan unduhan PNG/ZIP. Detail lengkap ada di `BLUEPRINT.md`.

## Susunan folder
```
skin-chest/
  index.html      seluruh web: HTML, CSS, dan JS dalam satu file
  portal/
    Code.gs          penghubung ke Google Drive (Google Apps Script)
    appsscript.json  izin dan pengaturan Apps Script
  BLUEPRINT.md    rancangan, keputusan, dan catatan perubahan
  CLAUDE.md       file ini
  README.md       panduan untuk pemilik
  .gitignore
```
- Semua kode tampilan ada di `index.html`. File yang sama dipakai di tiga tempat: mode lokal, artifact Claude, dan portal Google Drive. `Store` memilih tempat simpan sendiri. Jangan memecahnya jadi banyak file atau memakai framework atau build tool tanpa persetujuan pemilik. File ini harus tetap bisa dipublikasikan sebagai satu halaman artifact Claude.
- Urutan di dalam `index.html`: `<style>` dasar, lalu landing (HTML dan script landing), lalu app shell, Library, Detail, New skin, Editor, dan terakhir satu `<script>` utama.
- Bagian di script utama ditandai komentar `/* ================= nama ================= */` (utilities, skin layout, 3D renderer, store, downloads, library, detail, editor, routing).

## Cara mengecek perubahan
1. Buka `index.html` di Chrome dengan klik dua kali. Web berjalan dalam **mode lokal**: data tersimpan di browser itu saja. Ini normal untuk tes.
2. Kalau perlu data contoh, unggah PNG skin lewat Upload PNG.
3. Cek landing (buka di tab baru atau jendela incognito, karena landing hanya tampil sekali per sesi), Library, Detail, Editor, dan tampilan lebar HP (sekitar 390 px).
4. Buka Console di DevTools dan pastikan tidak ada error merah.

## Menerbitkan ke web tim (artifact Claude)
Web yang dipakai tim adalah artifact Claude **Skin Chest**:
- URL: https://claude.ai/artifact/2WvqyYKRE6jnJNq498rrxG
- Slug: `0c46e409-ee2d-4d5a-9d6e-5a8fd5f36841`
- Kemampuan yang sudah aktif: `db` (database tim) dan `downloads`.

Cara menerbitkan setelah `index.html` berubah:
- Kalau sesi ini punya alat Artifact (`mcp__claude-artifacts__*`): pakai `get_artifact` untuk melihat versi yang sedang tayang, lalu `publish_files` dengan `index.html` sebagai `index.html`, `slug` di atas, dan `base_version` versi terbaru. Jangan mengubah judul.
- Kalau alat itu tidak ada: beri tahu pemilik untuk membuka chat Claude biasa, melampirkan `index.html`, lalu menulis: "Terbitkan file ini ke artifact Skin Chest milikku."

Data skin di database **tidak** ikut berubah saat halaman diterbitkan ulang. Jangan pernah menghapus atau menimpa data di database tanpa izin pemilik.

## Portal tim (Google Apps Script dan Google Drive)
- Pemilik memilih portal ini supaya tim bisa mengedit tanpa akun Claude. Artifact Claude dibiarkan apa adanya sampai pemilik memutuskan lain.
- Web tim dibuka dari GitHub Pages: https://enderboyskin-svg.github.io/skin-chest/ (branch `main`, folder root). Di alamat `.github.io`, `index.html` memanggil `doPost` di Apps Script lewat `Portal.API`.
- Link Apps Script (API, sekaligus link cadangan): https://script.google.com/macros/s/AKfycbxcDvCOolQUv25xI8vDVpQibK3wXARcbDw87HEA1yt2qiombeIuBzgBpY5NUDkuu0EB/exec
- Proyek Apps Script bernama "Skin Chest" di akun Google pemilik (script.google.com).
- Menempel kode ke editor Google harus dilakukan pemilik (`Cmd + A`, `Cmd + V`), karena browser bawaan memblokir tempelan dari Claude. Claude menyalin filenya ke clipboard dulu, minta satu tempelan per langkah, lalu mencocokkan sidik jari isinya. Jangan memberi pemilik perintah terminal untuk disalin.
- Setelah menjalankan `setup`, jangan membaca Execution log, karena kode pemilik tampil di sana.
- Memasang perubahan `portal/Code.gs`: salin ke proyek Apps Script (perubahan tampilan cukup lewat GitHub), lalu **Deploy > Manage deployments > Edit > New version**. Jangan membuat deployment baru, karena link tim akan berubah.
- Fungsi di `Code.gs` tanpa garis bawah di akhir namanya bisa dipanggil siapa pun yang punya link. Hanya `doGet`, `doPost`, `api`, dan `setup` yang boleh begitu. Fungsi lain wajib berakhiran `_`.
- Semua aksi data lewat `api`, yang memeriksa kode akses di server. Jangan mengandalkan pemeriksaan di `index.html`.
- Izin Drive tetap `drive.file` (hanya file buatan skrip ini). Jangan diperluas tanpa persetujuan pemilik.
- Jangan menulis kode akses, ID folder, atau isi Script Properties di file proyek, commit, atau chat.
- `save` memakai nomor `rev`: kalau skin sudah diubah orang lain, server menolak. Jangan dihapus, karena ini yang mencegah kerja tim saling menimpa.

## Salinan kode di GitHub
- Repo: https://github.com/enderboyskin-svg/skin-chest (public atas permintaan pemilik, branch `main`). Semua isinya bisa dibaca siapa saja, jadi jangan pernah memasukkan kode akses, email, atau data tim.
- Pemilik memilih mengunggah lewat web GitHub. Mac ini tidak memakai GitHub CLI atau GitHub Desktop.
- Riwayat commit di Mac dan di GitHub terpisah, dan repo lokal tidak punya `remote`. Jangan `git push` atau menyambungkan keduanya tanpa persetujuan pemilik.
- Cara memperbarui: buka halaman `/upload/main` di repo itu, pemilik menyeret file yang berubah, lalu commit di halaman tersebut.
- Mengunggah `index.html` ke GitHub langsung menerbitkan web tim lewat GitHub Pages. Tes dulu sebelum mengunggah.

## Aturan kode yang wajib dijaga
- Data dari database atau file ditampilkan dengan `textContent`, atau di-escape lewat fungsi `esc()` sebelum masuk ke HTML.
- Model data skin: lihat `BLUEPRINT.md` bagian 4. Tetap baca skin lama (yang hanya punya `png` dan `slim`) sebagai Level 1 lewat `levelsOf()`.
- Database: berlangganan `onSnapshot` sekali saja. Satu tulisan per dokumen per aksi. Jangan menulis data contoh otomatis saat halaman dibuka.
- Unduhan lewat `saveFile()`. Fungsi ini memakai kemampuan `downloads` di artifact dan link biasa di mode lokal.
- Semua font, warna, dan gaya mengikuti `BLUEPRINT.md` bagian 6. Jangan memakai aset, tekstur, logo, atau font asli Minecraft/Mojang.
- Teks antarmuka dalam bahasa Inggris.
- Hormati pengaturan "kurangi gerak" (`prefers-reduced-motion`).
- Jangan menyimpan password, token, atau kunci API di file mana pun.

## Setiap selesai mengubah kode
1. Cek seperti di "Cara mengecek perubahan".
2. Perbarui `README.md` (kalau cara pakai berubah), `CLAUDE.md` (kalau aturan atau susunan berubah), serta bagian 9, 10, dan 11 di `BLUEPRINT.md`.
3. Commit dengan pesan singkat dalam bahasa Indonesia.
4. Tanyakan ke pemilik apakah mau langsung diterbitkan ke web tim.
5. Ingatkan pemilik file mana yang perlu diunggah ulang ke GitHub.

Sebelum sesi ditutup, catat semua keputusan hari ini ke ketiga file walaupun belum ada kode yang berubah, lalu commit.
