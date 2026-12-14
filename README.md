# Skin Chest

Web database skin Minecraft untuk tim studio: library bersama, level per skin, preview 3D, file 64×64, editor, dan unduhan PNG/ZIP.

- **Web tim:** https://enderboyskin-svg.github.io/skin-chest/
- Link cadangan (langsung dari Google, tampilan bisa lebih lama): https://script.google.com/macros/s/AKfycbxcDvCOolQUv25xI8vDVpQibK3wXARcbDw87HEA1yt2qiombeIuBzgBpY5NUDkuu0EB/exec
- Web lama (artifact Claude): https://claude.ai/artifact/2WvqyYKRE6jnJNq498rrxG
- Kode (GitHub, public): https://github.com/enderboyskin-svg/skin-chest
- Rancangan lengkap: `BLUEPRINT.md`
- Aturan untuk Claude Code: `CLAUDE.md`

## Isi folder
| File | Gunanya |
|---|---|
| `index.html` | Seluruh web dalam satu file |
| `portal/Code.gs` | Penghubung antara web dan Google Drive (dipasang di Google Apps Script) |
| `portal/appsscript.json` | Pengaturan izin untuk Google Apps Script |
| `BLUEPRINT.md` | Rancangan, keputusan, dan riwayat perubahan |
| `CLAUDE.md` | Aturan kerja yang dibaca Claude Code setiap sesi |
| `README.md` | Panduan ini |

## Melihat pratinjau di laptop
Klik dua kali `index.html`, lalu web terbuka di browser dalam **mode lokal**. Skin yang kamu unggah di sini hanya tersimpan di browser itu dan tidak tercampur dengan data tim. Aman untuk mencoba.

## Cara mengubah web lewat Claude Code
1. Buka aplikasi Claude desktop, lalu tab **Code**, lalu pilih folder `skin-chest` ini.
2. Ketik permintaanmu dengan bahasa biasa. Contoh:
   - `Tombol Download all pindahkan ke kanan atas header.`
   - `Tambahkan filter "Slim / Classic" di library.`
   - `Di detail skin, tambahkan tombol untuk membandingkan dua level berdampingan.`
   - `Warna aksen ungu ganti jadi hijau emerald.`
   - `Tambahkan kolom "Pembuat" di info skin.`
3. Claude Code akan mengubah `index.html`, menjelaskan perubahannya, dan memintamu mengecek di browser.
4. Kalau sudah cocok, bilang: `Oke, simpan dan terbitkan ke web tim.`

Kalau Claude Code bilang tidak bisa menerbitkan langsung: buka chat Claude biasa, lampirkan `index.html`, lalu tulis `Terbitkan file ini ke artifact Skin Chest milikku.`

Sebelum menutup sesi, ketik:
`Sebelum selesai, perbarui README.md, CLAUDE.md, dan Catatan perubahan di BLUEPRINT.md sesuai perubahan hari ini, lalu commit.`

## Portal tim (Google Drive)
Portal adalah versi web yang menyimpan skin di Google Drive pemilik. Tim cukup membuka link dan memasukkan kode akses.

- **Menambah anggota:** masuk dengan kode pemilik, klik **Team**, tulis nama, lalu **Create access code**. Kodenya hanya tampil sekali, jadi langsung kirim ke orangnya.
- **Mencabut akses:** buka **Team**, lalu **Remove** di nama orang itu. Kodenya langsung tidak berlaku.
- **Kode pemilik hilang:** buka proyek di script.google.com, pilih fungsi `setup`, lalu **Run**. Kode baru muncul di Execution log dan kode lama tidak berlaku lagi.
- **Di Google Drive:** semua ada di folder **Skin Chest**, satu folder per skin berisi PNG setiap level. PNG itu salinan untuk dilihat dan diambil. Mengubah atau menambah file langsung di Drive tidak mengubah isi web, jadi selalu ubah lewat web.
- **Jangan hapus** file `_skin-chest-data.json`. Itu data utama portal.
- **Cadangan:** setiap hari ada perubahan, satu salinan data disimpan di folder `_Backups` (14 salinan terakhir).
- **Perubahan teman** muncul dalam sekitar 30 detik.
- **Halaman Google error saat dibuka:** biasanya karena login ke beberapa akun Google sekaligus. Coba buka di jendela incognito.

## Memperbarui web lewat GitHub
Web tim tayang dari GitHub, jadi mengunggah `index.html` berarti memperbarui web tim (muncul dalam beberapa menit). GitHub tidak ikut berubah otomatis. Setelah ada perubahan yang sudah di-commit:
1. Buka https://github.com/enderboyskin-svg/skin-chest/upload/main dan pastikan sudah login.
2. Seret file yang berubah dari folder `skin-chest` ke kotak unggah.
3. Tulis pesan singkat, lalu klik **Commit changes**. File dengan nama yang sama diganti versi barunya, dan versi lama tetap ada di riwayat.

GitHub hanya menyimpan kode dan dokumen. Skin di database tim tidak ikut, jadi backup ZIP tetap perlu.

## Merawat data
- Tambah skin: buka web tim, lalu **+ New skin** atau **Upload PNG** (bisa seret file ke halaman).
- Tambah level: buka skin, lalu **+ Upload level PNG** atau **+ Copy as next level**.
- Backup: seminggu sekali tekan **Download all (ZIP)**, lalu simpan di Google Drive studio.
- Akses tim: menu **Share** di halaman web. Pakai **Contributor** untuk yang boleh menambah dan mengedit, **Viewer** untuk yang hanya melihat.

## Teknologi
HTML, CSS, dan JavaScript biasa dalam satu file, tanpa instalasi. Data disimpan di database bawaan artifact Claude. JSZip dimuat dari cdnjs saat membuat ZIP. Tidak ada hosting, domain, atau kunci rahasia.
