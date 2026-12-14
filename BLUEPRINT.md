# Blueprint Website Skin Chest

Disusun: 14 Desember 2026
Pemilik: studio (pembuat skin Minecraft)
Versi web saat ini: artifact Claude "Skin Chest" (satu file HTML, sudah tayang untuk pemilik)

## 0. Petunjuk untuk Claude Code

Pemilik web ini studio kreatif, bukan programmer. Jelaskan setiap langkah dengan bahasa sehari-hari dan tanya dulu kalau ada pilihan.

Web ini sudah jadi dan berjalan sebagai artifact Claude, dengan file `index.html` sebagai sumbernya. Blueprint ini dipakai untuk dua hal:

1. Merawat dan menambah fitur di versi artifact.
2. Kalau suatu saat pemilik memutuskan pindah ke hosting sendiri (lihat bagian 8), blueprint ini jadi pegangan untuk membangun ulang dengan tampilan dan perilaku yang sama.

Folder ini sudah berisi `README.md`, `CLAUDE.md`, dan `.gitignore`. Ikuti aturan di `CLAUDE.md`.

Saat diminta "Baca BLUEPRINT.md lalu lanjutkan":

1. Baca seluruh file ini dan `index.html` (versi terakhir yang tayang). `index.html` adalah acuan tampilan dan perilaku. Jangan disederhanakan jadi template umum.
2. Kalau belum ada, buat `README.md`, `CLAUDE.md`, dan `.gitignore`, lalu `git init`. Tulis aturan ini di `CLAUDE.md`: setiap selesai mengubah kode, perbarui `README.md`, `CLAUDE.md`, dan `BLUEPRINT.md` lalu commit.
3. Kerjakan hanya tahap yang diminta di bagian 9, satu tahap sekali jalan.
4. Jangan pernah menyimpan password, token, atau kunci API di file mana pun.
5. Di akhir, perbarui status di bagian 9 dan Catatan perubahan di bagian 11, lalu tulis ringkasan pendek: apa yang berubah, cara mengecek, dan apa yang perlu diputuskan pemilik.

## 1. Brand dan tujuan

- Nama: **Skin Chest**
- Jenis: web internal studio. Database skin Minecraft untuk tim, bukan web jualan atau portofolio publik.
- Tujuan: semua skin buatan studio tersimpan di satu tempat. Tim bisa melihat skin dalam 3D, membuka file 64×64, mengedit langsung di web, dan mengunduh satu per satu atau sekaligus.
- Tindakan utama pengguna: menemukan skin lalu mengunduh atau mengeditnya.
- Ukuran berhasil: tim tidak lagi mencari file skin di chat atau folder yang tersebar. Semua level setiap skin ada di satu kartu.

## 2. Pengguna

- Siapa: pemilik studio dan anggota tim yang butuh file skin Minecraft.
- Datang dari mana: link artifact yang dibagikan pemilik lewat menu Share.
- Yang mereka cari: file PNG 64×64 yang benar, level yang tepat, dan cara cepat mengedit tanpa aplikasi lain.
- Bahasa antarmuka: Inggris.

## 3. Halaman dan tampilan

Web ini satu halaman dengan beberapa tampilan. Alamatnya memakai tanda pagar: `#library` dan `#editor`.

| Tampilan | Isi | Tombol utama |
|---|---|---|
| Landing | Peti piksel di langit malam berbintang, subjudul "The studio's Minecraft skin library", tombol "Open the chest". Muncul sekali per sesi browser. | Open the chest |
| Library (`#library`) | Grid kartu skin, pencarian, filter tag, urutan (Newest, Name A–Z), jumlah skin dan level | + New skin, Upload PNG, Download all (ZIP) |
| Detail skin (jendela di atas Library) | Tab level, model 3D, file 64×64 yang terhubung ke model, info skin dan level | Download this level |
| New skin (jendela) | Empat titik awal: Classic base, Slim base, Blank classic, Blank slim, ditambah Upload PNG | Pilih template |
| Editor (`#editor`) | Model 3D untuk dicat, tekstur 64×64, alat cat, warna, gradasi, layer, outliner, level | Save level |

