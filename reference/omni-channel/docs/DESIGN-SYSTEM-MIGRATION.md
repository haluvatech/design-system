# Migrasi design system

Status 18 Oktober 2026: login v2 **telah disetujui untuk digabungkan ke main**.
19 Oktober 2026: rancangan registrasi dan reset disetujui; implementasi untuk
review berada di branch `codex/auth-registration-recovery`. Migrasi halaman lain tetap bertahap.

| Halaman/flow | Acuan |
|---|---|
| `/app/login`: kata sandi, MFA, kode pemulihan | v2 |
| `/app/design-system` | Katalog existing + area contoh v2 terpisah |
| `/daftar`, `/app/forgot-password`, `/app/reset-password/{token}` | v2; email OTP dan layanan backend pusat, signup tetap mengikuti feature flag |
| Seluruh halaman lain, termasuk platform login, undangan, workspace picker, security dan session MFA | Existing |

## Arah visual

Preview [shadcn login-05](https://ui.shadcn.com/view/new-york-v4/login-05)
ditinjau langsung: form sempit di tengah, judul/subjudul terpusat, hirarki
aksi sederhana, tautan legal di bawah. Hanya komposisinya yang diadaptasi;
email, kata sandi, MFA, dan captcha tetap mengikuti backend proyek. Tidak
ada login Google/Apple karena belum didukung.

Acuan visual adalah komponen **Clean** pada
[Button](https://www.affectui.com/components/button?style=clean) dan
[Stepper Form](https://www.affectui.com/components/stepper-form), yang telah
ditinjau langsung. Bukan gaya Classic atau halaman login situs Affect UI.
Input putih dengan outline/shadow hairline, tombol flat radius 6 px, dan
proporsi kontrol 32 px diterapkan secara konsisten. Geist lokal, identitas
merek pada logo, favicon, dan ring fokus workspace dipertahankan.
Headline/tagline kustom workspace tetap ditampilkan sebagai judul/subjudul.
Komposisi memakai form di kiri dan panel ilustrasi di kanan pada desktop.
Login email/kata sandi memakai integration beam; akun/organisasi registrasi
memakai lead-sourcing. OTP dan pemulihan kata sandi memakai Frost Cloud cream/gold.
Panel disembunyikan di mobile.

## Sumber dan batas penggunaan

- Token: `resources/css/tk-tokens.css`, blok `.tk-v2`, namespace `--tk-v2-*`.
  Tidak mengubah token existing. Palet netral, spacing 8/16/24/32/40 dengan langkah 2/12/20,
  input/tombol/target 32 px pada desktop dan mobile. Input putih dengan
  radius 8 px, tombol flat radius 6 px (bukan pill),
  form putih tanpa card maksimum 384 px di kiri, panel ilustrasi di kanan.
- Komponen: `resources/views/components/tk/v2/`: auth-shell, input, button,
  notice, mfa-code, otp-input, auth-intro, auth-cover, integration-beam, lead-sourcing, auth-cloud, auth-legal,
  auth-account-prompt, help-disclosure. Gunakan sebagai `x-tk.v2.*`. Ikon `x-tk.icon` digunakan
  ulang tanpa styling legacy.
- CSS: `resources/css/design-system/v2.css`. Entry khusus, tidak memuat
  `app-shell.css` di login. Mengimpor sumber token dan reset border-box
  existing; tidak menambah preflight, dependency, global reset, atau portal.
  Kelas visual baru hanya berlaku pada batas v2.
- Layout: `resources/views/layouts/auth-v2.blade.php`; body `.tk-v2`.
  Logic Livewire/Alpine dari entry JS existing digunakan ulang; font berasal
  dari entry CSS bersama. Adapter OTP khusus v2 mempertahankan backend MFA;
  komponen MFA sesi existing tetap memakai implementasi legacy.
- Katalog: `/app/design-system` (admin), partial `resources/views/design-system/v2.blade.php`.
  Contoh shell, brand/logo fallback, input/password, focus, hint, error,
  button/disabled/loading, checkbox, notice, OTP, footer, dan tautan legal.

Jangan memakai komponen visual legacy dalam konten halaman v2 atau
memasang v2 ke halaman yang belum dimigrasikan. Komponen tanpa styling dan
logic boleh digunakan ulang. Tambah komponen hanya berdasarkan kebutuhan
flow yang sedang dikerjakan. Hapus legacy setelah seluruh pemakaiannya
dimigrasikan; tujuan akhirnya satu design system.

## Perilaku login

Header berada dalam alur grid, bukan absolute/fixed: Back kiri dan logo
kanan, termasuk mobile. Form dapat bertambah/scroll tanpa tertutup header.
Back menuju `landing` ketika marketing aktif, atau `help.index` (`/bantuan`)
ketika nonaktif; keduanya route publik existing, tidak mengandalkan history.
Tautan keluar memakai navigasi dokumen biasa agar stylesheet tidak tertahan
oleh navigasi SPA saat berpindah generasi desain.

Email/password, remember, rate limit, sesi, redirect intended, pemilih
workspace, Turnstile, MFA dan recovery tetap menggunakan komponen Livewire
Login existing. Form memberi status loading dan mencegah submit berulang,
validasi inline terhubung dengan aria-describedby, serta ring fokus.
Tautan bantuan kata sandi menjelaskan pemulihan melalui administrator; tidak
menambahkan endpoint reset mandiri atau SSO yang belum didukung.
Custom CSS workspace existing tetap didukung; CSS arbitrer yang diatur admin
bisa memengaruhi v2 dan perlu direview per workspace saat migrasi.

## Review lokal

Buka `http://127.0.0.1:8100/app/login`. Setup mengikuti README; database
development terpisah dari `omnichannel_test` untuk pengujian destruktif.
`npm run build` membangun entry v2 juga. Jalankan pemeriksaan mutu README
dan validasi desktop/mobile sebelum memigrasikan flow berikutnya.

## Validasi percontohan

- Browser: desktop 1440×900 dan 1280×720; mobile 375×812, 320×568, serta
  landscape 812×375. Tidak ada overflow horizontal; header tetap dalam alur
  ketika form bertambah tinggi dan halaman perlu digulir.
- Interaksi: Tab dan ring fokus, native required validation, password toggle,
  remember, Enter submit, loading/disabled, kredensial salah, redirect inbox,
  perpindahan fokus enam digit MFA, auto-submit, kode salah/reset, perpindahan
  recovery, dan recovery berhasil. Katalog dirender sebagai admin, termasuk
  contoh error aria-invalid dan aria-describedby. Browser IAB tidak mencatat
  error JavaScript aplikasi.
- Pemeriksaan: Pint lulus, PHPStan lulus (`--memory-limit=1G`), deptrac nol
  pelanggaran, build Vite/widget lulus, suite PostgreSQL **1448 lulus,
  4 dilewati, 5310 assertion**. Suite lokal membutuhkan batas memori PHP
  lebih tinggi dari default host 128 MB. Basis data pengujian terpisah dari
  data development.
- Mobile diuji melalui viewport browser, belum pada perangkat fisik atau
  keyboard virtual. Turnstile diuji lewat tes backend; widget live belum
  diuji karena kunci lokal kosong. Provider kanal belum dikonfigurasi,
  sehingga pengiriman pesan/integrasi eksternal belum diuji.
- `npm ci` mempertahankan lockfile; audit melaporkan advisory existing:
  2 critical, 8 high, 1 moderate. Composer menandai qossmic/deptrac abandoned.
  Pembaruan dependency bukan bagian percontohan UI ini.
- Docker host mengalami I/O error saat setup. Review lokal memakai
  PostgreSQL 16 native di 127.0.0.1:55499 dengan vector dan pg_trgm;
  tidak ada perubahan konfigurasi Docker proyek.

## Acuan komponen Clean dan font global — 18 Oktober 2026

Button Clean mendokumentasikan ukuran 24/28/32 px; login memakai 32 px.
Stepper Input pada preview Clean memiliki tinggi CSS 32 px, padding 10 px,
wrapper putih radius 8 px, serta shadow hairline 0.5 px + depth sangat
ringan. Tombol login memakai fill charcoal flat dan radius 6 px. Ukuran
32 px berlaku juga di mobile; font input mobile tetap 16 px agar tidak
memicu auto-zoom iOS. Header, logo, dan flow backend tetap sama.

Validasi browser revisi Clean: input/tombol terukur 32 px di desktop dan
mobile 375 px, background input rgb(255,255,255), radius input/tombol 8/6 px,
shadow outline 0.5 px, tanpa gradient tombol. Mobile tidak memiliki overflow
horizontal. Tab, ring fokus, submit Enter, loading/disabled dan error login
diverifikasi. Suite PostgreSQL 1448 lulus, 4 dilewati; build, Pint, PHPStan
dan deptrac lulus.

Geist Variable menjadi font global UI web, termasuk aplikasi existing,
platform, marketing, bantuan, legal, faktur HTML, dan widget. Sumber font:
`resources/css/fonts.css`; token aplikasi `--tk-font-sans`/`--tk-v2-font` di
`tk-tokens.css`. Paket Inter diganti @fontsource-variable/geist, font dibundel
lokal tanpa CDN. Halaman publik memiliki fallback system ketika build tidak
ada. Widget membawa font Latin inline melalui FontFace, dengan CSS tetap di
Shadow DOM; build widget bertambah sekitar 39 kB sebelum kompresi. Font
monospace, PDF DejaVu Sans, dan email Arial tetap untuk kebutuhan renderer.

Perubahan tipografi global ini pengecualian yang disengaja terhadap batas
migrasi per halaman; ukuran/komponen legacy tidak ikut dimigrasikan.

Preview widget berhasil dirender; interaksi di closed Shadow DOM tidak
dapat dijalankan oleh browser automation sehingga validasi widget terbatas
pada preview/build.

## Kontrak komponen dan revisi login — 18 Oktober 2026

API lengkap beserta guard: [DESIGN-SYSTEM-COMPONENTS.md](DESIGN-SYSTEM-COMPONENTS.md).
Button kini mendukung primary/secondary/ghost/destructive, sm/md/lg 24/28/32 px,
ikon kiri/kanan, icon-only dengan label wajib, loading focusable + aria-busy,
disabled native, dan lebar penuh opsional. Guard menolak konfigurasi tidak valid,
navigasi melalui button, serta aktivasi ulang ketika loading. Label tetap terbaca;
spinner/shimmer dan press feedback menghormati reduced-motion. Login eksplisit lg.

Input menyediakan label/hint/error terhubung, deskripsi eksternal yang digabung,
required, readonly, disabled (termasuk toggle password), invalid, ikon, file,
dan tipe native sesuai kebutuhan. Field group/grid/inline dicontohkan di katalog.
Komponen, contoh interaktif guard, dan dokumentasi tidak memerlukan library UI baru.

Revisi visual terbaru menggantikan bentuk card awal: canvas putih penuh, form
maksimum 384 px tanpa border/shadow/padding card, judul 24 px/600 dan deskripsi
14 px/400. Jarak form 12 px, checkbox/teks 8 px, baris checkbox 24 px. Kontrol
login tetap 32 px termasuk mobile. Header Back/logo tetap memiliki ruang sendiri.

Legal prose dan account prompt menjadi komponen reusable; copy English mengikuti
permintaan eksplisit. Link legal memakai route lokal. Sign up ditampilkan jika
signup.enabled; saat pendaftaran nonaktif, prompt memberi tautan bantuan admin.
Backend belum menyediakan reset password mandiri: “Lupa kata sandi?” membuka
bantuan pemulihan melalui disclosure keyboard-accessible, tanpa membuat janji
pengiriman email/reset yang belum didukung. Pesan penjelas MFA di bawah tombol
login dihapus; autentikasi dan tantangan MFA tetap berjalan.

Validasi revisi komponen/layout: desktop dan mobile 375 px; button terukur
24/28/32 px sesuai size, seluruh input/button login 32 px, input mobile 16 px,
background putih, form 384px tanpa border/shadow. Label/hint/error, disabled
password toggle, pencarian inline, guard klik/Enter berulang, fokus loading
Livewire, MFA sampai inbox, dan disclosure Enter/Escape diverifikasi.
Login mobile tidak overflow; katalog memakai shell legacy yang masih memiliki
scroll horizontal pada beberapa contoh legacy. Area v2 memakai grid satu kolom.
Reduced-motion diperiksa pada CSS; browser tool tidak menyediakan emulasinya.

Pemeriksaan terakhir: **1463 tes PHP lulus, 4 dilewati, 5353 assertion**;
**6 tes frontend guard lulus** (`node --test tests/Frontend/v2-button.test.js`).
Pint, PHPStan, deptrac (0 pelanggaran), build Vite/widget dan diff check lulus.
Tidak ada commit/push. MFA development sementara untuk validasi katalog sudah
dikembalikan ke kondisi awal; admin lokal tetap harus enroll MFA untuk review.

## Sinkronisasi main terbaru — 18 Oktober 2026

`git pull --ff-only origin main` selesai pada `993d028`. Perubahan lokal
sementara disimpan lalu diterapkan kembali tanpa konflik; isi patch tracked
dan seluruh file untracked dibandingkan dengan cadangan dan tetap identik.
Dependency Composer dipasang sesuai lockfile terbaru, empat migrasi tenant
lokal dijalankan, dan layanan app/Reverb/worker dimulai ulang.

Pemeriksaan gabungan terakhir: **1511 tes PHP lulus, 4 dilewati, 5532 assertion**;
**6 tes frontend guard lulus**, Pint/PHPStan/build lulus, deptrac nol pelanggaran.
Login hasil build terbaru kembali diukur: canvas putih, form 384px tanpa card,
Geist Variable, input/button 32px; submit Enter menampilkan loading aria-busy
sambil menjaga fokus. Tidak ada perubahan desain yang hilang saat sinkronisasi.

## Primary, OTP Clean, dan bahasa onboarding — 18 Oktober 2026

Button utama dan checkbox kini mengikuti warna primary workspace; varian
secondary/ghost/destructive tetap semantik. Teks legal dan prompt daftar
menggunakan Bahasa Indonesia, menggantikan copy Inggris permintaan sebelumnya.
Deskripsi/bantuan MFA memakai “aplikasi autentikator” dan “ruang kerja”.

OTP ditinjau dari preview visual dan registry resmi Affect UI Clean: diganti
menjadi komponen `x-tk.v2.otp-input`, satu native input dengan kotak visual,
paste/autofill, ring fokus meluncur, verifying shimmer, error shake/clear,
success morph, dark mode dan reduced-motion. Kotak40×44px mengikuti referensi
dan menyusut pada wadah sempit; email/password/button login tetap 32px.

Adapter MFA memakai layanan verifikasi existing. Status sukses hanya muncul
setelah server mengonfirmasi redirect; response/URL asli diteruskan setelah
motion 1 detik (langsung pada reduced-motion). Tidak ada perubahan sesi atau
metode autentikasi. Resend hanya API komponen opsional dan demo; tidak muncul
pada login MFA karena kode dibuat oleh aplikasi autentikator.

API, file, event, batas integrasi, dan contoh ada di DESIGN-SYSTEM-COMPONENTS.md.
Katalog menampilkan seluruh state termasuk error, sukses, dark, disabled,
alfanumerik, dan simulasi resend. Registry React diadaptasi ke stack proyek;
tidak ada dependency atau CSS reset baru.

Validasi terbaru: **1519 tes PHP lulus, 4 dilewati, 5552 assertion** dan
**20 tes frontend lulus**. Pint, PHPStan, deptrac0pelanggaran, build Vite/widget,
dan diff check lulus. Browser IAB tidak mencatat galat JavaScript aplikasi.

Primary button/checkbox sama-sama terukur rgb(42,53,133) pada tema default.
DesktopOTP40×44px; pada viewport320px kotak menyusut sekitar38.3×42.2px,
native input16px, enam kotak/satu input, tanpa overflow horizontal. Header
landscape tetap di atas form. Paste kode dengan spasi, keyboard Arrow/Home/
Backspace, error/clear, sukses/redirect inbox, dark mode, dan resend demo
diverifikasi. Resend tidak tampil pada login TOTP. Autofill diuji melalui
native input/atribut dan pengisian kode utuh; SMS/keyboard perangkat fisik
belum diuji. Reduced motion diuji pada logika frontend dan aturan CSS.

MFA sementara untuk browser dikembalikan pada akun pusat dan tenant; tidak
ada kredensial autentikator uji yang ditinggalkan. Halaman review kembali
ke login. Tidak commit/push.


### Revisi review: card, biru, dan OTP terpusat — 18 Oktober 2026

Acuan terbaru menggantikan keputusan tanpa card sebelumnya: auth-shell memakai
card putih berborder tipis, radius 14 px dan shadow halus. Lebar kontrol desktop
tetap 384 px; card 450 px termasuk padding 32 px dan border. Padding mobile
12 px dengan gutter 8 px agar kontrol tetap lebar. Tinggi input/button tetap 32 px.
OTP MFA dan petunjuk berada di tengah, memakai opsi align komponen generik.
Default primary v2 menjadi biru #0866FF (hover #0759DE) untuk CTA, checkbox,
focus dan ring OTP. Warna merek khusus workspace tetap dihormati melalui atribut
boundary; token merek legacy dan identitas logo tidak berubah.

Validasi revisi: desktop 1280 px, mobile 375/320 px; selisih pusat OTP terhadap
card 0 px pada desktop dan 320 px. Input desktop 384×32 px, card 450 px;
mobile 375 px memiliki input 333 px. Tidak ada overflow horizontal. Submit OTP
memunculkan loading lalu galat/clear; keyboard Tab menampilkan outline biru.
104 tes PHP terkait auth/shell/signup/komponen/branding dan 20 tes frontend
lulus; Vite/widget build, Pint, dan diff whitespace lulus. Console IAB bersih.
MFA akun review lokal telah dipulihkan setelah validasi.


### Arah final review: form + panel integration beam — 18 Oktober 2026

Menggantikan keputusan card sebelumnya setelah review pengguna: desktop memakai
form putih tanpa card di kiri, tetap maksimum 384 px, serta panel abu-abu sangat
muda di kanan dengan glow biru/lavender halus. Header Back kiri/logo kanan tetap
satu baris dan memiliki ruang layout sendiri. Panel disembunyikan di bawah
1024 px sehingga mobile langsung menampilkan form. OTP tetap terpusat dan
input/button 32 px; autentikasi tidak berubah.

Fondasi reusable: `auth-cover` untuk komposisi cover/copy, `integration-beam`
untuk scene SVG berisi logo produk serta WhatsApp, Instagram, Messenger,
Telegram, email, dan live chat. Pulsa mengikuti kurva masuk dan keluar pusat;
kontrol jeda, reduced motion, observer viewport dan visibilitas tab membatasi
animasi dekoratif. Tidak ada klaim koneksi aktual. Sumber visual/motion:
[Affect UI Integration Beam](https://www.affectui.com/illustrations/integration-beam),
diadaptasi ke Blade/Alpine; tanpa React, GSAP, atau dependency tambahan.


Validasi implementasi dua panel: desktop 1280×720 dan 1024×640 tanpa scrollbar
atau overflow horizontal, form desktop 384 px, kontrol 32 px. Mobile 375×812
dan 320×812 menampilkan form 335/280 px tanpa panel; motion berstatus paused.
OTP terpusat (selisih pusat 0 px pada desktop/mobile), pemulihan kode tetap
berfungsi, validasi kredensial salah tampil dan login + TOTP berhasil redirect
ke inbox. Kontrol jeda/putar diuji dengan mouse dan Enter; instance katalog
memiliki ID SVG terpisah dan hanya instance terlihat yang beranimasi.
Reduced motion, visibilitas tab dan cleanup listener/RAF diuji melalui Node;
pengaturan reduced motion OS tidak diubah saat pemeriksaan browser.

Pemeriksaan: 1519 tes PHP lulus, 4 dilewati, 5552 assertions; 24 tes frontend
lulus termasuk 4 tes lifecycle beam. Vite/widget build, Pint, PHPStan 1G,
deptrac (0 pelanggaran) dan diff whitespace lulus. Console IAB bersih.
MFA fixture lokal dipulihkan setelah pengujian; tidak ada commit/push.


Revisi spacing login: jarak email ke kelompok kata sandi/checkbox serta
kelompok tersebut ke tombol Masuk dinaikkan dari 12 menjadi 24 px.
Di dalam kelompok, gap tetap 12 px. Pola reusable `.tk-v2-form--relaxed`
dicontohkan di katalog. Tinggi/lebar kontrol dan spacing OTP tidak berubah.

Validasi spacing: kedua jarak terukur 24 px pada desktop 1280×720 dan mobile
375×812, tanpa overflow. Build Vite/widget, Pint, diff whitespace, dan 27 tes
autentikasi (140 assertions) lulus.


Penanda input v2: asterisk diganti `(wajib)`, input tanpa `required` kini
menampilkan `(opsional)`. Penanda memakai token muted dan ukuran 12 px/400.
Accessible name label dan validasi native dipertahankan; status opsional
dihubungkan sebagai deskripsi. Berlaku reusable pada input v2 dan katalog,
tanpa mengganti komponen legacy.

Validasi penanda: desktop 1280×720 dan mobile 320×812 tanpa overflow/penanda
menabrak bantuan password. Render wajib/opsional mempertahankan nama label
dan atribut required; deskripsi opsional terhubung ke ID yang tepat. Sebanyak
47 tes komponen/autentikasi (174 assertions), build Vite/widget, Pint, dan diff
whitespace lulus.


## Validasi integrasi ke main

Update remote sampai `12ec3db` diambil dengan `git pull --ff-only origin main`
tanpa konflik. Pada sumber gabungan terbaru, 1524 tes PHP lulus (4 dilewati,
5572 assertions), 24 tes frontend lulus, serta Pint, PHPStan 1G, deptrac
(0 pelanggaran), build Vite/widget, dan diff whitespace lulus. Smoke test
login setelah build menunjukkan penanda wajib dan panel beam berfungsi dengan
console bersih. Pengguna menyetujui commit dan push langsung karena checkout
sudah berada di branch main; halaman lain tetap belum dimigrasikan.
## Ilustrasi autentikasi

Login email/kata sandi memakai `x-tk.v2.integration-beam`. Registrasi tahap
akun/organisasi/penyiapan memakai `x-tk.v2.lead-sourcing`; verifikasi email
registrasi dan tantangan MFA/kode pemulihan memakai `x-tk.v2.auth-cloud` mode
`otp`. Lupa password dan reset tetap memakai awan frosted cream/gold mode
recovery/mail/password/success, pointer-follow dan mata menutup saat field
password aktif. Cover tetap tersembunyi di mobile; autentikasi tidak berubah.

## Landing produk — 19 Oktober 2026

Implementasi untuk review berada di branch `codex/landing-product-showcase`.
Pada tahap awal, `/` dengan `MARKETING_ENABLED=true` memakai v2 secara penuh;
harga, penawaran, bantuan dan legal saat itu masih existing (kini ikut v2, lihat
pembaruan 20 Oktober 2026 di bawah). Entry publik mandiri
`resources/css/design-system/marketing.css` + `resources/js/marketing.js` tidak
memuat runtime aplikasi. Identitas HO/Geist dan primary biru dipertahankan.

Pengecualian terbatas: cuplikan UI existing pada hero/tur berada dalam iframe
stateless, bukan konten DOM landing. Komponen `x-tk.product.conversation`,
`ticket-status`, `metric`, `volume`, dan `auto-reply` dipakai juga oleh layar
sumber; ekstraksi mempertahankan styling dan action aplikasi. Migrasi layar
sumber berikutnya wajib mengikutsertakan preview. `/pratinjau-produk` tidak
membaca sesi/tenant/database dan tidak menyediakan aksi kirim.

Katalog hidup: bagian “Design system v2 — landing produk” pada
`/app/design-system`. Dengan flag marketing aktif, iframe penuh menampilkan
seluruh kelas marketing, header/footer, CTA, keadaan terpilih/fokus tab, FAQ,
ringkasan paket, serta fragmen produk pada desktop/mobile. Katalog penuh
adalah dokumen tepercaya biasa; iframe produk di dalamnya memakai sandbox
allow-same-origin saja (tanpa script/form), CSP ketat, tanpa runtime. Token hanya di `tk-tokens.css`.

Referensi, struktur konten, batas sinkronisasi dan cara review:
[Landing page](LANDING-PAGE-CONTENT-PLAN.md#implementasi-19-oktober-2026).


Iterasi landing 19 Oktober 2026: diagram integrasi dan tur tab digantikan satu
scroll story reusable dengan enam tahap, ilustrasi koneksi dan empat preview
produk bersama. Pricing memakai pricing-plans/marketing-plan, switch periode dan
native details. Aset baru terisolasi di design-system/scroll-story.css,
pricing-plans.css serta marketing-story.js/marketing-pricing.js. Kontrak komponen
dan batas Pro ada pada panduan komponen dan rencana konten landing.


Section tantangan kini memakai ilustrasi reusable channel-convergence dengan
wheel kanal dan kursor dekoratif, mendampingi daftar masalah tanpa panel krem.
Katalog marketing memuat contoh langsung; animasi mengikuti policy visibility,
jeda dan reduced-motion bersama hero. Dashboard tidak dimigrasikan dalam iterasi ini.


### 20 Oktober 2026 — palet merek Haluva

Palet biru pada catatan historis di atas digantikan charcoal/gold/cream dari
haluva.tech. Primary/checkbox `#191C1B`, secondary outline netral dengan teks gelap,
aksen/logo `#B18A45`, focus/hover `#654718`, serta paper `#F5F3ED`. Token legacy
dan v2 diselaraskan, termasuk default tema, ilustrasi dan ekspor ikon.

Perubahan warna adalah pengecualian lintas generasi; tidak mengubah ukuran
kontrol, layout, atau tipografi. Warna status/kanal dan pengaturan merek khusus
workspace dipertahankan. Sumber, peran dan kontras: `docs/BRAND-ASSETS.md`.

Penyempurnaan hierarki: secondary memakai latar transparan dan outline tipis,
dengan hover cream. Gold tetap untuk aksen/logo, bukan fill aksi sekunder.
Perubahan berlaku pada komponen bersama dan contoh katalog.


### Migrasi halaman publik v2 (20 Oktober 2026)

- `/harga`, `/penawaran` (termasuk mode demo), `/bantuan` beserta artikel,
  `/syarat-layanan` dan `/privasi` kini dimigrasikan penuh ke `x-tk.v2.public-layout`.
  Aturan lama yang menyebut halaman tersebut masih existing telah digantikan
  oleh batas migrasi ini; halaman aplikasi lain tetap mengikuti status sebelumnya.
- Dokumen memakai `x-tk.v2.document-layout` dan `.tk-v2-prose`; formulir memakai
  input/textarea/button v2 dan native `x-tk.v2.select`. Styling bersama ada di
  `design-system/public-pages.css` (entry marketing), bukan CSS per layar.
  Semua token tetap berasal dari `tk-tokens.css`. Katalog hidup mencakup
  kontrol dan dokumen penuh, termasuk disclosure topik pada mobile.
- Header publik mengikuti sesi melalui `PublicPage` + `LandingAccess`, dengan
  respons `private, no-store`. Tidak ada perubahan autentikasi atau akses data.
- Pricing memakai satu komponen bersama; badge diskon berada di dalam pilihan
  Tahunan. Harga, kuota, pajak dan CTA tetap memakai Plan/config yang berlaku.
- Desktop scroll story tetap memakai preview sticky dan scroll halaman asli.
  Pada lebar ≤800px, keenam tahap berurutan memiliki preview di bawah teksnya;
  tidak ada panel sticky yang menutupi cerita, scrollbar cerita terpisah,
  atau intersepsi wheel/touch. Fixture iframe dimuat hanya saat mendekati
  viewport mobile, dengan tinggi mengikuti isi. Batas stateless/CSP/sandbox tetap.
- Isi legal, sanitasi Markdown bantuan, validasi/rate limit/honeypot dan pengiriman
  formulir penawaran tetap dipertahankan.


### Shell aplikasi dan Dashboard v2 (review lokal)

- Shell `/app/*` kini memakai header global, rail ikon, panel konteks berdasarkan
  `AppNavigation`, dan frame inset. Entry `design-system/workspace.css` memakai
  komponen `x-tk.v2.*`. Izin peran dan URL tetap berasal dari peta navigasi lama.
- Root `.tk-v2-shell` hanya mewarisi token/geometri. Header, rail, panel konteks,
  dan konten Dashboard serta Inbox memiliki boundary `.tk-v2` sendiri. Konten halaman lain
  tetap **legacy** di luar `.tk-v2`; jangan menerapkan reset/selector v2 ke
  seluruh turunan shell. Inbox memakai `inbox.css`, komponen `chat-message`,
  `inbox-sidebar`, `inbox-guide` dan modal v2; tanpa panel navigasi umum tambahan. Pengaturan memakai submenu kontekstual.
- Navigation rail memuat tujuan utama satu kali; submenu Pengaturan berada di
  dalam frame inset dengan warna subtle. Header Kembali/Maju → toggle → logo
  bertumpuk memiliki garis pembagi sejajar lebar submenu. Profil hanya avatar di
  dasar rail, detail akun tampil setelah dibuka.
- Toggle panel-left-close/open dan Ctrl+B hanya mengubah sidebar kontekstual,
  bukan rail; kontrol desktop disembunyikan pada halaman tanpa sidebar. Inbox
  memakai store yang sama untuk navigasinya sendiri. Mobile memakai drawer dengan
  backdrop, Escape, dan konten belakang inert. Ikon memiliki aria-label/title.
- Dashboard memakai panel, metric, volume, data-table, status dan filter v2.
  `x-tk.product.metric/volume` juga menjadi sumber untuk preview publik stateless;
  entry preview diperbarui tanpa menambah script, session atau aksi backend.
- Varian chart v2 opt-in lewat prop `v2`; penghitungan, polling, filter, dan scope
  pengguna tetap pada komponen/layanan existing. Palet grafik dibaca dari token
  boundary pada klien, tanpa mengubah dataset server.
- Pencarian, ketersediaan, notifikasi, profil, alert kanal, dan toast memakai v2
  dengan logic existing. Katalog shell/Dashboard ada di `/app/design-system`.
  Halaman platform tidak dimigrasikan. Belum dipublish sebelum review pengguna.

- Inbox v2 mempertahankan aksi/izin Livewire, jendela WhatsApp, template,
  lampiran, catatan, transfer, detail kontak dan riwayat. Bubble memakai
  pengirim, isi, waktu dan status nyata; jangan menambah reaksi atau read receipt
  fiktif. Sidebar sentence case, latar cool-white, aktif primary/aksen merek.
  Komponen product conversation/activity dan entry preview stateless ikut diperbarui.


## Migrasi penuh UI web — 21 Oktober 2026

Permintaan redesign penuh menggantikan batas migrasi bertahap sebelumnya untuk
seluruh halaman web `/app`, `/platform`, halaman tamu/undangan/pemilih workspace,
faktur HTML dan status penghapusan Threads. Landing, harga, penawaran, bantuan,
legal dan auth v2 tetap memakai komponen yang sama. PDF/email mempertahankan
font dan format renderer; widget tertanam tetap terisolasi dalam Shadow DOM.

- `layouts.app`, `layouts.platform`, dan `layouts.tamu` memuat entry
  `design-system/workspace.css`; tidak lagi memuat `app-shell.css`.
- Semua konten aplikasi berada dalam `.tk-v2` dan memakai `x-tk.v2.*`.
  `admin-layouts.css` mempertahankan geometri domain (termasuk editor bot,
  otomasi dan konfigurasi kanal) dalam namespace `.tk-v2-admin-*`.
  `admin.css` menyatukan hierarki, card putih, tabel, tab dan kontrol Clean.
- Adapter `action`, `form-input`, `form-select`, `form-textarea`, `card`,
  `badge`, `table`, `dropdown`, `tab`, `tab-item`, `th-sort` mempertahankan
  API slot/model/aksi operasional tanpa mengubah backend. Select menggunakan
  native-select v2 dengan chevron; input 32px dan fokus tipis.
- Semua token tetap di `tk-tokens.css`. Netral putih/slate tetap menjadi
  latar; primary charcoal dan accent gold mempertahankan identitas Haluva.
  Counter memakai gold-fill dengan teks charcoal, termasuk state aktif.
- `product.conversation` dipakai Inbox dan iframe stateless. Avatar kontak
  menampilkan inisial, dilengkapi ikon solid kanal di pojok kanan bawah.
  Provider-specific keys tidak diasumsikan sebagai nama ikon: identitas
  dipetakan dari metadata platform, dengan fallback Live chat untuk kanal asing.
- Katalog `/app/design-system` menampilkan seluruh fondasi operasional serta
  counter 97/132 dan sembilan kanal. Route, izin, MFA, pengiriman, SLA,
  pagination, filter dan event bisnis dipertahankan.

Validasi migrasi penuh: 1.832 tes backend lulus (4 dilewati), 7.078 assertion;
43 tes frontend lulus, termasuk regresi pointer capture kanvas Bot. Build,
Pint, PHPStan dan deptrac lulus. Desktop dan mobile 375px ditinjau untuk
Inbox/kanal/Kontak; tab Otomasi, modal dan editor Bot diuji dengan fixture
lokal terisolasi. Aksi provider live tidak dipicu oleh review UI.

Sinkronisasi main sampai `f6af2cc` mempertahankan perluasan Bot, Otomasi,
Broadcast/daftar penerima, gateway pembayaran dan perbaikan keamanan/operasional.
Partial UI baru ikut dimigrasikan ke v2; migrasi database additive dari main
tetap diperlukan saat deploy gabungan.


### Panel kanan login — 22 Oktober 2026 (review lokal)

Login email/kata sandi kini memakai `x-tk.v2.auth-showcase`, menggantikan
`integration-beam` pada layar tersebut. Komposisi mengikuti referensi Saber:
diagram kanal menuju logo Haluva, miniatur ringkasan layanan, dan ilustrasi
alur pesan. Narasi produk menggantikan testimoni/rating contoh. Contoh hidup
tersedia melalui auth-shell di katalog v2.

GSAP dimuat secara lazy untuk panel desktop yang terlihat; context dibersihkan
saat pergantian slide atau penghancuran komponen. Jeda pengguna, fokus keyboard,
reduced motion, tab tersembunyi, dan breakpoint menghentikan gerak/rotasi.
Form login, MFA, registrasi, pemulihan akun, dan otorisasi tidak berubah.
