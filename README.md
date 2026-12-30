# OOTD Viral - situs artikel & rumah tautan Shopee Affiliate

Domain utama: **https://sungailaut.my.id** - URL cadangan Cloudflare Pages: https://sungailaut.pages.dev
Nama repo dan proyek Cloudflare Pages tetap `sungailaut` (jangan diganti).

Isi situs: baju viral cewek (dress, atasan, setelan & kulot, outer), artikel berorientasi beli, plus halaman `/rekomendasi/` sebagai tujuan semua tautan di bio TikTok dan Instagram (@ootdviral).

## Status isi (30 Desember 2026)

| Halaman | Status | robots |
|---|---|---|
| `/` beranda | jadi | index |
| 7 kategori (`/dress/`, `/atasan/`, `/setelan-kulot/`, `/outer/`, `/lookbook/`, `/perbandingan/`, `/tips/`) | jadi | index |
| `/tips/panduan-ukuran-dress-online/` | artikel lengkap, tanpa tautan | index |
| `/dress/dress-kondangan-hijab-di-bawah-300rb/` | **lengkap: 12 dress + 3 setelan, foto asli, tautan produk** | index |
| `/rekomendasi/` | **lengkap: 15 produk yang sama dengan artikel dress** | index |
| `/atasan/atasan-wanita-korean-style/` | kerangka (panduan memilih saja, 0 produk) | **noindex, follow** |
| `/tentang/`, `/metode-review/`, `/disclosure/`, `/privasi/`, `/kontak/` | jadi | index |
| `404.html` | jadi | noindex |

`sitemap.xml` berisi 16 URL. Artikel atasan belum masuk sitemap sampai daftar produknya terisi.

## Produk di artikel dress dan /rekomendasi/ (15 produk, 16 tautan masuk)

| Kunci `data-aff` | Produk (dari judul listing) | Tautan |
|---|---|---|
| `dress-01` | Yasmin Dress Kondangan Satin Silk Mix Brokat dan Payet | https://s.shopee.co.id/1BP5nWMBn7 |
| `dress-02` | Aulia Dress Brukat Satin Velvet Kombinasi Tile Spanggel | https://s.shopee.co.id/Lpyo8VUJh |
| `dress-03` | Vina Dress Burgundy Model Duyung | https://s.shopee.co.id/4LM7ZW6W1V |
| `dress-04` | Raya Dress Satu Set: Inner, Outer, dan Rok Tutu | https://s.shopee.co.id/9fNdvLpBX1 |
| `dress-05` | Davira Dress Susun Full Brukat | https://s.shopee.co.id/9KknWklJ5X |
| `dress-06` | ALEA Dress Gamis Pesta Velvet Mix Brokat Tile | https://s.shopee.co.id/2gDtaWoqGX |
| `dress-07` | NAURA Dress Maxi Pesta Payet | https://s.shopee.co.id/qmFPAZh4r |
| `dress-08` | Julia Dress Velvet Mix Tille Aplikasi Payet | https://s.shopee.co.id/9KknWnodFA |
| `dress-09` | Chiobushop Sibel II Long Dress Hijab Putih Ivory | https://s.shopee.co.id/AKdKif76iX |
| `dress-10` | Gamis Set Hijab Armani Silk | https://s.shopee.co.id/A00UK3ptQD |
| `dress-11` | Ellin Hijab Batika Dress Maxmara Luxs | https://s.shopee.co.id/1BP5nq5F4X |
| `dress-12` | Dress Tiana Bunga Midi Brokat Lengan Pendek | https://s.shopee.co.id/2gDtacHtZI |
| `setelan-01` | Dailysunnydress Setelan Raya: Tunik, Outer Kamari, Hijab Bella Square, Inner Manset, Celana Cutbray | https://s.shopee.co.id/2BHczdtNJ3 |
| `setelan-02` | Kamari Setelan Outfit Edisi Raya: Hijab Bella Square, Tunik, Celana Knit | https://s.shopee.co.id/BWYc2LIpd |
| `setelan-03` | Sadrina Daily Outfit Oneset Baju Muslim Remaja Anti UV | https://s.shopee.co.id/8KsGL4Ue04 |

