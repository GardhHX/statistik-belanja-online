# Statistik Belanja Online

> Dashboard ini membandingkan tingkat pembelian pengunjung baru dan pengunjung yang kembali berdasarkan 12.330 sesi dalam dataset Online Shoppers Purchasing Intention dari UCI Machine Learning Repository.

**Demo publik** belum tersedia. Untuk mencoba dashboard, ikuti [cara menjalankan di lokal](#cara-jalankan-di-lokal).

![Tampilan desktop Statistik Belanja Online dengan ringkasan dan tiga grafik perbandingan](docs/dashboard.png)

## Isi Dashboard

**Siapa yang lebih sering membeli dalam satu kunjungan?** Pada seluruh periode yang tercatat, 422 dari 1.694 kunjungan pengunjung baru menghasilkan pembelian (24,91%). Pada pengunjung yang kembali, angkanya 1.470 dari 10.551 kunjungan (13,93%). Dengan demikian, tingkat pembelian pengunjung baru lebih tinggi 10,98 poin persentase, meskipun pengunjung yang kembali mencatat lebih banyak kunjungan dengan pembelian.

| Grafik | Informasi yang ditampilkan |
| --- | --- |
| 1. Grafik batang berkelompok (*grouped bar chart*) | Perbandingan tingkat pembelian kedua jenis pengunjung pada Senin–Jumat dan Sabtu–Minggu. |
| 2. Grafik garis (*line chart*) | Perubahan tingkat pembelian setiap kelompok dari bulan ke bulan. Januari dan April tidak memiliki data. |
| 3. Grafik titik berpasangan (*dumbbell chart*) | Selisih tingkat pembelian kedua kelompok pada enam rentang jumlah halaman produk yang dikunjungi. |

**Fitur interaktif.** Pilih bulan dan jenis hari melalui menu filter atau klik batang dan titik bulan pada grafik. Arahkan kursor ke grafik untuk melihat rincian kunjungan dan pembelian. Klik legenda untuk menyembunyikan atau menampilkan kelompok. Tombol **Reset** mengembalikan tampilan awal.

Grafik batang tetap memperlihatkan kedua jenis hari. Grafik garis tetap memperlihatkan seluruh periode. Latar biru muda menandai pilihan aktif. Ringkasan dan grafik titik berpasangan mengikuti kedua filter.

**Animasi.** Chart.js menampilkan animasi saat grafik pertama kali dimuat dan saat pilihan berubah. Dashboard mengikuti pengaturan pengurangan gerakan pada perangkat.

## Sumber Data

- Dataset [Online Shoppers Purchasing Intention](https://archive.ics.uci.edu/dataset/468/online), C. Sakar dan Y. Kastro (2018), UCI Machine Learning Repository.
- [DOI 10.24432/C5F88Q](https://doi.org/10.24432/C5F88Q) · [Lisensi CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [CSV asli](data/online_shoppers_intention.csv).

Setiap baris mewakili satu sesi kunjungan. Tingkat pembelian dihitung dengan membagi jumlah sesi dengan `Revenue = TRUE` dengan total sesi dalam kelompok yang sama, lalu mengalikannya dengan 100%. Ringkasan keseluruhan mencakup 85 sesi kategori `Other`. Ketiga grafik membandingkan `New_Visitor` dan `Returning_Visitor`.

Skrip [prepare.py](prepare.py) mengelompokkan data berdasarkan `Month`, `Weekend`, `VisitorType`, dan rentang `ProductRelated`, lalu menghitung jumlah sesi dan sesi dengan pembelian. Hasilnya tersimpan di [data/summary.js](data/summary.js). Seluruh sesi asli tetap dihitung.

## Cara Jalankan di Lokal

1. Di GitHub, pilih **Code → Download ZIP** dan ekstrak arsipnya. Kamu juga bisa menggunakan perintah berikut.

   ```bash
   git clone https://github.com/GardhHX/statistik-belanja-online.git
   ```

2. Buka folder hasil ekstraksi atau kloning. Pertahankan struktur folder `data` dan `vendor`.
3. Buka `index.html` langsung di browser. Gunakan layar desktop atau laptop agar semua label mudah dibaca.

Dashboard bisa dibuka tanpa koneksi internet. Jika CSV diperbarui, jalankan `python prepare.py` dari folder proyek untuk membangun ulang ringkasan, lalu muat ulang halaman.

## Teknologi

- HTML, CSS, dan JavaScript untuk antarmuka, filter, dan perhitungan.
- Chart.js 4.5.1 untuk ketiga grafik. Versi web menggunakan CDN dengan [salinan lokal](vendor/chart.umd.min.js) sebagai cadangan. [Lisensi Chart.js](vendor/LICENSE.md).
- Python 3 dengan pustaka standar untuk menyiapkan data.
- Vercel direncanakan untuk publikasi pada tahap berikutnya.

## Anggota

- Gardha Dananjaya (1203230105)