### Landing: urutan animasi
1. Peti mengambang pelan saat diam.
2. Klik "Open the chest" (atau klik petinya): tombol retak dalam 10 tahap sambil bergetar, lalu pecah jadi serpihan piksel ungu.
3. Tutup peti terbuka ke belakang dari engsel belakang, dan cahaya ungu keluar dari dalam.
4. Kunci emas naik dari dalam peti sambil berputar seperti item Minecraft, dengan kilau dan percikan.
5. Kunci bergerak ke tengah layar, membesar, lalu berputar 90° seperti membuka gembok.
6. Layar menyala krem keputihan, lalu landing memudar dan Library terbuka.
7. Kalau perangkat memakai pengaturan "kurangi gerak", animasi dilewati dan Library langsung terbuka.

Tidak ada judul besar di bawah peti. Judul tetap ada di kode untuk pembaca layar.

### Library
- Kartu: thumbnail 3D di kotak berbayang, ikon file 64×64 kecil di pojok kanan bawah, nama, jenis lengan (Slim/Classic), maksimal 3 tag.
- Kartu dengan lebih dari satu level: badge "N LV" di pojok kiri atas, dan tombol ◀ Lv 1/3 ▶ untuk ganti level langsung di kartu. Nama level muncul sebagai tooltip.
- Klik kartu: detail terbuka di level yang sedang tampil di kartu.
- Seret file PNG ke halaman untuk menambah skin baru (satu file jadi satu skin dengan Level 1).

### Detail skin
- Tab level berisi thumbnail, nama, dan "Lv N". Tab bisa digeser ke samping.
- Tambah level: "+ Copy as next level" (menyalin level aktif) atau "+ Upload level PNG" (bisa beberapa file).
- Model 3D: diputar dengan cara diseret, plus tombol Walk, Spin, dan 2nd layer.
- File 64×64: arahkan kursor ke satu piksel, maka piksel yang sama berkedip di model 3D. Ada keterangan koordinat, bagian tubuh, sisi, dan kode warna. Tombol tampilan: Grid, Part areas, 2nd layer.
- Isian: nama skin, tag (dipisah koma), catatan, nama level. Disimpan dengan "Save info".
- Aksi level: ◀ Move, Move ▶, Delete level (dengan konfirmasi, minimal 1 level tersisa).
- Aksi skin: Download this level, Download all levels (ZIP), Open in editor, Delete (dengan konfirmasi).

### Editor
- Alat: Pencil (B), Eraser (E, hanya untuk layer 2), Fill (G, mengisi area berwarna sama dalam satu sisi), Gradient (D), Color picker (I), Orbit.
- Kamera: klik kiri mengecat, klik kanan atau Spasi + seret untuk memutar, scroll untuk zoom. Arah putar mengikuti tarikan mouse.
- Gradient: seret dari titik warna 1 ke titik warna 2, lalu sisi tempat mulai terisi gradasi. Pilihan: Smooth, 3, 4, atau 6 step, Dither, dan "Keep empty pixels". Tombol ⇄ (atau X) menukar warna.
- Mirror kiri-kanan (M). Undo/redo (Ctrl+Z, Ctrl+Y), sampai 80 langkah.
- Target cat: Auto, Base, 2nd layer.
- Outliner: sembunyikan Head, Body, Right arm, Left arm, Right leg, Left leg.
- Tampilan: 2nd layer on/off, Grid on/off (garis piksel di model dan di tekstur), Reset camera.
- Palet: warna terakhir dipakai ditambah warna yang paling sering muncul di skin.
- Skin: nama skin, pilihan level, nama level, jenis lengan Classic (4px) atau Slim (3px).
- Simpan: Save level (menimpa level aktif), Save as new level (disisipkan setelah level aktif), Save as new skin. Ada juga New…, Open PNG, dan Download PNG.
- Kalau pindah level padahal belum disimpan, editor memberi peringatan dulu. Pilih level yang sama sekali lagi untuk membuang perubahan.

## 4. Data dan penyimpanan

### Model data
Satu skin = satu dokumen di koleksi `skins`.

