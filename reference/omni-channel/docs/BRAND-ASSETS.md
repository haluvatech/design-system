# Identitas produk Haluva

Sumber bentuk adalah `public/brand/haluva-symbol.svg`: satu path yang dipakai
tiga kali pada rotasi 0°, 120°, 240°. Gold produk `#B18A45` adalah warna aset,
bukan warna tema tenant. Jangan mengubah satu bagian secara terpisah.

## Palet merek — 20 Oktober 2026

Sumber primer: [haluva.tech](https://haluva.tech/), diperiksa dari preview dan
CSS yang benar-benar dimuat: `--ink`, `--gold`, `--gold-text`, `--paper`,
`--white`, serta tombol header. Bentuk komponen, Geist, dan ukuran kontrol
Omnichannel tetap mengikuti design system aplikasi.

| Peran | Warna | Pemakaian |
| --- | --- | --- |
| Primary | `#191C1B` charcoal | Tombol utama, checkbox, sidebar, teks utama |
| Secondary | Transparan, outline `#DCD9CF` | Tombol pendukung dengan teks charcoal; hover cream |
| Aksen/logo | `#B18A45` gold | Logo, cahaya ilustrasi, penanda merek |
| Aksen teks/focus | `#654718` gold gelap | Teks aksen, fokus, hover primary |
| Paper | `#F5F3ED` cream | Latar section, panel auth, permukaan lembut |
| Kanvas | `#FFFEFA` warm white | Halaman v2; input tetap putih |

Primitive `--tk-palette-*`, semantic legacy `--tk-brand`/`--tk-secondary`, dan
semantic v2 `--tk-v2-primary`/`--tk-v2-secondary` bersumber hanya dari
`resources/css/tk-tokens.css`. Jangan memakai gold biasa untuk teks kecil
di atas cream/putih; gunakan gold gelap. Secondary memakai outline agar
hierarki primary solid tetap jelas. Teks charcoal pada kanvas memiliki kontras
sekitar 17:1, serta 15,47:1 pada hover cream. Gold terang `#C8A867` tetap
tersedia sebagai primitive palet, bukan fill tombol secondary.

Warna status sukses/peringatan/galat/informasi serta identitas resmi kanal
tetap memiliki maknanya sendiri. Warna merek workspace yang diatur eksplisit
tetap didahulukan untuk primary, focus dan aksen; secondary tetap outline netral.

Halaman publik legacy dan email yang belum memakai stylesheet token memiliki
fallback charcoal/cream yang sama. Perubahan ini menyelaraskan warna bawaan,
tanpa menyuntikkan reset atau seluruh stylesheet v2 ke halaman legacy.

## Pemakaian

- `x-tk.brand-symbol`: simbol bersama lintas generasi; prop `size` dalam px.
  Tanpa `label` berarti dekoratif di samping nama produk. Beri `label` bila
  simbol berdiri sendiri dan perlu nama aksesibel.
- `x-tk.v2.product-logo`: adapter styling v2 ke komponen bersama.
- `x-tk.favicon`: SVG, fallback ICO, dan Apple Touch Icon. Prop `workspace`
  mengaktifkan prioritas favicon upload tenant. Logo utama upload tetap
  diprioritaskan di header, sidebar, dan pusat ilustrasi.
- Nama produk ditulis sebagai teks hidup dalam Geist; jangan menempelkan
  PNG wordmark beresolusi rendah pada navbar.

## Ekspor

| Berkas | Ukuran / format | Pemakaian |
| --- | --- | --- |
| `favicon.ico` | 16/24/32/48/64 px | Browser lama dan permintaan favicon langsung |
| `icons/icon-192.png` | 192 px | PWA dan ikon notifikasi |
| `icons/icon-512.png` | 512 px | PWA |
| `icons/apple-touch-icon.png` | 180 px | Ikon layar utama Apple |
| `icons/badge-96.png` | 96 px, hitam transparan | Badge notifikasi monokrom |

Ekspor PNG/ICO berasal dari SVG, bukan hasil gambar AI. PWA/touch memakai
kanvas putih dengan artwork 78% agar aman pada pemotongan maskable. Badge
memakai alpha simbol tanpa kotak latar. Saat SVG berubah, ekspor ulang semua
aset di tabel, termasuk saat warna aset berubah. Rendering web selalu memakai SVG kanonis.

Pembaruan identitas ini berlaku di landing, auth/onboarding, ilustrasi,
shell aplikasi/platform, halaman publik existing dan pratinjau pengaturan
merek. Tidak mengubah logo organisasi yang sudah diunggah atau font PDF/email.
Contoh hidup ada di katalog `/app/design-system`.
