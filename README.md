# Statistik Belanja Online

Dashboard ini membandingkan tingkat pembelian Pengunjung Baru dan Pengunjung Lama berdasarkan 12.330 sesi belanja dari UCI Machine Learning Repository.

[**Buka dashboard**](https://statistik-belanja-online.vercel.app/) · [Jalankan di komputer](#cara-jalankan-di-lokal)

[![Beranda Statistik Belanja Online](docs/beranda.png)](https://statistik-belanja-online.vercel.app/)

## Isi Dashboard

Pengunjung Lama mencatat lebih banyak kunjungan yang berakhir dengan pembelian. Namun, jika dihitung sebagai persentase dari seluruh kunjungan masing-masing kelompok, tingkat pembelian Pengunjung Baru lebih tinggi **10,98 poin persentase**.

| Jenis pengunjung | Kunjungan | Kunjungan dengan pembelian | Tingkat pembelian |
|---|---:|---:|---:|
| Pengunjung Baru | 1.694 | 422 | 24,91% |
| Pengunjung Lama | 10.551 | 1.470 | 13,93% |
| Lainnya | 85 | 16 | 18,82% |
| Semua kunjungan | 12.330 | 1.908 | 15,47% |

Pengunjung Lama sudah pernah membuka situs, meski belum tentu pernah membeli. Satu baris mewakili satu kunjungan. Tingkat pembelian dihitung dengan membagi jumlah kunjungan yang menghasilkan pembelian (`Revenue = TRUE`) dengan seluruh kunjungan dalam kelompok yang sama, lalu mengalikannya dengan 100%. Kategori `Other` hanya masuk ke ringkasan total.

![Perbandingan hari biasa dan akhir pekan](docs/dashboard.png)

- [Ringkasan](https://statistik-belanja-online.vercel.app/#ringkasan) menggunakan grafik batang berkelompok untuk membandingkan Senin sampai Jumat dengan akhir pekan. Selisih kedua kelompok menyempit dari 12,91 menjadi 5,42 poin persentase.
- [Tren bulanan](https://statistik-belanja-online.vercel.app/#tren) menggunakan grafik garis. Kedua kelompok mencapai tingkat pembelian tertinggi pada November. Garis terputus karena Januari dan April tidak memiliki data.
- [Aktivitas Belanja](https://statistik-belanja-online.vercel.app/#produk) menggunakan grafik titik berpasangan (*dumbbell chart*). Jarak antartitik menunjukkan selisih tingkat pembelian. Selisih terbesar terjadi pada sesi yang membuka 19 sampai 38 halaman produk.

### Cara membaca grafik

Coba pilih **November** dan **Sabtu–Minggu**. Dari 791 kunjungan, 210 berakhir dengan pembelian. Ringkasan angka dan grafik Aktivitas Belanja mengikuti kedua filter. Grafik batang tetap memperlihatkan kedua jenis hari pada November. Grafik garis memperlihatkan akhir pekan di setiap bulan.

Klik batang atau titik bulan untuk memilih filter. Arahkan kursor ke grafik atau gunakan tombol panah setelah memilih grafik dengan Tab untuk melihat rincian. Klik legenda untuk menyembunyikan satu kelompok. Tekan **Reset** untuk mengembalikan tampilan awal. Tabel di bawah grafik memuat angka dari ketiga visualisasi. Tombol **Unduh CSV** menyimpan seluruh data asli.

Chart.js menjalankan animasi selama 420 milidetik saat grafik dimuat atau filter berubah. Animasi mengikuti pengaturan pengurangan gerakan di perangkat.

## Sumber Data

C. Sakar dan Y. Kastro (2018). [Online Shoppers Purchasing Intention](https://archive.ics.uci.edu/dataset/468/online). UCI Machine Learning Repository.

[CSV asli](data/online_shoppers_intention.csv) · [DOI 10.24432/C5F88Q](https://doi.org/10.24432/C5F88Q) · [Lisensi CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

## Cara Jalankan di Lokal

Unduh melalui **Code → Download ZIP**, lalu ekstrak. Jika menggunakan Git, jalankan perintah berikut.

```bash
git clone https://github.com/GardhHX/statistik-belanja-online.git
cd statistik-belanja-online
```

Buka `index.html` di browser. Biarkan folder `assets`, `data`, dan `vendor` di lokasi semula. Dashboard juga bisa dibuka tanpa koneksi internet.

## Teknologi

- HTML, CSS, dan JavaScript untuk tampilan, filter, dan perhitungan.
- Chart.js 4.5.1 untuk ketiga grafik. Versi web memuat pustaka dari CDN dengan [salinan lokal](vendor/chart.umd.min.js) sebagai cadangan. [Lisensi Chart.js](vendor/LICENSE.md).
- Python 3 untuk mengolah CSV. Jika data berubah, jalankan `python prepare.py` untuk memperbarui [data/summary.js](data/summary.js) sebelum memuat ulang halaman.
- Vercel CLI untuk deployment situs statis.

Ilustrasi tas, kartu, hadiah, dan bintang berasal dari [3dicons](https://github.com/realvjy/3dicons) karya Vijay Verma dengan lisensi [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/).

## Anggota

Gardha Dananjaya (1203230105)