```json
{
  "name": "Enderboy",
  "tags": ["mob", "purple"],
  "note": "",
  "created": 1797235000000,
  "updated": 1797235000000,
  "levels": [
    { "name": "Level 1", "png": "data:image/png;base64,...", "slim": true },
    { "name": "Level 2", "png": "data:image/png;base64,...", "slim": true }
  ],
  "png": "(salinan PNG level 1, untuk kompatibilitas)",
  "slim": true
}
```

- Skin lama yang hanya punya `png` dan `slim` dibaca sebagai Level 1.
- Satu skin maksimal 30 level. Satu dokumen maksimal 256 KB, dan satu PNG skin sekitar 5 KB.
- Kapasitas database artifact: 25.000 dokumen dan 100 MB.

### Tempat simpan saat ini
- **Database bawaan artifact Claude** (kemampuan `db`). Tersinkron langsung ke semua anggota tim, tanpa hosting dan tanpa akun tambahan.
- Hak akses mengikuti menu Share: Contributor ke atas bisa menambah, mengedit, dan menghapus. Viewer hanya bisa melihat.
- **Unduhan** lewat kemampuan `downloads`. Hanya tersedia untuk anggota yang login, tidak untuk orang luar lewat link publik.
- **Mode lokal**: kalau file dibuka di luar Claude, data tersimpan di browser itu saja. Statusnya tampil di pojok kanan atas.

### Format ZIP
- Download all (ZIP): `skin-chest-YYYY-MM-DD.zip`, satu folder per skin, isinya `01 Level 1.png`, `02 ….png`.
- Download all levels dari detail: `<nama skin> (all levels).zip`.

### Backup
Seminggu sekali, tekan Download all (ZIP) lalu simpan di Google Drive studio. ZIP ini juga jadi jalan pindah kalau suatu saat web dibangun ulang di hosting sendiri.

## 5. Fitur

| Fitur | Keterangan | Perlu simpan data? |
|---|---|---|
| Landing peti dan kunci | Animasi canvas, lihat bagian 3 | Tidak (hanya penanda sesi di browser) |
| Library bersama | Pencarian, tag, urutan, grid kartu | Ya, database artifact |
| Level per skin | Satu kartu berisi semua level, dengan stepper di kartu dan tab di detail | Ya |
| Preview 3D | Renderer canvas 2D buatan sendiri, satu kotak per piksel, layer 2 diperbesar seperti di game (hat +0,5 px, lainnya +0,25 px) | Tidak |
| Inspektor 64×64 | Piksel di file berkedip di model 3D | Tidak |
| Editor ala Blockbench | Cat di model 3D dan di tekstur, gradasi, mirror, undo | Ya, saat disimpan |
| Template New skin | Classic base dan Slim base (gambar sendiri, bukan tekstur Steve/Alex asli), dua versi polos | Tidak |
| Upload PNG | Mendukung 64×64, 64×32 (format lama, otomatis dikonversi), dan versi yang diperbesar | Ya |
| Download | PNG per level, ZIP per skin, ZIP semua skin | Tidak |

## 6. Gaya visual

- Arah desain: "Inventory". Panel abu-abu dengan tepi timbul dan cekung seperti slot inventory game, aksen ungu enchant.
- Warna:
  - Latar `#c6c6c6`, panel slot `#8b8b8b`, teks `#1d1d1d`
  - Tepi terang `#ffffff`, tepi gelap `#555555` dan `#373737`
  - Aksen ungu `#8a3fe0` (tombol utama), ungu terang `#e06cff` (kedip piksel), bahaya `#b3261e`
  - Landing: latar ungu malam `#2b1a40` dengan bintang piksel putih dan ungu
  - Editor viewport: abu gelap `#2f2f2f` sampai `#5a5a5a`
- Huruf (Google Fonts): judul dan label **Silkscreen 700**, isi dan tombol **Pixelify Sans 700**. Semua bold.
- Logo: potion enchant piksel 16×16 (botol ungu, sumbat kayu) dengan kilau ungu yang bergerak. Gambar sendiri.
- Ikon alat editor: SVG piksel 16×16 buatan sendiri.
- Gambar tampil tajam (`image-rendering: pixelated`).
- Gerak dimatikan kalau perangkat memakai "kurangi gerak".
- Larangan: jangan memakai tekstur, logo, font, atau aset asli Minecraft/Mojang. Footer atau README menyebut bahwa web ini bukan produk resmi Minecraft.

