# Haluvatech Design System

Library UI internal Haluvatech. Implementasi awal membawa Button dari Omni-channel v2 ke Blade, React, dan Next.js. Ketiganya menggunakan token dan CSS yang sama.

| Bagian | Lokasi |
| --- | --- |
| Token warna, tipografi, ruang, dan radius | `styles/tokens.css` |
| Gaya Button | `styles/button.css` |
| React dan Next.js | `react/` |
| Laravel Blade | `laravel/` |

## React

Pasang package dari repo GitHub private dengan commit SHA hasil rilis. Mesin developer dan CI perlu akses baca GitHub melalui SSH.

```sh
npm install "git+ssh://git@github.com/haluvatech/design-system.git#<commit-sha>"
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

Gunakan kelas `haluva-theme` pada wrapper untuk mewariskan token ke elemen lain atau menerapkan tema produk. Import `@haluvatech/design-system/tokens.css` bila hanya membutuhkan token.

## Kontrak Button

- `variant`: `primary` (default), `secondary`, `ghost`, `destructive`.
- `size`: `sm`, `md` (default), `lg`.
- `disabled` memakai atribut HTML native. `block` mengatur lebar penuh.
- Tipe default `button`. Setel `type="submit"` secara eksplisit untuk mengirim form.
- Font mengikuti `--font-geist` jika aplikasi mendefinisikannya, dengan fallback system UI.

## Pengembangan

Sumber awal adalah `resources/css/tk-tokens.css` dan aturan Button di `resources/css/design-system/v2.css` milik [Omni-channel](https://github.com/haluvatech/omni-channel). Adapter awal mencakup Button berlabel. Komponen berikutnya dapat menggunakan pola yang sama: gaya dan state bersama, markup sesuai framework, contoh penggunaan, dan perbandingan visual dengan katalog Omni-channel. Gunakan tag versi yang sama untuk npm dan Composer setelah integrasi aplikasi pertama tervalidasi.
