# OOTD Viral — situs artikel & rumah tautan Shopee Affiliate

Domain utama: **https://sungailaut.my.id** · URL cadangan Cloudflare Pages: https://sungailaut.pages.dev
Nama repo dan proyek Cloudflare Pages tetap `sungailaut` (jangan diganti namanya; nama proyek Pages tidak bisa diubah dan rename repo memutus koneksi deploy).

Isi situs: baju viral cewek (dress, atasan, setelan & kulot, outer), artikel berorientasi beli, plus halaman `/rekomendasi/` sebagai tujuan semua tautan di bio TikTok dan Instagram (@ootdviral).

## Status isi (30 Desember 2026)

| Halaman | Status | robots |
|---|---|---|
| `/` beranda | jadi | index |
| 7 kategori (`/dress/`, `/atasan/`, `/setelan-kulot/`, `/outer/`, `/lookbook/`, `/perbandingan/`, `/tips/`) | jadi | index |
| `/tips/panduan-ukuran-dress-online/` | artikel lengkap, tanpa tautan | index |
| `/dress/dress-kondangan-hijab-di-bawah-300rb/` | kerangka contoh, isi belum ada | **noindex, follow** |
| `/atasan/atasan-wanita-korean-style/` | kerangka contoh, isi belum ada | **noindex, follow** |
| `/rekomendasi/` | halaman kosong + panduan isi | **noindex, follow** |
| `/tentang/`, `/metode-review/`, `/disclosure/`, `/privasi/`, `/kontak/` | jadi | index |
| `404.html` | jadi | noindex |

Aturan: halaman yang masih kerangka/kosong **wajib** `noindex, follow` dan tidak masuk `sitemap.xml` sampai benar-benar terisi produk asli. Setelah mengisi, hapus `<meta name="robots" content="noindex, follow">` di file HTML halaman itu, tambahkan URL-nya ke `sitemap.xml`, lalu kirim ulang sitemap di Google Search Console.

## Struktur folder

```
index.html                  beranda
dress/index.html            kategori + daftar artikel
dress/dress-kondangan-hijab-di-bawah-300rb/index.html     kerangka artikel produk
atasan/index.html
atasan/atasan-wanita-korean-style/index.html              kerangka artikel produk
setelan-kulot/ outer/ lookbook/ perbandingan/ tips/       kategori
tips/panduan-ukuran-dress-online/index.html               artikel lengkap (indexed)
rekomendasi/index.html      hub produk yang tayang di video (kosong, noindex)
tentang/ metode-review/ disclosure/ privasi/ kontak/      halaman info
assets/style.css            palet plum; kelas siap pakai
assets/js/main.js           tahun footer + rel otomatis untuk tautan shopee.*
assets/favicon.svg
sitemap.xml robots.txt _headers 404.html
```
Setiap folder halaman memakai `index.html`. URL tanpa `.html` (contoh: `/dress/`).

## Aturan komisi (dasar perhitungan artikel)

- Program afiliasi Shopee (non-elektronik): tarif dasar 2%, **cap Rp10.000 per pesanan**.
- **Komisi XTRA** (produk bertanda XTRA di dashboard) dihitung di luar cap.
- Patokan artikel utama: **estimasi ≥ Rp20.000 per order**.
- Rumus: `min(tarif dasar x harga, Rp10.000) + (tarif XTRA x harga)`.

| Contoh produk | Harga | Dasar 2% | XTRA | Estimasi per order | Masuk tabel utama? |
|---|---|---|---|---|---|
| Dress | Rp250.000 | Rp5.000 | 8% = Rp20.000 | **Rp25.000** | ya |
| Dress murah | Rp150.000 | Rp3.000 | 8% = Rp12.000 | Rp15.000 | pelengkap |
| Atasan | Rp80.000 | Rp1.600 | 10% = Rp8.000 | Rp9.600 | pelengkap |
| Joran (lama) | Rp700.000 | Rp10.000 (cap) | 5% = Rp35.000 | Rp45.000 | contoh lama |

Semua tarif XTRA di atas contoh. **Angka asli wajib dibaca di dashboard Shopee Affiliate** saat mengisi tabel; jangan mengarang persentase.

## Cara mengisi artikel kerangka (dress & atasan)

1. Buka file artikel, cari `<span class="fill">[...]</span>` dan kotak `tpl-note` di bagian atas.
2. Di dashboard Shopee Affiliate → cari produk → catat: nama produk, harga, penjual (Star/Star+/Mall), tanda XTRA + persentase.
3. Ganti tiap `[Dress #1, nama produk]`, `[harga]`, `[bahan · ukuran]` dengan data asli. Untuk `[bahan · ukuran]` tulis yang ada di deskripsi, contoh `Rayon, midi 125 cm`.
4. Ganti tombol `<span class="btn-shop is-todo" ...>Tempel tautan</span>` menjadi:
   `<a class="btn-shop" href="TAUTAN_AFILIASI" target="_blank" rel="sponsored nofollow noopener">Cek di Shopee</a>`
   (skrip `main.js` juga otomatis memberi rel untuk semua tautan `shopee.*`).
