# sungailaut.id — kerangka situs siap unggah ke Cloudflare Pages

Kerangka situs statis untuk niche **perlengkapan pancing — mancing dari tepi (sungai, dermaga, pantai)**.
Tanpa build, tanpa database, tanpa font/aset eksternal. Semua halaman HTML jadi: tinggal unggah.

- **17 halaman**: beranda, 7 kategori, 5 halaman info, 3 artikel contoh, 1 halaman 404
- **Sosmed**: @sungailaut (TikTok, Instagram, YouTube) — sudah terpasang di footer & beranda
- **Domain**: `https://sungailaut.id` (semua tautan internal memakai path root, jadi pindah domain tidak merusak tautan)

> **Status:** kerangka. Tiga artikel masih berlabel **“Contoh kerangka”** dan punya kotak kuning `[isian]`.
> Jangan submit ke Google Search Console sebelum Bagian 4 selesai.

---

## 1. Isi folder

```
sungailaut/
├─ index.html                         Beranda (hero, kategori, artikel, tentang singkat, sosmed)
├─ 404.html                           Halaman 404 (noindex)
├─ robots.txt  sitemap.xml  _headers  Berkas bantu Cloudflare
├─ assets/
│  ├─ style.css                       Semua gaya (satu file)
│  ├─ main.js                         Tahun otomatis + rel="sponsored nofollow" untuk tautan shopee.*
│  └─ favicon.svg
├─ reel/index.html                    Kategori: Review Reel
│  └─ reel-pancing-laut-4000-terbaik/index.html      Artikel contoh #1 (review, ada tabel produk)
├─ joran/index.html                   Kategori: Review Joran
│  └─ joran-tegek-kolong-terbaik/index.html          Artikel contoh #2 (review, ada tabel produk)
├─ senar-aksesori/index.html          Kategori: Senar & Aksesori Darat
├─ umpan-lure/index.html              Kategori: Umpan & Lure
├─ teknik/index.html                  Kategori: Teknik & Tips
│  └─ cara-mancing-dasaran-sungai-arus-deras/index.html   Artikel contoh #3 (informasional, penarik)
├─ perbandingan/index.html            Kategori: Perbandingan
├─ paket-pemula/index.html            Kategori: Paket Pemula (daftar belanja)
├─ tentang/index.html                 Halaman wajib: Tentang
├─ metode-review/index.html           Metode review (kepercayaan)
├─ disclosure/index.html              Halaman wajib: Disclosure afiliasi
├─ privasi/index.html                 Kebijakan privasi
└─ kontak/index.html                  Kontak
```

Setiap kategori yang belum ada artikelnya menampilkan daftar “berikutnya di kategori ini” — judul dari 28 ide di rencana 90 hari — supaya halaman tidak kosong.

---

## 2. Cara unggah ke Cloudflare Pages

### Opsi A — Direct Upload (paling cepat, ±5 menit)

1. Buka `dash.cloudflare.com` → **Workers & Pages** → **Create** → tab **Pages** → **Upload assets**.
2. Nama project: `sungailaut` → **Create project**.
3. **Drag folder `sungailaut` ini** (folder yang berisi `index.html`) ke kotak unggah → **Deploy site**.
4. Situs hidup di `https://sungailaut.pages.dev`. Cek: beranda, satu kategori, satu artikel, dan alamat ngawur (mis. `/ngawur`) harus memunculkan halaman 404.
5. Update berikutnya: buka project → **Create new deployment** → drag folder lagi.

### Opsi B — GitHub (auto-deploy tiap kali file diubah)

1. Buat repo GitHub baru, mis. `sungailaut` (boleh private). Unggah **isi folder ini** ke root repo (jadi `index.html` ada sejajar dengan `README.md`).
2. Cloudflare Pages → **Connect to Git** → pilih repo → **Begin setup**.
3. Framework preset: **None**. Build command: kosongkan (atau `exit 0`). Build output directory: `/`.
4. **Save and Deploy**. Setiap push ke `main` otomatis ter-deploy.

Paket gratis Cloudflare Pages saat ini: bandwidth & request tak terbatas, 500 build/bulan (cek ulang di cloudflare.com bila ragu).

---

## 3. Pasang domain

1. Beli `sungailaut.id` di registrar pilihan Anda (kalau `.id` terpakai, pakai `sungailaut.com` — cek ketersediaan di kasir registrar).
2. Di dashboard Cloudflare: **Add a domain** → masukkan domain → salin 2 nameserver Cloudflare → ganti nameserver di registrar. Tunggu status *Active*.
3. Buka project Pages → **Custom domains** → **Set up a custom domain** → masukkan `sungailaut.id` (dan `www` bila mau).
4. Selesai. Sertifikat HTTPS otomatis.

**Kalau nama domainnya berbeda** (mis. jadi `sungailaut.com`), ganti alamat di canonical, sitemap, robots, dan breadcrumb data — satu perintah dari dalam folder ini:

```bash
grep -rl 'https://sungailaut.id' . | xargs sed -i 's#https://sungailaut.id#https://sungailaut.com#g'
```

---

## 4. Wajib diisi sebelum tayang / submit ke Google

