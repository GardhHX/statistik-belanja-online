# Statistik Belanja Online

> Dashboard ini membandingkan tingkat pembelian pengunjung baru dan pengunjung yang kembali berdasarkan 12.330 sesi belanja dari UCI Machine Learning Repository.

[Buka dashboard](https://statistik-belanja-online.vercel.app/) · [Cara menjalankan dashboard di komputer](#cara-jalankan-di-lokal)

![Tampilan Statistik Belanja Online](docs/dashboard.png)

## Isi Dashboard

Dari 1.694 kunjungan pengunjung baru, 422 berakhir dengan pembelian (24,91%). Pada kelompok pengunjung yang kembali, 1.470 dari 10.551 kunjungan berakhir dengan pembelian (13,93%). Jadi, meski jumlahnya lebih sedikit, pengunjung baru memiliki tingkat pembelian 10,98 poin persentase lebih tinggi.

- Grafik batang berkelompok (*grouped bar chart*) membandingkan tingkat pembelian pada hari Senin sampai Jumat dan pada akhir pekan.
- Grafik garis (*line chart*) menunjukkan perubahan tingkat pembelian tiap bulan. Data kunjungan hanya tersedia untuk 10 bulan, tanpa Januari dan April.
- Grafik titik berpasangan (*dumbbell chart*) membandingkan kedua kelompok pada enam rentang jumlah halaman produk yang dibuka. Semakin jauh jarak kedua titik, semakin besar selisih tingkat pembeliannya.

Pilih bulan dan jenis hari lewat menu filter, atau klik titik bulan dan batang pada grafik. Misalnya, pilih November dan akhir pekan. Ringkasan dan grafik titik berpasangan akan menampilkan kunjungan pada akhir pekan di bulan November. Grafik batang tetap menampilkan kedua jenis hari di bulan November, sedangkan grafik garis menampilkan tren akhir pekan sepanjang tahun. Latar biru muda menandai pilihan aktif.

Arahkan kursor ke grafik untuk melihat jumlah kunjungan dan pembelian. Klik nama kelompok pada legenda untuk menyembunyikan atau menampilkannya kembali. Tekan **Reset** untuk kembali ke tampilan awal.

Chart.js menganimasikan grafik saat halaman dibuka dan saat pilihan berubah. Animasi mengikuti pengaturan pengurangan gerakan di perangkat.

## Sumber Data

C. Sakar dan Y. Kastro (2018). [Online Shoppers Purchasing Intention](https://archive.ics.uci.edu/dataset/468/online). UCI Machine Learning Repository.

[CSV asli](data/online_shoppers_intention.csv) · [DOI 10.24432/C5F88Q](https://doi.org/10.24432/C5F88Q) · [Lisensi CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

Satu baris data mewakili satu kunjungan. Tingkat pembelian adalah persentase kunjungan yang menghasilkan pembelian (`Revenue = TRUE`) dalam masing-masing kelompok. Ringkasan mencakup seluruh sesi, termasuk 85 sesi kategori `Other`. Ketiga grafik hanya membandingkan `New_Visitor` dan `Returning_Visitor`.

## Cara Jalankan di Lokal

Unduh proyek melalui **Code → Download ZIP** di GitHub, lalu ekstrak arsipnya. Jika menggunakan Git, jalankan perintah berikut.

```bash
git clone https://github.com/GardhHX/statistik-belanja-online.git
```

Buka `index.html` di browser laptop atau komputer. Biarkan folder `data` dan `vendor` di lokasi semula agar dashboard bisa dibuka tanpa koneksi internet.

## Teknologi

- HTML, CSS, dan JavaScript untuk tampilan, filter, dan perhitungan tingkat pembelian.
- Chart.js 4.5.1 untuk ketiga grafik. Saat dibuka melalui server web, dashboard memuat Chart.js dari CDN dengan [salinan lokal](vendor/chart.umd.min.js) sebagai cadangan. [Lisensi Chart.js](vendor/LICENSE.md).
- Python 3 untuk mengolah CSV dengan pustaka standar.
- Vercel untuk hosting dashboard.

Skrip [prepare.py](prepare.py) menghitung jumlah kunjungan dan pembelian berdasarkan `Month`, `Weekend`, `VisitorType`, dan rentang `ProductRelated`. Hasilnya sudah tersimpan di [data/summary.js](data/summary.js). Jika isi CSV berubah, jalankan `python prepare.py` dari folder proyek lalu muat ulang halaman.

## Anggota

Gardha Dananjaya (1203230105)
