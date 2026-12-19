# Transformasi Ruang Belajar

Buat media pembelajaran interaktif berbahasa Indonesia tentang Transformasi Geometri untuk murid kelas IX SMP/MTs. Capaian: murid dapat melakukan transformasi tunggal (refleksi, translasi, rotasi, dan dilatasi) titik, garis, dan bangun datar pada bidang koordinat Kartesius dan menggunakannya untuk menyelesaikan masalah. Hitungan pakai kode biasa, tanpa AI, login, atau database. Tampilan rapi dan nyaman di HP dan laptop, bahasa mudah dipahami murid SMP, tema visual ringan bernuansa motif batik. Jangan menambah fitur di luar yang diminta. Semua hitungan harus benar secara matematis.

STRUKTUR: 4 halaman: Beranda -> Ruang Belajar -> Kuis -> Hasil.

1) BERANDA: judul "Transformasi Geometri", ilustrasi motif batik sederhana, nama kelompok (placeholder), tombol "Mulai belajar" menuju Ruang Belajar.

2) RUANG BELAJAR dengan tiga tab, satu tab tampil sekali waktu, menu selalu terlihat dan tab aktif ditandai, posisi dan isian tidak hilang saat pindah tab:
- Petunjuk: cara memakai bidang koordinat, input, mode Simulator dan Tantangan, singkat dan jelas.
- Tujuan: daftar tujuan pembelajaran: (1) menentukan bayangan titik, garis, dan bangun datar hasil translasi; (2) hasil refleksi terhadap sumbu X, sumbu Y, y = x, y = -x, x = h, dan y = k; (3) mengamati dan menjelaskan rotasi dengan berbagai sudut (misalnya 30 derajat dan 60 derajat), serta menentukan bayangan hasil rotasi 90, 180, 270, dan 360 derajat; (4) menentukan bayangan hasil dilatasi dengan faktor skala tertentu; (5) menyelesaikan masalah kontekstual dengan transformasi tunggal. Ada tombol "Mulai kuis" menuju halaman Kuis.
- Eksplorasi: murid memilih Translasi, Refleksi, Rotasi, atau Dilatasi. Ada panel materi buka-tutup (konsep singkat, rumus, satu contoh), satu bidang koordinat, dan tombol pindah mode Simulator / Tantangan. Di HP, bidang koordinat di atas dan kontrol di bawah.

SIMULATOR: bidang koordinat sumbu x dan y dari -20 sampai 20, skala kedua sumbu sama. Objek: titik, garis (ditentukan dua titik berbeda), segitiga, atau segiempat; koordinat asal bilangan bulat -5 sampai 5. Transformasi satu per satu: translasi (a, b dari -10 sampai 10); refleksi terhadap sumbu X, sumbu Y, y = x, y = -x, x = h, atau y = k (h, k dari -5 sampai 5); rotasi -360 sampai 360 derajat berpusat di O(0,0), positif berarti berlawanan arah jarum jam; dilatasi berpusat di O(0,0) dengan faktor skala -3 sampai 3 kelipatan 0,5, tanpa 0. Tampilkan bangun asal dan bayangan dengan warna berbeda, label A dan A', beserta koordinatnya (maksimal 2 desimal). Untuk garis tampilkan persamaan garis asal dan bayangannya, dan tangani garis tegak (misalnya x = 2) tanpa error. Tampilkan langkah hitungan, kecuali rotasi selain kelipatan 90 derajat. Simulator tidak berisi benar-salah atau skor. Validasi input di luar batas dengan pesan jelas.

TANTANGAN (mode di tab Eksplorasi): murid melihat bangun asal dan target, memilih satu transformasi dan mengisi parameternya (pilihan dan batas input sama seperti Simulator, tetapi rotasi hanya kelipatan 90 derajat) untuk memindahkan bangun ke target. 8 soal tetap: 2 translasi, 2 refleksi, 2 rotasi, 2 dilatasi, objek campuran titik, garis, segitiga, segiempat. Semua koordinat target bilangan bulat dan di dalam grid. Untuk titik dan bangun datar, benar jika tiap titik bayangan sama dengan titik target berlabel sama; untuk garis, benar jika persamaan garis bayangan sama dengan garis target; terima cara apa pun yang menghasilkan target. Jika salah, tampilkan bayangan jawaban murid dan petunjuk sesuai kesalahan (arah geser, sumbu refleksi, arah putar, atau faktor skala) tanpa memberi jawaban. Boleh mencoba lagi; setelah 3 kali salah tampilkan tombol "Lihat pembahasan". Tampilkan nomor soal, tombol Lanjut dan Ulangi, serta jumlah soal yang berhasil. Tombol "Ulangi" hanya mengosongkan soal yang sedang dibuka, soal lain tetap.

3) KUIS: 10 soal pilihan ganda (A-D), satu soal per layar, dengan nomor soal. Mencakup keempat transformasi, objek titik, garis, dan bangun datar, serta minimal 3 soal cerita kontekstual (misalnya posisi benda atau motif batik pada koordinat). Rotasi hanya kelipatan 90 derajat, tanpa sin, cos, atau tan. Setiap soal punya jawaban benar yang sudah diverifikasi, pembahasan langkah demi langkah, dan feedback edukatif untuk jawaban salah yang menjelaskan kemungkinan kesalahannya (bukan hanya "Salah"). Tombol "Lanjut", dan di soal terakhir menjadi "Kirim jawaban".

4) HASIL: hanya bisa dibuka setelah kuis dikirim. Tampilkan skor total, skor per jenis transformasi (translasi, refleksi, rotasi, dilatasi), pembahasan tiap soal, saran materi yang perlu diulang, serta tombol "Ulangi kuis" (menuju Kuis) dan "Kembali belajar" (menuju Ruang Belajar).

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://transformasi-ruang-belajar.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/961b5673-53fa-4806-b339-fc65e5370bb1).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
