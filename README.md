# Haluvatech Design System

Library UI internal Haluvatech. App shell dan komponen bersama diadaptasi dari Omni-channel v2 untuk Blade, React, dan Next.js. Ketiganya menggunakan token dan CSS yang sama.

| Bagian | Lokasi |
| --- | --- |
| Token warna, tipografi, ruang, dan radius | `styles/tokens.css` |
| Gaya komponen dan app shell | `styles/button.css`, `styles/primitives.css`, `styles/app-shell.css` |
| React dan Next.js | `react/` |
| Laravel Blade | `laravel/` |

## React

Pasang package dari repo GitHub public dengan commit SHA hasil rilis melalui HTTPS (tanpa SSH key atau token khusus).

```sh
npm install "git+https://github.com/haluvatech/design-system.git#<commit-sha>"
```

Muat CSS sekali dari entry point aplikasi.

```tsx
import '@haluvatech/design-system/styles.css';
import { Button } from '@haluvatech/design-system/react';

export function SaveAction() {
  return <Button type="submit">Simpan</Button>;
}
```

## Next.js App Router

Gunakan package npm yang sama. Taruh `import '@haluvatech/design-system/styles.css'` di `app/layout.tsx`. Button statis atau tombol submit form bisa dirender dari Server Component. Untuk `onClick` atau state UI, tempatkan pemanggilnya di Client Component.

## Laravel Blade

Tambahkan sumber Composer VCS dan pasang package. Gunakan SHA commit yang sama dengan package npm bila CSS dimuat lewat Vite.

```sh
composer config repositories.haluvatech-design-system vcs git@github.com:haluvatech/design-system.git
composer require "haluvatech/design-system:dev-main#<commit-sha>"
```

Service provider Laravel mendaftarkan komponen secara otomatis melalui package discovery. Muat CSS melalui Vite dari package npm di atas, atau jalankan perintah berikut dan muat `asset('vendor/haluvatech-design-system/index.css')` melalui layout Blade. Jalankan kembali perintah dengan `--force` untuk memperbarui aset setelah upgrade Composer.

```sh
php artisan vendor:publish --tag=haluvatech-design-system-assets
```

```blade
<x-haluva::button type="submit" variant="secondary">Simpan</x-haluva::button>
```

Aktifkan dropdown Select dengan menambahkan skrip berikut satu kali di layout Blade. Select mempertahankan nama field dan nilai yang dikirim form. Gunakan `<optgroup label="…">` untuk mengelompokkan item. Opsi tunggal mendukung pencarian dan navigasi keyboard. React dan Next.js memuat interaksi Select melalui adapter React.

```blade
<script type="module" src="{{ asset('vendor/haluvatech-design-system/select-auto.js') }}"></script>
```

Tempatkan teks tambahan seperti `WIB` sebelum chevron di sisi kanan. Di sisi kiri, pilih urutan yang mudah dibaca, misalnya ikon pencarian sebelum teks dan `Rp` sebelum angka.

## Tema produk dan tipografi

Library menyediakan ukuran, line height, letter spacing, bobot, spacing, radius, dan ukuran kontrol. Keluarga font dan warna produk diisi oleh aplikasi. Semua token CSS library memakai prefix `--haluva-`. Tanpa tema, kontrol memakai warna sistem browser dan font yang diwariskan. Muat stylesheet library sebelum stylesheet tema.

| Token CSS yang diisi produk | Pemakaian |
| --- | --- |
| `--haluva-font-family` | Keluarga font UI |
| `--haluva-action`, `--haluva-on-action`, `--haluva-action-hover` | Tombol primary |
| `--haluva-surface`, `--haluva-shell-surface`, `--haluva-field-surface` | Panel, app shell, field |
| `--haluva-text-color`, `--haluva-muted-text`, `--haluva-border` | Teks, teks sekunder, garis |
| `--haluva-hover-surface`, `--haluva-nav-active-surface`, `--haluva-focus` | Interaksi dan navigasi |
| `--haluva-badge-surface`, `--haluva-badge-text` | Badge netral |
| `--haluva-{success,warning,caution,danger,info}-{surface,text}`, `--haluva-danger-hover` | Status dan aksi berisiko |

Definisikan token tema pada wrapper produk, atribut `[data-haluva-theme="produk"]` pada elemen root (`<html>`) agar portal seperti modal/dropdown/popover tetap mewarisi token tema secara terisolasi, atau kelas `haluva-theme`. Keluarga font bawaan menggunakan `Inter, ui-sans-serif, system-ui, -apple-system, sans-serif`. Hindari gaya full uppercase dekoratif pada label antarmuka dan navigasi; gunakan kapitalisasi natural yang konsisten.

## Katalog komponen