| # | Yang diganti | Ada di | Cara |
|---|---|---|---|
| 1 | Email `halo@sungailaut.id` → email Anda | semua halaman | `grep -rl 'halo@sungailaut.id' . \| xargs sed -i 's/halo@sungailaut.id/EMAIL@gmail.com/g'` |
| 2 | Nama, kota, profesi, cerita singkat | `tentang/index.html` | ganti teks `[Nama Anda]`, `[kota / kawasan]`, `[pekerjaan, ...]`, `[tahun]` |
| 3 | Nama penulis di 2 artikel | artikel `reel/...` dan `joran/...` | ganti `[Nama Anda]` |
| 4 | Tombol “Tempel tautan” + isian kuning | 2 artikel contoh | lihat Bagian 5 dan 6 |
| 5 | Label “Contoh kerangka” + kotak kuning | beranda, kategori, artikel | hapus setelah artikel selesai |
| 6 | `lastmod` sitemap | `sitemap.xml` | ganti `2026-12-30` dengan tanggal terbit |
| 7 | Handle sosmed | footer & beranda | sudah `@sungailaut`; ganti kalau handle beda |

Cari semua isian kuning sekaligus: `grep -rn 'class="fill"' .` — atau buka situsnya, yang kuning itulah yang belum diisi.

---

## 5. Mengganti tombol jadi tautan afiliasi

Cari di artikel:

```html
<span class="btn-shop is-todo" title="Ganti dengan tautan afiliasi Shopee Anda">Tempel tautan</span>
```

Ganti seluruh `span` itu dengan tautan produk asli dari dashboard Shopee Affiliate:

```html
<a class="btn-shop" href="https://s.shopee.co.id/XXXXXXXX" target="_blank" rel="sponsored nofollow noopener">Cek di Shopee</a>
```

- Satu tombol = satu produk. Jangan taruh tautan afiliasi di luar produk yang benar-benar Anda rekomendasikan di artikel itu.
- `assets/main.js` otomatis menambahkan `rel="sponsored nofollow noopener"` ke tautan apa pun yang mengarah ke `shopee.*`, tapi menuliskannya langsung tetap yang terbaik.
- Catat produk + persen Komisi XTRA + harga + tanggal cek di sheet pelacakan (lihat rencana 90 hari).

---

## 6. Mengisi artikel contoh (checklist per artikel)

1. Buka dashboard Shopee Affiliate → cari produk → **utamakan produk bertanda Komisi XTRA**.
2. Hitung estimasi komisi per order: `(komisi dasar % + XTRA %) × harga`. Patokan: **≥ Rp20.000 per order**. (Kalkulator ada di rencana 90 hari bagian XTRA.)
3. Ganti di tabel: `[nama produk]`, `[Rp—]`, `[drag — kg · — g]`, `[— cm · sambung — bagian]`, `[tanggal]`.
4. Isi kotak “Tiga pilihan”: `Kenapa` 2–3 kalimat, `Catatan` = kekurangan jujur, dan tombol tautan.
5. `[penjual Star/Star+/Mall]` → tulis ulang apa adanya dari halaman produk.
6. Hapus kotak kuning `<div class="tpl-note">…</div>` di awal artikel.
7. Di beranda & kategori, hapus `<span class="sample">Contoh kerangka</span>` pada kartu artikel itu.
8. Perbarui `lastmod` di `sitemap.xml`, lalu unggah ulang.

Aturan singkat: harga selalu bertanggal, spesifikasi dari halaman produk (jangan dikarang), dan disclosure afiliasi ada di setiap artikel yang memuat tautan afiliasi.

---

## 7. Menambah artikel baru (tanpa alat tambahan)

1. Buat folder `/<kategori>/<slug>/` — slug huruf kecil, tanda hubung. Kategori: `reel`, `joran`, `senar-aksesori`, `umpan-lure`, `teknik`, `perbandingan`, `paket-pemula`.
2. Salin `index.html` dari artikel contoh sebagai cetakan. Ganti: `<title>`, `<meta name="description">`, `<link rel="canonical">`, `og:title`/`og:description`/`og:url`, `<h1>`, dan isi artikelnya. Biarkan bagian `<head>` lain, header, dan footer apa adanya.
3. Hapus `aria-current="page"` dari menu kategori lama dan pasang di kategori artikel baru.
4. Tambahkan kartu artikel di `/<kategori>/index.html` (dan di beranda bila jadi artikel unggulan), lalu hapus judulnya dari daftar “Berikutnya di kategori ini” kalau sudah ada.
5. Tambahkan `<url>` baru di `sitemap.xml`.
6. Unggah ulang.

---

## 8. Cek 5 menit setelah online

- [ ] Beranda, semua 7 kategori, 3 artikel, 5 halaman info terbuka tanpa tautan rusak
- [ ] Alamat ngawur (mis. `/abc`) → halaman 404 bernuansa sungailaut
- [ ] Klik tombol Shopee → produk terbuka di tab baru; URL diawali `https://s.shopee.co.id/...`
- [ ] `https://domain-anda/sitemap.xml` dan `/robots.txt` terbuka
- [ ] Google Search Console: tambah properti domain, verifikasi via DNS Cloudflare, **Sitemaps** → kirim `sitemap.xml`
- [ ] (Opsional) `pagespeed.web.dev` — situs ini tanpa font/gambar eksternal jadi mestinya cepat

---

## 9. Yang sudah benar & jangan diubah

- **Struktur URL**: `/kategori/slug/` — semua tautan internal memakai path absolut dari root (`/reel/`), cocok untuk Cloudflare Pages.
- **Tidak ada `href="#"`** — tidak ada tautan mati; tautan yang belum ada memakai `span`.
- **robots.txt** mengizinkan semua perayap dan menunjuk ke sitemap.
- **`_headers`** mengatur cache aset 7 hari + header keamanan dasar.
- **404.html** otomatis dipakai Cloudflare Pages untuk alamat yang tidak ada.
