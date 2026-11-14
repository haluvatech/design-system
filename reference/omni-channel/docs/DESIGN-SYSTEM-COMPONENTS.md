# Komponen v2

Acuan button: [Affect UI Clean](https://www.affectui.com/components/button?style=clean).
Pola input: [shadcn Input](https://ui.shadcn.com/docs/components/input), diadaptasi
ke Blade/Livewire tanpa React, Tailwind preflight, atau dependency UI tambahan.
Visual input mengikuti Clean: putih, tinggi 32 px, radius 8 px, hairline shadow.

Gunakan hanya dalam batas `.tk-v2`, pada halaman yang telah dimigrasikan.
Contoh hidup seluruh variasi: `/app/design-system`, area v2 di awal katalog.
Token hanya di `resources/css/tk-tokens.css`. CSS di
`resources/css/design-system/v2.css`; jangan menimpa ukuran lewat CSS per layar.

## Button — `x-tk.v2.button`

| Prop | Nilai/default | Pemakaian |
|---|---|---|
| `variant` | `primary` (default), `secondary`, `ghost`, `destructive` | Charcoal/primary workspace khusus, outline netral, transparan, merah lembut |
| `size` | `sm` 24 px, `md` 28 px (default), `lg` 32 px | Radius seluruh ukuran 6 px; login memakai `lg` |
| `type` | `button` (default), `submit`, `reset` | Menghindari submit tak sengaja |
| `icon`, `icon-right` | Nama ikon `x-tk.icon` | Ikon dekoratif di kiri/kanan |
| `loading` | Boolean, default false | State yang dikendalikan render server |
| `target` | Nama aksi Livewire | Mengikuti request aksi tersebut secara otomatis |
| `disabled` | Boolean, default false | Native disabled; tidak dapat difokuskan/diaktifkan |
| `block` | Boolean, default false | Lebar penuh; default mengikuti isi |

```blade
<x-tk.v2.button icon="plus">Tambah item</x-tk.v2.button>
<x-tk.v2.button variant="secondary" icon-right="chevron-right">Lanjutkan</x-tk.v2.button>
<x-tk.v2.button variant="ghost" icon="plus" aria-label="Tambah item" />
<x-tk.v2.button variant="destructive" icon="trash">Hapus</x-tk.v2.button>
<x-tk.v2.button loading>Menyimpan</x-tk.v2.button>
<x-tk.v2.button disabled>Simpan</x-tk.v2.button>

<form wire:submit="save">
    {{-- fields --}}
    <x-tk.v2.button type="submit" target="save" size="lg" block>Simpan</x-tk.v2.button>
</form>
<x-tk.v2.button wire:click="approve" target="approve">Setujui</x-tk.v2.button>
```

### Guard dan interaksi

- Varian, ukuran, type, serta boolean yang tidak valid ditolak saat render.
  Gunakan `:loading="$isSaving"`, bukan `loading="save"`; aksi memakai `target`.
- Tombol hanya untuk aksi. `href` ditolak; gunakan elemen tautan untuk navigasi,
  dan tab/segmented control untuk berganti tampilan. Varian destructive hanya
  gaya visual; otorisasi/konfirmasi bisnis tetap milik flow pemanggil.
- Tombol tanpa teks menjadi persegi dan wajib memiliki `icon`/`icon-right`
  serta `aria-label` yang menjelaskan aksi. Ikon disembunyikan dari screen reader.
- Loading mempertahankan label, mengganti ikon kiri dengan spinner, menampilkan
  shimmer, serta `aria-busy="true"`. Tombol tetap focusable; guard capture
  menolak klik, Enter/Space, dan submit ulang form saat request berlangsung.
- Integrasi Alpine berada di `resources/js/design-system/button.js`, terdaftar
  melalui instance Alpine existing di `app-shell.js`. Untuk form Livewire 3,
  komponen mengecualikan tombol dari traversal disable otomatis hanya selama
  event submit sinkron; atribut `wire:ignore` segera dilepas sehingga morph dan
  label server tetap diperbarui. Field lain tetap mengikuti proteksi Livewire.
- Komponen mengelola `x-data`, `aria-busy`, dan `data-loading`. Jangan menimpa
  state tersebut di halaman. Demo katalog memakai binding `data-loading` hanya
  untuk mensimulasikan request tanpa efek backend.
- Tombol native mendukung Enter/Space dan atribut HTML/ARIA/Livewire biasa.
  Focus ring tetap terlihat. Press scale 97%, spinner, dan shimmer berhenti
  pada `prefers-reduced-motion`; tidak ada library animasi tambahan.
- Guard UI mencegah interaksi ulang, bukan pengganti validasi, otorisasi,
  rate limit, transaksi atau idempotensi di backend.

## Input — `x-tk.v2.input`

```blade
<x-tk.v2.input label="Email" name="email" type="email" wire:model="email"
               autocomplete="email" placeholder="nama@instansi.go.id" required />
<x-tk.v2.input label="Kata sandi" name="password" type="password"
               wire:model="password" autocomplete="current-password" />
<x-tk.v2.input label="Cari" name="query" type="search" icon="magnifying-glass" />
<x-tk.v2.input label="Workspace" name="workspace" readonly value="Instansi" />
<x-tk.v2.input label="Lampiran" name="attachment" type="file" accept=".pdf,.png" />
<x-tk.v2.input label="Email" name="previewEmail" error="Email belum valid." />
```

- Label input menampilkan `(wajib)` jika atribut native `required` aktif; selain
  itu `(opsional)`. Penanda memakai teks 12 px/400 dan token muted, tanpa
  mengubah accessible name label. Status opsional terhubung melalui
  `aria-describedby`; status wajib tetap diumumkan lewat atribut native.
- `label` dan `name` wajib. `id` default `v2-{name}`; berikan ID unik jika nama
  yang sama muncul lebih dari sekali. Placeholder bukan pengganti label.
- `type` mendukung text, email, password, search, tel, url, number, date,
  datetime-local, month, week, time, dan file. Checkbox/radio/select/textarea
  memerlukan kontrol semantiknya sendiri; jangan dipaksa menjadi input teks.
- Variasi memakai atribut native: `required`, `disabled`, `readonly`, `min`,
  `max`, `accept`, `multiple`, `autocomplete`, dan atribut `wire:model` diteruskan.
  Validasi/file upload backend tetap tanggung jawab pemanggil.
- `hint`/`error` terhubung dengan `aria-describedby`. ID deskripsi pemanggil
  digabung/deduplicasi. Error otomatis membaca bag validasi berdasarkan `name`,
  atau dapat diberikan eksplisit; input invalid memakai `aria-invalid`.
- Password memiliki toggle dengan `aria-controls`, nama aksi dan pressed state.
  Toggle ikut disabled ketika input disabled. Paste/password manager tetap didukung.
- `icon` menambah ikon dekoratif sebelum input; input tetap 32 px.
- `.tk-v2-stack`, `.tk-v2-grid`, dan `.tk-v2-row` menyusun field group,
  dua kolom yang turun menjadi satu di mobile, serta input + tombol inline.
  Ini pola reusable, bukan variasi warna input. Contohnya ada di katalog.
- Ukuran input 32 px pada desktop/mobile; font input mobile 16 px untuk
  menghindari auto-zoom iOS. Atribut native dan warna fokus/error menjaga
  keterbacaan serta akses keyboard.

InputGroup dengan addon teks/aksi kompleks, badge, dan kontrol lain belum
menjadi library v2. Tambahkan ketika flow yang dimigrasikan membutuhkannya,
disertai kontrak aksesibilitas dan contoh katalog; jangan menyalin seluruh
library shadcn di muka.

## Pola autentikasi reusable

Gunakan `.tk-v2-form--relaxed` untuk jarak antarbagian 24 px (email → kelompok
kata sandi/checkbox → kelompok aksi). Kelompok di dalamnya memakai
`.tk-v2-form` dengan gap 12 px agar checkbox tetap dekat dengan kata sandi dan
prompt akun tetap dekat dengan tombol. Contoh ada pada preview auth-shell.


- `auth-shell`: header Back kiri/logo kanan, form putih tanpa card maksimum
  384 px di kiri, panel ilustrasi di kanan. Layout dua kolom mulai 1024 px;
  di bawahnya hanya form ditampilkan, header tetap sama.
- `auth-cover`: wrapper panel dengan `id`, `title`, `description`, dan slot
  ilustrasi; heading/deskripsi terpisah dari komponen animasi.
- `integration-beam`: ilustrasi reusable enam kanal menuju logo produk,
  diadaptasi dari [Affect UI Integration Beam](https://www.affectui.com/illustrations/integration-beam)
  ke SVG/CSS/Alpine tanpa memasang React atau library motion. Logo pusat memakai
  identitas workspace; tile kanal bukan tombol konfigurasi. Ilustrasi memiliki
  nama aksesibel, kontrol jeda/lanjutkan, dan menghormati reduced motion.
  Motion berhenti jika komponen di luar viewport, disembunyikan, atau tab tidak
  aktif. Tidak menampilkan status koneksi akun/sinkronisasi yang tidak nyata.
  Token visual `--tk-v2-beam-*` dan `--tk-v2-cover-*` hanya di `tk-tokens.css`.
  Contoh hidup tersedia dalam preview auth-shell di katalog v2.
- `auth-showcase`: panel kanan login dengan komposisi Saber: panggung di atas,
  narasi produk terpusat, identitas produk, serta titik navigasi di bawah.
  Tiga slide: kanal masuk ke pusat Haluva, ringkasan layanan, alur penanganan.
  Logo mengikuti workspace, fallback simbol Haluva resmi. Tidak memakai
  rating/testimoni rekaan; angka preview ditandai sebagai data ilustrasi.
  GSAP dimuat dinamis hanya saat desktop/panel terlihat dan gerak diizinkan.
  Context scoped dibersihkan pada pergantian slide/destroy; pause, fokus,
  tab tersembunyi, offscreen, breakpoint mobile, dan reduced motion menghentikan
  timeline serta timer rotasi. Tanpa GSAP, narasi dan pilihan slide tetap bekerja.
  Panel <1024px disembunyikan. Contoh hidup di preview auth-shell katalog v2.
- `auth-intro`: `title`, `id`, serta `level` h1/h2; slot deskripsi. Judul
  dan deskripsi memakai token hirarki, termasuk headline/tagline workspace.
- `auth-legal`: prose Terms of Service/Privacy Policy dengan route lokal.
- `auth-account-prompt`: Sign up ketika signup enabled, bantuan admin saat
  nonaktif. Tidak mengubah konfigurasi pendaftaran.
- `help-disclosure`: summary berlabel, slot isi bantuan, native keyboard,
  Escape menutup dan mengembalikan fokus, klik luar menutup.
- Input menerima slot `labelAction` di sisi label untuk tindakan kontekstual,
  misalnya disclosure “Lupa kata sandi?”. Isi slot tidak dimasukkan ke label
  input, sehingga accessible name tetap bersih.

Semua pola di atas memiliki contoh hidup pada shell preview katalog v2.

## OTP — `x-tk.v2.otp-input`

Diadaptasi dari registry [Affect UI OTP Input Clean](https://www.affectui.com/r/otp-input-clean.json)
dan preview [resmi](https://www.affectui.com/components/otp-input?style=clean).
Proyek tetap Blade/Livewire/Alpine; CLI shadcn untuk React tidak dijalankan
karena akan menghasilkan komponen React yang tidak digunakan oleh aplikasi.

```blade
<x-tk.v2.otp-input id="verify-code" name="code" label="Kode verifikasi"
                   :length="6" separator autofocus
                   x-on:otp-change="/* $event.detail.value */"
                   x-on:otp-complete="/* kirim ke layanan verifikasi */" />
```

| Prop | Default / aturan |
|---|---|
| `name`, `label`, `id` | Nama input dan label wajib terisi; id otomatis unik bila tidak diberikan |
| `length` | 6; integer 2–8 |
| `separator` | false; true di tengah, atau integer posisi di dalam kode |
| `numeric` | true; false mengizinkan huruf/angka kapital |
| `value` | String awal; perubahan eksternal melalui API event |
| `status` | idle, verifying, error, success |
| `error-message` | Pesan Bahasa Indonesia untuk galat verifikasi |
| `clear-on-error` | true; animasi shake lalu kosongkan kode |
| `success-label` | Terverifikasi |
| `align` | start atau center |
| `disabled`, `autofocus`, `required` | Boolean native |
| `resend`, `resend-in` | false / 30 detik; hanya bila layanan pengiriman tersedia |

Satu input native menyimpan seluruh kode; kotak visual tersembunyi dari screen
reader. `autocomplete=one-time-code`, numeric keyboard, paste dengan spasi/dash,
seleksi karakter, Arrow/Home/End/Backspace mengikuti input asli. Tidak ada enam
tab stop terpisah. Native input 16px mencegah zoom otomatis iOS.

Event keluar: `otp-change` dan `otp-complete` membawa `{ value }`; `otp-resend`
menyampaikan permintaan kirim ulang, bukan melakukan fetch/pengiriman sendiri.
Event masuk pada root komponen: `otp-status` dengan `{ status, message? }`, dan
`otp-reset` untuk mengulang. Contoh:

```js
field.dispatchEvent(new CustomEvent('otp-status', {
    detail: { status: 'error', message: 'Kode tidak cocok. Silakan coba lagi.' }
}));
```

Komponen memiliki state Alpine sendiri; `wire:model`, `x-data`, `x-model`, dan
atribut status yang bertabrakan ditolak. Boolean harus berupa boolean; gunakan
`:numeric="false"`, bukan string `numeric="false"`. Nilai awal/programmatic
reset tidak memicu verifikasi; input lengkap dari pengguna memicu completion.

Gaya/motion Clean dipertahankan: kotak 40×44px (mengecil pada wadah sempit),
hairline shadow, ring 260ms, digit pop/stagger 45ms, verifying shimmer, shake 420ms,
clear 700/980ms, serta morph sukses dan check. Dark mode mengikuti ancestor
`.dark`/`data-theme="dark"`; reduced motion menghentikan animasi dan transisi.
Ukuran OTP ini terpisah dari input email/kata sandi dan tombol login 32px.
Font mengikuti Geist dan accent terang mengikuti primary workspace.

Blade: `resources/views/components/tk/v2/otp-input.blade.php`; JS:
`resources/js/design-system/otp-input.js`; CSS scoped `otp-input.css`, diimpor
oleh entry v2. Seluruh token termasuk dark/container overrides tetap berada
di `resources/css/tk-tokens.css`. Contoh idle/interaktif, verifying, error,
success, disabled, alfanumerik, dark, dan resend ada di katalog.

### Adapter MFA aplikasi

`x-tk.v2.mfa-code` membungkus OTP dengan `tkV2OtpBridge` pada
`resources/js/design-system/otp-livewire.js`. Adapter menyetel `code` tanpa
request per digit lalu melakukan submit form `verifyCode` existing saat lengkap.
MFA authenticator tidak menampilkan resend: backend tidak mengirim SMS/email.

Verifying/error berasal dari lifecycle dan error bag Livewire. Status sukses
hanya ditampilkan setelah server mengembalikan redirect terkonfirmasi. Hook
`payload.intercept` Livewire 3 menunggu motion sukses 1 detik sebelum meneruskan
response asli ke handler Livewire; reduced-motion tidak menunggu. URL tujuan,
session, otorisasi, rate limit, MFA/recovery, dan autentikasi tetap ditentukan
backend. Adapter tidak membuat endpoint, mencoba kode, atau menyintesis redirect.
Kegagalan jaringan membuka kembali field dengan pesan galat; listener dibersihkan
ketika form diganti agar tidak mengganggu form/halaman lain.

## Bahasa dan primary

Default primary/checkbox memakai charcoal `#191C1B`, hover gold gelap `#654718`.
Secondary memakai latar transparan, outline netral dan teks charcoal; hover cream.
Fill gold tidak dipakai agar aksi sekunder tidak bersaing dengan primary.
Focus/teks aksen memakai gold gelap untuk kontras. Palet legacy dan v2 mengikuti
identitas haluva.tech; token warna saja berlaku lintas generasi. Auth-shell dan
boundary katalog menandai warna merek khusus dengan `data-workspace-brand="custom"`;
primary/hover/ring mengikuti `--tk-brand`/`--tk-brand-strong`/`--tk-ring`, sementara
secondary tetap outline netral. Lihat peran dan sumber warna di `docs/BRAND-ASSETS.md`.
OTP MFA memakai `align="center"` dan `.tk-v2-field--center` untuk petunjuk. Varian secondary/ghost/destructive tetap
memiliki peran masing-masing. Judul tetap netral.
Seluruh copy onboarding/login v2, legal, prompt daftar, bantuan, dan OTP memakai
Bahasa Indonesia. Identifier API/class tetap Bahasa Inggris.


## Registrasi dan pemulihan akun

- `x-tk.v2.step-progress`: `steps` (array minimal dua label) dan `current`
  (posisi 1-based); semantik nav/ordered list dan `aria-current="step"`.
- `x-tk.v2.textarea`: kontrak label/name/hint/error/required mengikuti input.
  `rows` 2–20 (default 3), multiline, native resize, readonly/disabled,
  `aria-describedby` dan penanda wajib/opsional. Ukuran multiline merupakan
  pengecualian kontrol satu baris 32 px.
- `x-tk.v2.email-code`: adapter verifikasi email signup dengan resend server,
  terpisah dari `mfa-code`. `resend-in` menunjukkan sisa cooldown saat reload;
  interval kirim ulang tetap 60 detik. OTP generik menerima `resendRemaining`
  opsional (0 sampai `resendIn`), tanpa mengubah interval pengiriman berikutnya.
- `x-tk.v2.email-recipient`: penegasan alamat penerima untuk OTP dan konfirmasi
  reset. Prop `email` dan `label` (default `Email tujuan`) wajib berupa string
  tidak kosong; `copyable` boolean (default `true`) mengendalikan tombol Salin.
  Alamat ditampilkan utuh, tebal, dapat dipilih, dan membungkus pada layar sempit.
  Tombol native mendukung keyboard; salin berhasil mengirim event `tk-v2-toast`
  dan ditampilkan melalui `x-tk.v2.toast` yang dipasang sekali pada layout v2.
  Toast memakai logic headless `tkToast` existing, diumumkan secara sopan,
  dapat ditutup, dan hilang setelah 6 detik tanpa menggeser form.
  Kegagalan tetap menampilkan petunjuk salin manual di dekat alamat email
  bila clipboard tidak tersedia/ditolak.
  Tidak menyatakan email sudah terkirim atau akun terdaftar; copy status
  pengiriman tetap tanggung jawab flow. Gunakan `wire:key` berdasarkan email
  saat penerima berubah agar status salin lama tidak terbawa.
- `x-tk.v2.turnstile`: widget bila kunci lingkungan tersedia, tanpa dependency
  tambahan. Backend tetap memvalidasi token; tidak ada captcha demo palsu.
- `auth-shell` menerima slot `back` untuk aksi antarstep, dengan fallback
  tautan publik default. Header dan identitas produk tetap sama.
- `x-tk.v2.lead-sourcing label="…"`: ilustrasi signup dengan susunan tujuh
  kartu dan cahaya horizontal 3,6 detik, diadaptasi dari
  [Affect UI Lead Sourcing](https://www.affectui.com/illustrations/lead-sourcing)
  menjadi Blade/Alpine. Email dan WhatsApp memakai ikon kanal bersama;
  pusat mengikuti logo/nama workspace. Empat kartu lain dekoratif.
  Tidak membaca status provider atau data calon pelanggan. Tombol jeda
  mempertahankan pilihan pengguna, motion berhenti saat offscreen/tab
  tersembunyi dan reduced-motion, serta listener dibersihkan saat unmount.
  Tanpa JS, ilustrasi tetap statis. CSS v2 terisolasi, tanpa dependency baru;
  contoh hidup tersedia di katalog.
- `auth-shell` menerima `illustration`: `integrations` (default), `leads`,
  `otp`, `recovery`, `password`, `mail`, atau `success`. Login email/kata sandi
  memakai `integration-beam`; registrasi tahap akun/organisasi/penyiapan
  memakai `leads` (`x-tk.v2.lead-sourcing`). Verifikasi email registrasi serta
  tantangan MFA/kode pemulihan memakai `otp`. Lupa/reset kata sandi tetap memakai
  mode recovery/mail/password/success. Kelima mode terakhir merender
  `x-tk.v2.auth-cloud` dengan palet cream/gold, adaptasi
  [Frost Cloud Affect UI](https://www.affectui.com/illustrations/frost-cloud)
  dari source React yang diberikan pengguna menjadi Blade/Alpine.
  `mode` komponen awan memakai `otp`, `recovery`, `password`, `mail`, atau
  `success`; `otp` memakai badge shield dan copy verifikasi umum, tanpa
  menyatakan kode MFA dikirim lewat email. SVG memakai ID unik;
  ilustrasi dekoratif tidak menggantikan status autentikasi pada form.
  Mata mengikuti pointer halaman dan menutup saat field password atau tombol
  tampil/sembunyikan mendapat fokus, termasuk saat password ditampilkan.
  Controller hanya membaca koordinat/fokus, tidak pernah nilai kredensial.
  Gerak berhenti ketika dijeda, tersembunyi, tab tidak aktif, atau reduced-motion;
  listener/RAF dibersihkan saat Livewire mengganti ilustrasi. Mobile tetap
  menyembunyikan cover. Contoh kelima mode tersedia di katalog.
- `.tk-v2-check--multiline` untuk persetujuan yang membungkus beberapa baris.
  Semua kelas baru dicontohkan di katalog `/app/design-system`.

Service/kontrak backend dan konfigurasi mail: `docs/AUTH-FLOWS-DESIGN.md`.

## Komponen publik / landing v2

- `x-tk.v2.public-layout`: dokumen publik, skip link, navigasi responsif dan
  footer. Entry CSS/JS publik mandiri; bukan layout aplikasi/Livewire.
- `x-tk.v2.public-brand`: identitas produk pusat, tanpa branding tenant. Landing
  memakai simbol gold tiga kanal simetris dengan wordmark Geist dua baris
  Haluva / Omnichannel. Nama produk khusus tetap mengikuti prop `name` atau
  konfigurasi marketing, tanpa dipaksa menjadi nama Haluva.
- `x-tk.v2.product-logo :size="32" label="…"`: simbol SVG reusable di
  `public/brand/haluva-symbol.svg`. Satu path diulang pada rotasi 0°/120°/240°;
  jangan mengubah bagian-bagiannya secara terpisah. Gold identitas `#B18A45`
  tetap melekat pada aset logo. `label` hanya untuk simbol mandiri; tanpa label
  gambar dekoratif (`alt=""`, `aria-hidden`) di samping nama produk. Dipakai
  navbar, footer, ilustrasi konvergensi dan favicon landing. Contoh ukuran
  24/32/48 px ada di katalog. `x-tk.brand-symbol` adalah sumber bersama tanpa
  bahasa visual v2: auth, integration beam, lead sourcing, sidebar aplikasi,
  panel platform, halaman publik existing dan pratinjau merek memakai simbol
  yang sama. Logo upload khusus organisasi tetap didahulukan.
- `x-tk.favicon :workspace="true"`: tautan ikon bersama. Halaman tenant
  mempertahankan favicon upload; halaman produk memakai SVG kanonis, fallback
  ICO multiresolusi, dan Apple Touch PNG. Ikon PWA 192/512 dan badge notifikasi
  juga diekspor dari simbol yang sama. Ini perubahan identitas lintas halaman,
  tanpa memigrasikan komponen/layout legacy menjadi v2.
- `x-tk.v2.action-link href="…" variant="primary|secondary|ghost" icon="…"`:
  navigasi native dengan visual tombol lg 32 px. Href wajib terisi, varian
  dibatasi; gunakan teks terlihat. Untuk aksi form tetap gunakan button.
- `x-tk.v2.section-intro eyebrow="…" title="…" description="…" id="…"`:
  judul section h2 dan deskripsi opsional; jangan pakai sebagai h1.
- `x-tk.v2.marketing-plan :plan="…" :trial-days="…" :featured="…"`:
  ringkasan paket pusat. Contact sales selalu ke penawaran; pendaftaran mandiri
  hanya ketika flag aktif. Harga tidak disalin ke template statis.

Semua kelas `.tk-v2-*` marketing memiliki spesimen hidup dokumen landing penuh
pada `design-system/marketing.blade.php` di katalog admin. Flag marketing perlu
aktif agar contoh publik dapat dimuat. Uji lebar desktop dan mobile melalui
contoh penuh. FAQ memakai details/summary native; tur tab mendukung panah,
Home/End dan fokus terlihat; motion memakai pause, reduced-motion, visibility
serta IntersectionObserver. Tidak ada GSAP/dependency tambahan.

### Komponen presentasi produk existing

`x-tk.product.*` adalah UI **legacy**. Hanya untuk layar existing dan dokumen
preview terisolasi, tidak untuk DOM konten v2:

| Komponen | Props utama | Pemakai aplikasi |
|---|---|---|
| conversation | name, preview, time, channel; pinned/unread; slot status/labels | Inbox |
| ticket-status | value, kind=status/sla | Daftar tiket |
| metric | label, value, variant; slot hint opsional | Dasbor |
| volume | values, peak, label aksesibel | Dasbor |
| auto-reply | title, description; slot field | Otomasi |

Komponen ini tidak menerima model dan tidak melakukan query/aksi/auth sendiri.
Layar sumber tetap memiliki otorisasi, binding dan action. Fixture terpisah
`ProductShowcase` memberikan data contoh. Katalog landing menampilkan semuanya
melalui hero/tur; migrasi komponen harus memperbarui kedua pemakai bersamaan.

### Badge kanal

`x-tk.v2.channel-badge channel="whatsapp|instagram|messenger|telegram|email|chat"`
menampilkan ikon dan nama kanal pada permukaan berwarna lembut. `label` opsional
untuk menyesuaikan teks; kanal tidak dikenal ditolak. Badge bersifat informasi,
bukan tombol atau indikator koneksi. Palet bersumber dari `tk-tokens.css`,
style dari `design-system/channel-badge.css`; contoh keenam kanal tersedia di
katalog landing. Geometri `x-tk.channel-icon` juga dipakai integration beam
existing agar ikon brand tidak disalin terpisah.

Gerak hero tersedia pada desktop dan preview Inbox tunggal di mobile.
Fokus hanya menjeda sementara; setelah fokus keluar animasi kembali mengikuti
pilihan jeda manual. Tetap berhenti saat offscreen, tab tersembunyi dan
reduced-motion aktif. Tombol jeda tersedia pada kedua ukuran layar.

### Struktur informasi dan navigasi publik

- CTA header (desktop/mobile), hero, penutup, dan footer memakai satu
  `LandingAccess::current()` dari controller. Tamu melihat Masuk/Minta demo;
  sesi workspace aktif melihat Buka dashboard (`app.dashboard`); operator
  platform aktif melihat Panel platform (`platform.home`, didahulukan bila
  kedua guard aktif). Akun nonaktif dan tantangan MFA yang belum selesai
  tidak dianggap login aktif. Jangan memanggil guard tenant di konteks pusat
  tanpa tenant. Landing memakai `Cache-Control: private, no-store` agar CTA
  suatu sesi tidak tersimpan untuk pengunjung lain. Iframe showcase tetap
  stateless; keputusan CTA tidak membuka akses atau melewati middleware tujuan.

- `public-layout`: header sticky 64 px desktop / 60 px mobile, blur 28 px dan
  fallback putih jika backdrop-filter tidak didukung. Disclosure mobile pada
  ≤1000 px memakai panel terpisah tanpa mendorong konten. Mendukung Escape,
  klik luar, penutupan setelah memilih tautan, serta perpindahan fokus keluar.
- `x-tk.v2.problem-solution number="…" title="…" impact="…" solution="…"`:
  ringkasan masalah dan bantuan produk, tanpa panel krem atau card per baris.
- `x-tk.v2.service-flow :steps="…"`: diagram kanal → Inbox → tim → evaluasi,
  dengan ordered list tahapan integrasi. Sumber konten landing berada di
  `LandingContent::journey()`. Kedua pola memiliki contoh langsung di katalog.
- CTA penutup memakai `.tk-v2-closing__orbs`: gradient lingkaran statis, blur
  dekoratif di belakang area teks. Warna tetap dari token marketing.
- `x-tk.v2.scroll-story id="…" :steps="…"` menggantikan tur tab mandiri.
  `steps` tidak boleh kosong: setiap item berisi `title`, `label`, `headline`,
  `description`, `outcome`, dan `previewStep` (null untuk ilustrasi melalui
  slot `visuals`, 0–3 untuk dokumen preview produk). `id` harus unik; `label`
  opsional memberi nama region. Sumber landing: `LandingContent::story()`.
  Slot ilustrasi memakai `x-tk.v2.connection-preview :stage="0|1"` dengan
  `data-story-visual` yang sesuai indeks. Ini ilustrasi, bukan status provider.
- Cerita memakai scroll halaman penuh, copy kiri dan preview sticky kanan.
  Pada ≤800 px preview berada di atas copy; tombol menjadi nomor tahap dengan
  nama aksesibel lengkap. Preview mobile adalah cuplikan, tanpa scroll iframe.
  Scroll halaman tetap native untuk keyboard/touch; tab mendukung panah/Home/End. Scroll
  diukur sekali per animation frame dan iframe hanya berganti saat tahap berubah.
  Tidak ada card pembungkus atau scrollbar terpisah. Seluruh enam tahap berada dalam section sebelum fitur; tidak ada wheel/touch interception, auto-play atau parallax. Fade ringan
  dimatikan pada reduced-motion. Copy lengkap tetap terbaca tanpa JavaScript.
- `x-tk.v2.pricing-plans :plans="…" :trial-days="…" default-billing="monthly"`
  menampilkan paket aktif dari controller. Default menerima monthly/yearly;
  switch tahunan hanya tersedia untuk diskon konfigurasi 1–99% dan setidaknya
  satu paket numerik. Harga dihitung sama dengan halaman harga existing.
  CTA tahunan memakai penawaran; bulanan mengikuti signup.enabled. Paket
  contact_sales tidak mendapat harga/trial buatan. Semua paket tetap satu
  workspace per organisasi. Native details terbuka awal dan tetap berfungsi
  tanpa JavaScript. `marketing-plan` juga dapat dipakai sendiri; props tambahan
  `billing`/`annualDiscount` opsional. Aset terisolasi: pricing-plans.css dan
  marketing-pricing.js (dipanggil entry marketing). Contoh interaktif pricing
  dan scroll story ada dalam specimen landing lengkap di katalog.
- `x-tk.product.activity :time="…"` + slot isi adalah baris aktivitas existing,
  dipakai Inbox dan preview. Styling tetap legacy di dokumen terisolasi.


### Ilustrasi perpindahan aplikasi → satu Inbox

`x-tk.v2.channel-convergence label="…"` adalah ilustrasi deklaratif Blade/CSS
untuk section tantangan; bukan layar produk live dan tidak memanggil provider.
Sumber visual: Model Wheel dan Project Flow Affect UI (preview publik diperiksa).
Gerak diadaptasi mandiri: daftar kanal berputar, kursor klik, lalu fokus ke Inbox
Haluva. Source Pro Project Flow tidak diakses. Logo memakai x-tk.channel-icon,
font serta warna memakai token v2 yang sudah ada. Aset terisolasi:
channel-convergence.css dan marketing-convergence.js; init dari entry marketing.

Satu siklus menyorot tiga kanal contoh sebelum berhenti sesaat pada hasil.
Tombol jeda mengendalikan timer/pulse. Motion berhenti saat offscreen/tab tidak
aktif/fokus konten; reduced motion dan tanpa JS menampilkan hasil statis.
Ilustrasi dekoratif inert/aria-hidden; figcaption menyampaikan makna secara
teks. Contoh langsung tersedia di katalog marketing dan landing #tantangan.
Kelas challenge-layout memasangkan daftar masalah dan ilustrasi; mobile
menampilkan ilustrasi sebelum daftar. Tidak mengubah dashboard aplikasi.

`x-tk.v2.light-trail shape="line|border"` menyediakan cahaya bergerak dengan
lintasan netral. Varian line memakai SVG path; border memakai rect yang mengikuti
ukuran card (radius 12 px), sehingga pulse mengikuti perimeter tanpa mengubah
warna border dasar. Dua lapisan stroke (glow/core) bergerak melalui dashoffset;
tidak ada library atau token warna baru. Stylesheet: light-trail.css, diimpor
entry marketing. Kedua varian terlihat di contoh channel-convergence katalog.
Play state diwariskan lewat properti lokal --light-trail-play-state dari boundary
motion; default paused, convergence mengikuti visibility/jeda. Reduced motion
menyembunyikan pulse dan menampilkan hasil akhir statis. Jeda membekukan
posisi cahaya. problem-solution kini menerima solution opsional; section tantangan
memakai satu kalimat singkat per masalah dan satu caption solusi pada ilustrasi.


Timing light-trail pada convergence: WhatsApp → Instagram tetap tanpa cahaya.
Saat Telegram dipilih, tunggu 650 ms agar wheel mendarat, kirim pulse garis
850 ms, lalu telusuri border 2.600 ms. Orbit hanya sekali (animation iteration=1,
fill forwards); stroke trace tumbuh dari 0 ke seluruh perimeter dan menetap
hingga urutan kanal dimulai kembali. Fase Telegram berlangsung 4.800 ms,
diikuti hold hasil 3.000 ms. Motion boundary menyimpan sisa waktu fase saat
jeda/offscreen agar CSS dan timer tetap selaras. Reduced motion/tanpa JS
menampilkan trace lengkap statis. Border CSS dasarnya tetap netral; warna aksen
akhir berasal dari jejak SVG, bukan penggantian warna seluruh card sekaligus.

### Public documents and native select

`x-tk.v2.select` follows the input/textarea label, name, id, hint, error,
required/optional, disabled and aria-describedby contract. Its slot contains
native options; selected values remain the caller's responsibility. Public
quote forms use the existing POST/CSRF/backend validation flow, without Alpine
or a separate form library.

`x-tk.v2.document-layout` accepts a navigation slot, optional support slot and
article content. Navigation is sticky on desktop and a native disclosure on
mobile. `.tk-v2-prose`, `.tk-v2-public-form`, `.tk-v2-form-grid`,
`.tk-v2-fieldset` and `.tk-v2-public-callout` are shared public patterns in
`design-system/public-pages.css`; live specimens are in `/app/design-system`.
The scroll story supports `mobileVisual0`, `mobileVisual1`, etc. for native
illustrations; product stages use isolated lazy fixture iframes on mobile.


### Workspace shell and Dashboard

`design-system/workspace.css` is the application shell entry. The outer
`.tk-v2-shell` is a geometry/token boundary, not a typography/reset boundary.
Only explicitly migrated areas have `.tk-v2`; legacy page slots remain outside.
`context-navigation` accepts filtered AppNavigation groups, `panel` accepts
`judul`/`kaki`, `data-table` accepts `kepala`/rows and an accessible label, and
`status` accepts neutral/brand/info/success/warning/danger. Navigation remains
links with wire:navigate; icon-only rail links require accessible names.
`product.metric` and `product.volume` are the shared v2 Dashboard/preview source.
Charts opt into v2 via a boolean property; chart data and access remain unchanged.
The catalog includes live shell, controls, metrics, empty states and tables.

The reusable `profile-menu` always uses an avatar-only trigger at the bottom
of the navigation rail. Name, role and email appear inside its disclosure. It opens upward with a viewport-bounded panel;
account security, workspace switching and POST logout retain their existing logic.
The header starts with native Back/Forward, sidebar toggle, and the stacked
Haluva/Omnichannel wordmark, followed by search, availability and notifications.
Primary destinations exist only on the rail. `context-navigation` is a genuine
submenu inside the inset frame, and the header divider uses its width token.

Shell sidebar surface uses `--tk-v2-shell-sidebar` (cool white) and the shared
280px `--tk-v2-shell-context` width. The white inset frame includes Inbox column
surfaces. `panel-left-close/open` only changes a contextual sidebar; pages without
one omit this desktop control while retaining the logo/breadcrumb divider.
The app entry and workspace wordmark lead to Inbox; explicit Dashboard links remain.

### Notification center v2

`x-tk.v2.notification-center` composes header, controls, scrollable list and footer
slots. `x-tk.v2.notification-item` accepts `href` for a whole-row semantic link:
clicking its title, preview or surrounding row opens the stored destination while
Livewire marks the owned notification read. Linked items have no expandable
`details` or redundant “Buka percakapan” / “Tandai dibaca” actions. Without `href`,
the native expandable summary and optional action slot remain available for
informational updates or notifications requiring a separate action. Never nest
interactive controls inside the row link; the action slot sits outside it.
Unread rows use a soft surface, stronger title, dot and visible “Belum dibaca”
label; read rows use a white surface and “Sudah dibaca”. Status is never conveyed
by color alone. The two-line preview and timestamp stay secondary. Chat targets
use `app.inbox?open={room}`; informational updates never invent destinations.
Both variants reuse v2 tokens and focus states, with live workspace catalog examples.
The Livewire bell adapts its existing user-owned database notifications: All/Unread
filters run before the 15-item limit, read state and bulk clear are server-owned.
Clear removes only the current user's read notifications; it never clears unread
or another user's records. Polling remains 30 seconds. Escape/close restore the
bell trigger; updates restore focus to the active view. No portal or React runtime.
Layout inspiration: https://uiarc.dev/components/blocks/notification-center.

`x-tk.v2.search-trigger` uses the shared 32px `--tk-v2-input-height` default,
white surface, cool-neutral outline/shadow and separate platform modifier/K keycaps.
It opens the existing global search; it is a button, not a second text input.
The actual search field and regular v2 inputs share that same 32px height.

Neutral surfaces use #F5F5F5 / cool white (#F8FAFC), with slate-gray borders
and muted text. Gold is reserved for explicit brand accents, not neutral fills.

### Inbox v2

`x-tk.v2.chat-message` menerima outgoing/failed, sender, time/datetime dan
status backend, slot isi serta failure opsional. Incoming memakai avatar initial,
outgoing primary; waktu/status berada di bawah bubble. `inbox-sidebar` menyatukan
heading dan toggle store shell. `inbox-guide` mempertahankan panduan per peran;
`modal` memakai kontrak event tk-modal-open/close yang sama. Fondasi Inbox berada
di `inbox-foundations.css`, komposisi di `inbox.css`; seluruh token di tk-tokens.css.
Katalog workspace memperlihatkan bubble, sidebar, modal dan iframe Inbox hidup.

`x-tk.v2.information` membungkus petunjuk informatif dengan ikon, surface subtle,
border dan role note. Contoh hidup pada katalog workspace. Select native v2
memakai caret dengan inset 8 px dan ruang teks 32 px di kanan. Modal Inbox
memakai overlay transparan token shell, blur, focus trap, Escape dan restore focus.
Filter Inbox menggabungkan urutan, status dibaca, kanal, sesi, layanan, agen dan label;
status dibaca terpisah dari belum dibalas, ikut URL dan tampilan kustom.

### Kontrol dan inspector Inbox

Select v2 memakai adapter `native-select`: browser native, ikon `chevron-down`
bersama dengan inset10px, serta label/hint/error dari komponen select existing.
Focus kontrol Inbox satu stroke inset1px dan halo2px; badan modal memberi ruang
agar ring tidak terpotong. Inspector kanan adalah kolom360px, tab di header
aplikasi melalui store headless inboxDetail; mobile fokus satu panel penuh
dengan header tab yang sama. Tidak ada salinan tab di badan inspector.
Toast v2 tampil kanan atas desktop, bawah mobile, maksimal3 kartu bertumpuk
yang mengembang saat hover/fokus; timer berhenti selama interaksi. Pesan utama
dan description opsional memakai payload event existing. Contoh hidup di katalog.
Melanjutkan tiket pending mempertahankan jam SLA; reopen tiket selesai adalah
aksi terpisah yang memulai siklus layanan baru.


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

### Menu utama overlay (21 Oktober 2026)

Rail desktop tetap memesan 56px dengan ikon saja; item aktif memakai navigation-active-surface (slate lembut) dengan teks/ikon gelap, konsisten pada menu expand, sidebar Inbox/Pengaturan dan drawer mobile; menu berlabel 240px memenuhi tinggi viewport dengan logo workspace di atas dan menimpa konten tanpa
pergeseran frame. Hover membuka setelah 120ms dan menutup setelah 250ms saat
pointer keluar; hanya fokus dari navigasi keyboard yang menahan menu terbuka.
Fokus sisa klik profil tidak menahan overlay, dan collapse menutup menu profil. Tombol Menu utama dan fokus tautan mendukung
keyboard; Escape menutup dan mengembalikan fokus ke tombol. Navigasi SPA
menutup menu. Avatar tetap sejajar pada dua mode, dengan nama/peran/chevron saat terbuka.
Preferensi hover tetap disimpan di browser melalui tk_nav_hover_expand; checklist
pengaturannya sementara tidak ditampilkan. Tombol buka menu tetap tersedia. State ini terpisah dari sidebar konteks (Ctrl+B).
Tablet dan mobile (lebar di bawah 1280px) memakai satu pola navigasi dan menyembunyikan history, membuka satu drawer berlabel dengan kategori Inbox,
tampilan kustom nyata, dan submenu Pengaturan sesuai izin. Drawer menjebak fokus,
menutup melalui Escape/backdrop/tautan, serta kembali ke tombol menu. Contoh hidup: katalog shell/Dashboard.

### Informasi pengadaan publik

`x-tk.v2.procurement-info` memakai dua card responsif untuk e-Katalog / INAPROC dan LPSE / SPSE, dengan action-link v2. Kedua pilihan selalu terlihat; tautan produk katalog hanya muncul jika tersedia. Contoh hidup
ada di landing katalog, landing publik dan halaman Harga. Informasi pembelian
dipisahkan dari kartu/tabel paket; tautan e-Katalog/INAPROC hanya muncul jika
MARKETING_EKATALOG_URL diisi dengan tautan resmi. Copy kosong tidak
mengasumsikan status pendaftaran. Prop id (default pengadaan) menjaga hubungan
heading/region saat dipakai ulang.

Pricing standar menampilkan agen termasuk, kapasitas kanal dan tanpa biaya
per percakapan. Enterprise tetap contact-sales dengan harga mulai dari sumber
Plan, tanpa diskon/trial mandiri. Tarif tambahan agen berasal dari Plan.
Contoh hidup kartu di katalog mengikuti data paket; formulir platform memakai
form-input v2 yang sama untuk tarif dan jumlah tambahan agen berbayar.


#### Penyempurnaan auth-showcase (22 Oktober 2026)

Mode `auth-shell` integrations memakai modifier `tk-v2-auth--showcase`:
viewport `100dvh`, grid dengan baris tengah yang dapat menyusut, serta ruang
header terpisah dari ilustrasi. Halaman tidak bertambah tinggi; form pada
layar sangat pendek tetap dapat digulir di area form agar validasi terjangkau.
Mode auth lain dan preview katalog tetap memiliki batas masing-masing.

Pulse kanal memakai tween atribut SVG `stroke-dashoffset` pecahan, bukan
properti CSS yang dibulatkan GSAP. Dua lapisan stroke menghasilkan inti cahaya
tipis dan glow kabur; halo pusat dan node tidak memakai outline gold tebal.
Ilustrasi alur menampilkan empat tahap (Pesan masuk, Ditugaskan, Diproses,
Selesai), perjalanan titik cahaya/progress, tanda selesai, dan keterangan
bertahap dalam timeline yang sama. Keadaan reduced-motion tetap ilustrasi
statis, tanpa menciptakan status provider atau aksi operasional.


Panel laporan `auth-showcase` kembali memakai miniatur ringkasan layanan dan
grafik volume harian. Indikator karosel berupa track pill dengan fill 0–100%
selama 10 detik, kemudian bergeser ke slide berikutnya. Timeline GSAP fill
menjadi satu-satunya clock rotasi: jeda, fokus keyboard, dan panel/tab tersembunyi
membekukan posisi progress; resume meneruskan sisa waktu. Pilihan slide manual
mereset progress. Reduced motion tetap statis tanpa rotasi otomatis.


## Data Grid

API, guard representasi data, query ownership, contoh slot dan state operasional
ada di [UX-DATA-GRID.md](UX-DATA-GRID.md). Contoh hidup ada pada bagian Data Grid
di `/app/design-system`; `table`/`data-table` kini menggunakan primitive yang sama.


### Data Grid pagination — 26 Oktober 2026

`x-tk.v2.table` / `data-grid-table` menerima `paginasi`, `pageSize`,
`pageSizeModel`, `pageSizeOptions` (default `[10,25,50,100]`) dan
`paginationDisabled` untuk contoh katalog. Footer selalu di dalam bingkai,
di luar scroll horizontal; angka halaman hanya berasal dari LengthAwarePaginator.
`pageSizeOptions` mempertahankan opsi domain Bot `[10,20,50,100]`, divalidasi
list integer unik 1–1000; ukuran aktif harus ada di daftar. Backend tetap
mengizinkan opsi dan mereset halaman secara mandiri. Jangan menyalin footer
atau selector per halaman. Card feed/catatan memakai standalone
`x-tk.v2.data-grid-pagination`. Guard: `DataGridArchitectureTest`.


### Tab dan breadcrumb — 26 Oktober 2026

Tab konten `x-tk.v2.tab` memakai segmented style bersama. Prop `garisBawah`
hanya dikonsumsi untuk kompatibilitas lama dan tidak memilih varian visual.
`tab-item` memakai `aria-selected` dan tabindex aktif0/inaktif-1; panah serta
Home/End berpindah melalui keyboard. Navigasi antarhalaman memakai tautan
`aria-current`, bukan role tab. Guard view melarang varian underline per layar.
Breadcrumb header memakai komponen bersama: ancestor clickable charcoal550,
current muted nonlink `aria-current=page`; jangan gunakan disabled link.


Header availability controls use a semantic soft surface, readable label, and status dot: green for Online, amber for Istirahat. Keep the action visually distinct from static metadata and preserve loading/disabled/focus behavior. Notifications use an outlined surface button with a strong icon and a gold unread counter; unread does not automatically mean danger. On ordinary phone widths retain the availability label; only very narrow screens use the labelled accessible compact control. Do not change notification read state or agent availability semantics merely to restyle them.


### Mobile workspace navigation levels

The shared mobile/tablet drawer shows one level at a time: main destinations,
permission-filtered Settings, or Inbox categories. Opening Settings or Inbox
replaces the list instead of appending a disclosure. A fixed back control above
the scrollable list returns to the main level and focuses its originating
entry. Reopening starts at the current page's level. Closing/Escape retains
the shell focus-trap/trigger behavior; leaf links keep real routes, Livewire
navigation and Inbox query filters. Profile stays outside the scrolling body
and its upward panel fits the drawer at 320px. Live example: the catalog's
workspace shell at `/app/design-system` below the desktop breakpoint.

Nested menus consume Escape only while open. Once closed, Escape reaches the
drawer; restore the shell trigger after the hidden/inert state settles.

### Row actions

`row-action(icon, tone=neutral, href=null, type=button, disabled=false)` renders
an icon with a visible label, as a button or native navigation link. Tones are
neutral/info/success/warning/danger. Use info for editing and danger for deletion;
keep native form, Livewire, permission and confirmation attributes. Icon and
label are required; unavailable links remain text rather than disabled anchors.
`row-actions` groups peers; action cells use `tk-v2-data-grid-cell--actions`.
`row-action-menu(label)` provides a viewport-constrained disclosure, keyboard
movement, Escape focus return and coordination with other row menus/dialogs.
The living catalog includes inline tones, disabled controls, a working disclosure,
wrappable metadata and the full-width Automation settings panel geometry.

Aksi responsif memakai satu DOM: di atas 1024px ikon + label; 601–1024px
ikon saja dengan accessible name dan tooltip; sampai 600px satu disclosure
ellipsis berisi aksi berlabel lengkap. `row-actions` mengaturnya otomatis;
grup yang sudah memuat `row-action-menu` memakai `:responsive="false"`
untuk mencegah menu bersarang. Form, CSRF dan Livewire tidak diduplikasi.