| Blade | React / Next.js | Perilaku |
| --- | --- | --- |
| `x-haluva::app-shell` | `AppShell` | Topbar dengan rail, atau layout Flat dan Inset dengan tinggi header sejajar (`--haluva-workspace-header-height`), tombol lipat sidebar di area brand (`sidebarCollapsed`/`onSidebarCollapsedChange`), slot `breadcrumbs`, footer sidebar tetap di bawah (`sidebarFooter`/`mobileSidebarFooter`), mobile drawer (`mobileOpen`/`onMobileOpenChange`), dan panel kerja opsional |
| `x-haluva::nav-item` | `NavItem`, `NavGroup` | Tautan navigasi dengan state halaman aktif, slot ikon, dan pengelompokan label berkapitalisasi natural |
| `x-haluva::text` | `Text` | Body 14 px, caption 12 px, label 13 px, title 20 px, display 24 px pada root 16 px. Pilih tag semantik lewat `as`. |
| `x-haluva::button` | `Button` | Primary, secondary, ghost, destructive. Ukuran 24/28/32 px. |
| `x-haluva::badge` | `Badge` | Neutral, success, warning, caution, danger, info dengan tampilan `soft` (bawaan), `solid`, atau `outline`. Gunakan teks status yang bermakna. |
| `x-haluva::card` | `Card` | Header dan footer opsional, isi utama |
| `x-haluva::input`, `select`, `textarea` | `Input`, `Select`, `Textarea` | Kontrol native dengan label opsional, hint, error, `leading`/`trailing` ikon, `fieldClassName`, dan dukungan atribut HTML |
| `x-haluva::switch` | `Switch` | Pengaturan on/off menggunakan kontrol native dengan role switch |
| `x-haluva::separator` | `Separator` | Garis horizontal atau vertikal, dengan label horizontal opsional |
| `x-haluva::skeleton` | `Skeleton` | Placeholder dekoratif untuk baris teks atau lingkaran |
| `x-haluva::empty-state` | `EmptyState` | Pesan untuk daftar kosong, dengan ikon dan aksi opsional |
| `x-haluva::data-grid` | `DataGrid`, `DataGridToolbar`, `DataGridTabs`, `DataGridTitle`, `DataGridFilter`, `DataGridActiveFilters`, `DataGridColumnVisibility`, `DataGridSort`, `DataGridSortHeader`, `DataGridSearch`, `DataGridRowActions`, `DataGridSelectionBar`, `DataGridEmptyRow`, `DataGridLoadingRows`, `DataGridErrorRow`, `DataGridPagination` | Tabel data modular dengan toolbar di atas border tabel, tab/judul, filter bertingkat (flyout), atur kolom (dengan persistensi opsional), pengurutan sinkron toolbar & header, pencarian ekspansif, aksi baris portal, seleksi massal opsional, state kosong/memuat/gagal, serta pagination terintegrasi yang dapat dilokalkan |

Gunakan `variant="flat"` untuk sidebar, konten, dan panel kerja yang dipisah garis tipis. Gunakan `variant="inset"` untuk membingkai area konten dan panel kerja secara terpisah. Teruskan panel kanan melalui prop atau slot `workArea`. Opsi ini menggunakan `navigation` di sidebar dan menumpuk panel pada container sempit. Tanpa `variant`, AppShell menggunakan layout topbar dan rail yang sudah tersedia.

```tsx
import { AppShell, NavItem, Text, Card, Input } from '@haluvatech/design-system/react';

export function SettingsPage() {
    const navigation = <NavItem href="/settings" active>Pengaturan</NavItem>;
    return (
        <AppShell brand="Produk" navigation={navigation} mobileNavigation={navigation}
                  heading={<Text as="h1" variant="title">Pengaturan</Text>}>
            <Card><Input name="workspace" label="Nama workspace" required /></Card>
        </AppShell>
    );
}
```

```blade
<x-haluva::app-shell>
    <x-slot:brand>Produk</x-slot:brand>
    <x-slot:navigation><x-haluva::nav-item href="/settings" active>Pengaturan</x-haluva::nav-item></x-slot:navigation>
    <x-slot:mobile-navigation><x-haluva::nav-item href="/settings" active>Pengaturan</x-haluva::nav-item></x-slot:mobile-navigation>
    <x-slot:heading><x-haluva::text as="h1" variant="title">Pengaturan</x-haluva::text></x-slot:heading>
    <x-haluva::card><x-haluva::input name="workspace" label="Nama workspace" required /></x-haluva::card>
</x-haluva::app-shell>
```

Isi slot navigasi mobile bila menyediakan navigasi desktop. Shell memakai disclosure native dan menerima menu, branding, dan aksi dari aplikasi. Konten dan rute diatur oleh aplikasi. Gunakan ID konten berbeda jika merender lebih dari satu shell pada halaman yang sama.

## Checkbox