## 7. Bahan

| Bahan | Status | Lokasi |
|---|---|---|
| Skin Enderboy (Level 1) | Ada, sudah di database | Database artifact, dokumen `skins/enderboy` |
| File cutting UV Enderboy (PSD 4096 dan PNG per sisi) | Ada | `enderboy_skin_cutting_part.zip` milik pemilik |
| Level lain Enderboy | Belum diunggah | Ditambahkan pemilik lewat "+ Upload level PNG" |
| Skin studio lainnya | Belum diunggah | Diunggah pemilik lewat Upload PNG |

## 8. Teknologi dan tempat tayang

- Tingkat web: aplikasi satu halaman, statis dengan layanan data dari platform.
- Teknologi: satu file `index.html` berisi HTML, CSS, dan JavaScript biasa, tanpa framework dan tanpa proses build. JSZip 3.10.1 dimuat dari cdnjs saat membuat ZIP.
- Tempat tayang sekarang: artifact Claude dengan kemampuan `db` dan `downloads`.
- Yang mengganti isi: tim lewat web itu sendiri (upload, editor, info). Perubahan tampilan atau fitur lewat Claude.
- Domain: belum ada (tidak dibutuhkan untuk pemakaian internal).
- Pilihan kalau nanti butuh web dengan alamat sendiri yang bisa dibuka di luar Claude: belum ditentukan. Calon yang cocok untuk data bersama dan login tim adalah Supabase atau Firebase. Data dipindahkan dari ZIP backup.
- Crawler AI dan SEO: tidak relevan, karena web internal yang tidak dibuka untuk publik.

## 9. Rencana tahap

| No | Tahap | Status |
|---|---|---|
| 1 | Desain kasar beranda (3 arah) dan pemilihan arah A Inventory | Selesai |
| 2 | Library, detail, preview 3D, inspektor 64×64, download | Selesai |
| 3 | Editor ala Blockbench (pensil, penghapus, fill, picker, mirror, undo, outliner) | Selesai |
| 4 | Database tim, mode lokal, unduhan PNG dan ZIP | Selesai |
| 5 | Bahasa Inggris, font pixel bold, rotasi ikut mouse, brush gradasi, grid, template New skin | Selesai |
| 6 | Level per skin (kartu, detail, editor, ZIP) | Selesai |
| 7 | Landing: tombol pecah, peti terbuka, kunci membuka halaman | Selesai |
| 8 | Folder proyek siap untuk Claude Code (README.md, CLAUDE.md, .gitignore) | Selesai |
| 9 | Unggah semua skin dan level studio | Belum |
| 10 | Bagikan ke tim lewat Share dan tentukan level akses | Belum |
| 11 | Rutinitas backup mingguan ke Google Drive | Belum |
| 12 | Pindah ke hosting sendiri | Belum ditentukan, hanya kalau dibutuhkan |
| 13 | Git di Mac dan salinan kode di GitHub (repo private) | Selesai |
| 14 | Portal tim: kode akses dan penyimpanan Google Drive (kode dan tes di laptop) | Selesai |
| 15 | Pasang portal di akun Google pemilik dan tes dengan Drive sungguhan | Selesai |
| 16 | Web tim tayang dari GitHub Pages, data tetap di Google Drive | Berjalan |
| 17 | Pindahkan Enderboy ke portal, buat kode anggota, bagikan link ke tim | Belum |

## 10. Catatan keputusan

