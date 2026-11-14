# Source Omni-channel

Snapshot komponen asli dari [Omni-channel commit `f0a9287`](https://github.com/haluvatech/omni-channel/tree/f0a928780cb58e3a6a3518e97a4d8650c28ad224). Path internal, class CSS, markup Blade, dan aset referensi mengikuti sumber.

- `resources/views/components/tk/v2/` mencakup 85 template komponen.
- `resources/views/layouts/app.blade.php` dan `layouts/partials/` mencakup App Shell, header, rail, dan navigasi mobile.
- `resources/views/livewire/app/tickets/index.blade.php` adalah komposisi halaman Semua Tiket.
- `resources/views/design-system/` dan `docs/` mencakup katalog dan dokumentasi.
- `resources/css/design-system/`, `resources/css/tk-tokens.css`, dan `resources/js/design-system/` berisi styling, token, dan perilaku asli.

Untuk melihat render asli, buka [Semua Tiket](https://omni.haluva.tech/app/tickets) atau [Katalog Omni-channel](https://omni.haluva.tech/app/design-system) dalam sesi Omni-channel.

Snapshot ini menyimpan sumber. Template dan skrip masih punya dependensi ke aplikasi Omni-channel (Livewire, Alpine, route, aset, dan layanan aplikasi). Adapter publik Haluvatech tetap tersedia melalui entry point yang terdokumentasi di README utama. Saat mengadaptasi komponen, pertahankan layout dan state asli serta petakan warna dan font ke tema produk.
