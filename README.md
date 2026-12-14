# Skin Chest

Web database skin Minecraft untuk tim studio: library bersama, level per skin, preview 3D, file 64×64, editor, dan unduhan PNG/ZIP.

- Web tim (artifact Claude): https://claude.ai/artifact/2WvqyYKRE6jnJNq498rrxG
- Salinan kode (GitHub, private): https://github.com/enderboyskin-svg/skin-chest
- Rancangan lengkap: `BLUEPRINT.md`
- Aturan untuk Claude Code: `CLAUDE.md`

## Isi folder
| File | Gunanya |
|---|---|
| `index.html` | Seluruh web dalam satu file |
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

## Memperbarui salinan di GitHub
GitHub tidak ikut berubah otomatis. Setelah ada perubahan yang sudah di-commit:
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