- 14-12-2026 Arah desain A (Inventory), karena pemilik memakai tampilan itu di revisinya.
- 14-12-2026 Web dijadikan database internal studio, bukan portofolio dengan order. Panduan "bangun website" (alur order, harga, SEO) tidak dipakai.
- 14-12-2026 Nama Skin Chest, logo potion enchant.
- 14-12-2026 Data disimpan di database bawaan artifact Claude, karena paling mudah (tanpa hosting dan akun tambahan) dan langsung tersinkron ke tim. Backup lewat ZIP mingguan.
- 14-12-2026 Antarmuka berbahasa Inggris, semua huruf pixel bold.
- 14-12-2026 Template Classic dan Slim digambar sendiri, karena tekstur Steve dan Alex asli milik Mojang.
- 14-12-2026 Level disimpan sebagai daftar di dalam dokumen skin (bukan dokumen terpisah), supaya satu kartu berisi semua level dan urutannya mudah diatur. Maksimal 30 level per skin.
- 14-12-2026 Perawatan lanjutan lewat Claude Code di folder `skin-chest`. Kode tetap satu file `index.html` supaya bisa diterbitkan ulang ke artifact yang sama.
- 14-12-2026 Landing: yang pecah tombolnya, bukan petinya. Peti terbuka dan kunci membuka halaman. Judul besar di bawah peti dihapus.
- 14-12-2026 Salinan kode disimpan di GitHub `enderboyskin-svg/skin-chest` sebagai repo private, karena ini web internal studio.
- 14-12-2026 Unggahan ke GitHub dilakukan lewat web GitHub, bukan GitHub CLI atau GitHub Desktop. Akibatnya riwayat commit di Mac dan di GitHub terpisah, dan file yang berubah perlu diunggah ulang.
- 14-12-2026 Tim memakai portal Google Apps Script dengan data di Google Drive pemilik, karena tim perlu bisa mengedit tanpa akun Claude. Pilihan lain yang tidak diambil: hosting sendiri dengan Supabase, dan tetap di artifact Claude.
- 14-12-2026 Akses portal memakai kode per anggota yang bisa dicabut satu per satu. Yang disimpan hanya sidik jari kodenya. Semua anggota boleh menambah, mengedit, dan menghapus skin; hanya pemilik yang mengatur anggota.
- 14-12-2026 Data utama portal satu file `_skin-chest-data.json` supaya web cepat dibuka. PNG per level di folder skin adalah salinannya.
- 14-12-2026 Web tim dibuka dari GitHub Pages dan repo dijadikan public, karena pemilik ingin semuanya dari GitHub. Nama alamat bawaan GitHub dipakai apa adanya. Skin tetap di Google Drive dan tetap dikunci kode akses.

## 11. Catatan perubahan

- 14-12-2026 Tahap 1: desain kasar 3 arah (Inventory, End night, Overworld) dengan preview 3D dan inspektor 64×64.
- 14-12-2026 Tahap 2–4: Skin Chest versi pertama dengan landing peti hancur, library bersama, detail, editor, unduhan PNG/ZIP, dan Enderboy dimasukkan ke database.
- 14-12-2026 Tahap 5: rotasi vertikal diperbaiki (sebelumnya terbalik), antarmuka bahasa Inggris, font Silkscreen + Pixelify Sans bold, brush gradasi (step, dither, keep empty), kartu library lebih kecil, dialog New skin dengan 4 template, tombol Grid di editor.
- 14-12-2026 Tahap 6: level per skin di kartu (badge dan ◀ ▶), detail (tab, tambah, ganti nama, pindah, hapus, unduh), editor (pilih level, Save level, Save as new level), dan ZIP per folder.
- 14-12-2026 Tahap 7: landing baru (tombol retak dan pecah, tutup peti terbuka, kunci emas naik lalu membuka). Judul besar di bawah peti dihapus.
- 14-12-2026 Tahap 8: folder proyek disiapkan untuk Claude Code (README.md, CLAUDE.md, .gitignore). Web dirawat lewat Claude Code, lalu diterbitkan ulang ke artifact yang sama.
- 14-12-2026 Tahap 13: git disiapkan di folder proyek dengan commit pertama, lalu kelima file diunggah ke repo private GitHub. Kode `index.html` tidak berubah.
- 14-12-2026 Tahap 14: `portal/Code.gs` dibuat, `index.html` mendapat layar kode akses, jendela Team, sinkronisasi tiap 30 detik, dan perlindungan saat dua orang mengubah skin yang sama. Dites dengan Drive tiruan di laptop.
- 14-12-2026 Tahap 15: portal versi 1 terbit di Google Apps Script. Masuk, simpan, muat ulang, dan hapus skin sudah dites dengan Drive sungguhan.
- 14-12-2026 Tahap 16: `index.html` bisa memakai Google Drive dari alamat GitHub Pages, dan `Code.gs` mendapat `doPost` (terbitan versi 2).
