# Docking Molekuler Tanpa Ngoding

Materi workshop **Vecura Campus Friends 2026** oleh Muhammad Dandy Nugraha
(Bioinformatika, IPB University). Dibuat sebagai web, bukan file PPT, supaya
bisa dibuka di mana saja tanpa kirim-kirim file.

**Buka di:** https://dandynugraha.github.io/vecura-workshop/

## Isinya

1. Analogi gembok dan anak kunci, dianimasikan, sebelum materi dimulai
2. Tiga pertanyaan pembuka buat peserta
3. Kenapa bikin obat itu lama, dan di bagian mana komputer menolong
4. Apa itu docking molekuler, dan apa saja yang dihasilkannya
5. Apa itu tool docking: AutoDock Vina, AutoDock 4, GNINA, DiffDock
6. Kenapa menjalankannya di server Vecura lebih enak daripada di laptop sendiri
7. Sepuluh langkah mendaftar akun, pakai tangkapan layar desktop
8. Sepuluh fitur Vecura setelah login, masing-masing dengan zoom ke bagiannya
9. Contoh perintah pertama dan cara membaca hasilnya

## Cara pakai waktu presentasi

- Maju: klik, geser ke kiri, panah kanan, spasi, atau Enter
- Mundur: panah kiri atau Backspace
- Layar penuh: tekan `F`
- Lompat ke slide tertentu: tambahkan `#nomor` di akhir alamatnya

Tiap slide punya beberapa tahap. Satu klik memunculkan satu bagian, jadi
penjelasannya bisa mengikuti kecepatan peserta.

## Struktur berkas

| Berkas | Isinya |
|---|---|
| `js/content.js` | Teks semua slide |
| `steps.json` | Sepuluh langkah pendaftaran beserta kotak sorotan |
| `feats.json` | Sepuluh fitur beserta kotak sorotan |
| `js/deck.js` | Mesin slide: navigasi, tahapan, zoom |
| `css/deck.css` | Warna dan tata letak, mengikuti template VCF26 |
| `assets/` | Tangkapan layar, maskot, dan gambar template |

Kotak sorotan di `steps.json` dan `feats.json` ditulis dalam persen terhadap
ukuran gambar, jadi tetap pas di layar ukuran apa pun. `zoomIndex` menentukan
kotak mana yang jadi tujuan zoom.

## Halaman absen

Daftar hadir workshop ada di repositori terpisah:
https://dandynugraha.github.io/absen-vecura/