`Checkbox` tersedia melalui `@haluvatech/design-system/react` di React dan Next.js.
Gunakan prop `indeterminate` untuk pilihan sebagian, serta `description` dan `error` untuk keterangan.

```blade
<x-haluva::checkbox name="notifications" value="1" variant="card" aria-describedby="notifications-help">
    Notifikasi tiket
    <x-slot:description id="notifications-help">Saat ada balasan baru.</x-slot:description>
</x-haluva::checkbox>
```

Di Blade, gunakan atribut `aria-describedby` untuk menghubungkan slot deskripsi atau error.
Set properti DOM `input.indeterminate` untuk pilihan sebagian.

## Data Grid

`DataGrid` tersedia lewat `@haluvatech/design-system/react`. Di Blade, gunakan `x-haluva::data-grid`. Isi komponen menggunakan `thead` dan `tbody` native.

```tsx
import { DataGrid } from '@haluvatech/design-system/react';

<DataGrid label="Tiket" footer={<span>1 tiket</span>}>
    <thead><tr><th scope="col">Kontak</th><th scope="col">Status</th></tr></thead>
    <tbody><tr><td>Ayu</td><td>Terbuka</td></tr></tbody>
</DataGrid>
```

```blade
<x-haluva::data-grid label="Tiket">
    <thead><tr><th scope="col">Kontak</th><th scope="col">Status</th></tr></thead>
    <tbody><tr><td>Ayu</td><td>Terbuka</td></tr></tbody>
    <x-slot:footer>1 tiket</x-slot:footer>
</x-haluva::data-grid>
```

Komponen menyediakan area scroll horizontal yang bisa difokuskan, gaya header dan baris, serta footer di luar area scroll. Aplikasi menyediakan data, kontrol urut dan filter, state pilihan, dan navigasi halaman. Gunakan `is-selected` pada baris terpilih, `haluva-data-grid__start`, `haluva-data-grid__center`, `haluva-data-grid__end`, `haluva-data-grid__actions`, dan `haluva-data-grid__number` untuk perataan kolom, `--haluva-grid-cell-border` untuk garis antar kolom, serta `--haluva-grid-min-width` untuk mengatur lebar minimum tabel.

## Pengaturan dan status daftar

`Switch` memakai atribut input biasa seperti `checked`, `name`, dan `disabled`. Untuk deskripsi Blade, sambungkan slot deskripsi dan input dengan `aria-describedby`. Untuk `Separator` nondekoratif di Blade, sediakan `aria-label` jika perlu nama.

`Skeleton` memakai `--haluva-skeleton-width` dan `--haluva-skeleton-height`. Gunakan satu pesan status di wadah daftar saat data dimuat. Posisikan judul `EmptyState` sesuai hierarki halaman dengan `heading`, lalu tambahkan deskripsi dan aksi jika diperlukan.

## Sumber dan migrasi

Sumber desain adalah [Omni-channel v2](https://github.com/haluvatech/omni-channel), terutama `resources/css/tk-tokens.css`, `resources/css/design-system/v2.css`, `resources/css/design-system/workspace.css`, dan katalog `/app/design-system`. Adaptasi ini mencakup kerangka workspace serta primitive di atas. Rail yang bisa diperluas, drawer asli, password toggle, tombol loading dengan Livewire, dan primitive interaktif seperti dropdown, modal, tab, tabel, toast, serta OTP masih membutuhkan adaptasi dan verifikasi.

Produk yang mengambil versi starter sebelumnya perlu memindahkan warna workspace dan konfigurasi font ke kontrak tema saat upgrade. Lihat katalog Omni-channel untuk membandingkan komponen sebelum migrasi layar.

## Sumber komponen Omni-channel

Lihat [snapshot komponen asli](reference/omni-channel/README.md) untuk komponen Blade, App Shell, Data Grid, dan contoh halaman Semua Tiket.

## Affect UI Clean

Katalog menampilkan komponen Clean di kategori Haluvatech yang sesuai, dengan satu entri per fungsi. Paket React menyediakan 51 komponen Clean dari [registry publik Affect UI](https://github.com/flohoeller/affectui). Sumber MIT disalin dari commit `dffb785adc13dece05a5b02a8e06b7f8100cee10` dan lisensinya ada di [affect/LICENSE](affect/LICENSE).

Gunakan React 19 untuk koleksi ini. Di Next.js, gunakan contoh interaktif di Client Component. Contoh dan subpath impor tersedia per komponen di tab Code.

```tsx
"use client";

import { Avatar } from '@haluvatech/design-system/affect/avatar';

export default function Example() {
    return <Avatar name="Ayu Rahma" status="online" />;
}
```

Komponen yang diimpor dari koleksi ini menyediakan API React. Komponen Blade Haluvatech ada di namespace `x-haluva::`. Untuk memperbarui hasil build katalog dan modul React setelah mengubah contoh, jalankan `npm ci` lalu `npm run build:affect`.