- Tautan ke-4 dari daftar awal (`https://s.shopee.co.id/7fcZXexkkQ`) menuju produk yang sama dengan `dress-01` (Yasmin Dress), jadi hanya dipakai satu.
- Foto tiap produk ada di `assets/produk/<kunci>.jpg`, diambil dari foto utama listing Shopee (30 Des 2026), rasio 1:1. Atribusi di halaman: "foto: listing Shopee"; penjelasan di halaman `/disclosure/`.
- **Harga tidak dicantumkan** (halaman produk Shopee meminta login saat dicek). Tombol "Cek harga di Shopee" membuka tautan produk.
- **Status Komisi XTRA belum dicek** untuk ke-15 produk. Catat persentasenya dari dashboard lalu tambahkan di `/rekomendasi/` (bagian "Cara membaca daftar ini").
- Ikon cadangan: `slot-dress.svg` / `slot-atasan.svg` dipakai kalau foto gagal termuat.

## Mengganti tautan atau menambah produk

1. Tautan ada di dua tempat: atribut `href` tombol `a.btn-shop[data-aff]` di HTML dan peta `window.OOTD_AFF` di `assets/js/affiliate-links.js`. Kalau ganti tautan, ganti di keduanya.
2. Skrip `assets/js/main.js` hanya memakai URL di peta kalau diawali `https://`, lalu memasang `rel="sponsored nofollow noopener"`.
3. Foto baru: taruh `assets/produk/<kunci>.jpg` (persegi, 400-800 px).
4. Setelah artikel atasan terisi produk asli: hapus `<meta name="robots" content="noindex, follow">` di `atasan/atasan-wanita-korean-style/index.html`, tambahkan URL-nya ke `sitemap.xml`, lalu kirim ulang sitemap di Google Search Console.

## Aturan komisi (dasar perhitungan artikel)

- Program afiliasi Shopee (non-elektronik): tarif dasar 2%, **cap Rp10.000 per pesanan**.
- **Komisi XTRA** dihitung di luar cap.
- Patokan artikel utama: **estimasi >= Rp20.000 per order**.
- Rumus: `min(tarif dasar x harga, Rp10.000) + (tarif XTRA x harga)`.

| Contoh produk | Harga | Dasar 2% | XTRA | Estimasi per order | Masuk tabel utama? |
|---|---|---|---|---|---|
| Dress | Rp250.000 | Rp5.000 | 8% = Rp20.000 | **Rp25.000** | ya |
| Dress murah | Rp150.000 | Rp3.000 | 8% = Rp12.000 | Rp15.000 | pelengkap |
| Atasan | Rp80.000 | Rp1.600 | 10% = Rp8.000 | Rp9.600 | pelengkap |

Semua tarif XTRA di atas contoh. **Angka asli wajib dibaca di dashboard Shopee Affiliate.**

## Struktur folder

```
index.html                  beranda
dress/index.html            kategori + kartu artikel
dress/dress-kondangan-hijab-di-bawah-300rb/index.html    artikel lengkap (15 produk)
atasan/index.html
atasan/atasan-wanita-korean-style/index.html             kerangka (noindex)
setelan-kulot/ outer/ lookbook/ perbandingan/ tips/      kategori
tips/panduan-ukuran-dress-online/index.html              artikel lengkap (indexed)
rekomendasi/index.html      hub 15 produk (indexed)
tentang/ metode-review/ disclosure/ privasi/ kontak/     halaman info
assets/style.css            palet plum
assets/js/main.js           tahun footer + rel otomatis + peta tautan
assets/js/affiliate-links.js  peta 15 tautan produk
assets/produk/*.jpg         foto produk (15)
sitemap.xml robots.txt _headers 404.html
```

## Data yang masih perlu diisi pemilik

| Data | Nilai sekarang | Catatan |
|---|---|---|
| Status Komisi XTRA 15 produk | belum dicek | isi di /rekomendasi/ setelah lihat dashboard |
| Produk atasan korean style | 0 | kirim tautan produknya untuk melengkapi artikel atasan |
| Harga | tidak dicantumkan | keputusan pemilik: pembaca cek sendiri di Shopee |
| Email situs | langsungbeli007@gmail.com | - |