5. Isi 3 kotak pilihan (`Pilihan utama`, `Alternatif termurah`, `Bahan paling adem`) dan bagian `[tanggal]`.
6. Hapus kotak `tpl-note`, ganti semua `[tanggal]`, lalu hapus baris `<meta name="robots" content="noindex, follow">` di file itu. Tanggal benar-benar hari Anda mengecek.
7. Tambah URL artikel ke `sitemap.xml` dan ke daftar artikel di halaman kategori (kalau belum ada).
8. Kalau ada produk yang komisinya di bawah Rp20.000, taruh di baris bawah tabel sebagai pelengkap keranjang dan tulis komisinya kecil.

Halaman `/rekomendasi/`: tambah kartu produk (nama, harga dicek, XTRA, tombol tautan) di atas kotak `.empty`, hapus kotak `tpl-note` dan `.empty`, hapus `noindex`, lalu masukkan ke sitemap.

## Mengganti data yang masih contoh

| Data | Nilai sekarang | Ganti kalau perlu |
|---|---|---|
| Penulis | Musliadi | — |
| Email situs | langsungbeli007@gmail.com | — |
| Tanggal cek | 30 Desember 2026 | ikuti hari cek |
| Media sosial | `@ootdviral` (TikTok, Instagram, YouTube) | sesuaikan dengan akun yang benar-benar ada; kalau belum dibuat, sembunyikan tautannya di footer + halaman tentang |
| Domain di canonical | https://sungailaut.my.id | tetap |

Email di halaman kontak/privasi/disclosure ikut diganti bila email situs berubah.

## Koneksi domain sungailaut.my.id ke Cloudflare Pages (sekali saja)

Situs sudah ter-deploy otomatis oleh Cloudflare Pages setiap ada push ke branch `main`. Ada dua hal yang harus dibuat di browser:

1. **Daftarkan domain ke akun Cloudflare.** Di dash.cloudflare.com → Add a domain (Add site) → `sungailaut.my.id` → pilih paket Free → lanjut sampai DNS record di-scan. Cloudflare akan memberi dua nameserver, bentuknya `xxx.ns.cloudflare.com`.
2. **Ganti nameserver di DomaiNesia.** Login DomaiNesia → menu Domain → `sungailaut.my.id` → Nameserver / Manage Nameservers → ganti NS yang ada dengan dua NS Cloudflare dari langkah 1 → simpan. Tunggu sampai status domain di Cloudflare menjadi Active (biasanya beberapa menit sampai beberapa jam, maksimal 1 sampai 2 hari).
3. **Pasang custom domain di proyek Pages.** Cloudflare → Workers & Pages → proyek `sungailaut` → tab Custom domains → Add custom domain → isi `sungailaut.my.id` → simpan. Karena zone sudah ada di akun yang sama, record DNS `CNAME sungailaut.pages.dev` dibuat otomatis. Ulangi untuk `www` bila mau.
4. **Cek.** Buka https://sungailaut.my.id, pastikan halaman OOTD Viral tampil dan gembok HTTPS ada. Kalau `www` juga dipasang, arahkan ke apex (atau sebaliknya) dengan Redirect Rule Cloudflare supaya tidak ada dua versi.
5. **Setelah domain aktif.** Buka Google Search Console → tambah properti `sungailaut.my.id` (tipe Domain atau URL prefix) → verifikasi → Sitemaps → kirim `https://sungailaut.my.id/sitemap.xml`. Sampai domain aktif, situs jangan didaftarkan ke Search Console memakai sungailaut.pages.dev (canonical sudah menunjuk ke sungailaut.my.id).

Sumber: Cloudflare Docs "Custom domains" (Pages) dan "Change your nameservers". Catatan: kalau DomaiNesia memakai nameserver kustom di pengaturan DNS-nya, hapus yang lama setelah yang baru tersimpan.

## Alur rutin saat video/tulisan baru terbit

1. Buat folder baru `/kategori/judul-singkat/index.html` dengan pola yang sama seperti artikel yang ada; pakai `<div class="crumbs">`, `<header class="article-head">`, `.article-body`.
2. Pasang tautan Shopee dengan `rel="sponsored nofollow noopener"`, tulis harga + tanggal cek, XTRA, dan estimasi komisi.
3. Tambah baris kartu di halaman kategori dan di sitemap.xml; `lastmod` ikut tanggal baru.
4. Push ke `main`. Cloudflare Pages deploy sendiri dalam 1 sampai 2 menit.
5. Tambahkan produknya ke `/rekomendasi/`.

## File lain

- `rekomendasi-niche-shopee-affiliate.html`, `rencana-90-hari-affiliate-baju-viral.html` (di perpustakaan Today, bukan di repo): rencana dan alasan pemilihan nishi baju viral.
- Situs ini sebelumnya membahas perlengkapan pancing; semua konten pancing sudah dihapus dari repo (folder reel, joran, senar-aksesori, umpan-lure, teknik, perbandingan, paket-pemula).
