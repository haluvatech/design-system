# Data Grid dan aturan UX Haluva

## Sumber dan keputusan

Referensi pengguna: [video Kole Jain](https://www.youtube.com/watch?v=Ksx9C2-3yMo)
dan [Dashboard Flaws di Figma](https://www.figma.com/design/J6CK6pjiIys14ACWuTB4RK/Dashboard-Flaws?node-id=0-1).
Transkrip lengkap serta contoh visual diperiksa pada 25 Oktober 2026. Viewer
publik Figma dapat dilihat; inspeksi layer melalui konektor tidak tersedia
karena akses file. Implementasi mengikuti komponen/token Haluva, bukan salinan
layer Figma.

Pokok video (parafrasa):

- 0:22–2:22: bentuk informasi mengikuti datanya. Kategori/status dapat memakai
  chip, angka sejajar untuk dibandingkan, dan urutan waktu dapat lebih jelas
  sebagai timeline. Warna/ikon membawa makna data.
- 2:25–4:18: hierarki serta pengungkapan bertahap mengurangi kontrol yang
  bersaing; popover kontekstual dan onboarding bertahap menjaga fokus.
- 5:00–6:43: menu, tooltip, detail dan state sekunder juga harus dirancang.

Aturan keyboard/touch, semantik HTML, pagination, scope seleksi, warna merek,
dan kontrak backend di bawah adalah adaptasi Haluva. Jangan mengatribusikannya
sebagai ketentuan literal video. Aksi penting tidak boleh hanya muncul saat hover.

## Komposisi

`x-tk.v2.data-grid` memadukan bagian yang tersedia tanpa mengambil alih query.
Komponen anak tetap dapat digunakan sendiri. Kontrol opsional tidak dibuat bila
fiturnya tidak dimiliki halaman.

```blade
<x-tk.v2.data-grid label="Daftar kontak">
    <x-slot:tabs>
        <x-tk.v2.tab aria-label="Tampilan kontak">
            <x-tk.v2.tab-item :aktif="$tab === 'all'" wire:click="$set('tab', 'all')">Semua</x-tk.v2.tab-item>
        </x-tk.v2.tab>
    </x-slot:tabs>
    <x-slot:ordering>
        <x-tk.v2.data-grid-ordering :fields="['name' => 'Nama', 'created_at' => 'Dibuat']"
            :current="$sortField" :direction="$sortDirection" />
    </x-slot:ordering>
    <x-slot:search>
        <x-tk.v2.data-grid-search label="Cari kontak" name="search"
            wire:model.live.debounce.400ms="search" placeholder="Nama atau email" />
    </x-slot:search>
    <x-slot:filters><!-- Kontrol filter nyata milik halaman --></x-slot:filters>
    <x-slot:actions><!-- Aksi sesuai izin --></x-slot:actions>
    <x-slot:activeFilters><!-- Filter yang benar-benar diterapkan --></x-slot:activeFilters>
    <x-slot:selection><!-- Jumlah dan cakupan seleksi --></x-slot:selection>
    <x-tk.v2.table aria-label="Kontak dan aktivitas" :paginasi="$contacts" :page-size="$perPage" page-size-model="perPage">
        <x-slot:kepala><th scope="col">Kontak</th></x-slot:kepala>
        <tr><td><x-tk.v2.data-grid-identity primary="Nadia" subtitle="nadia@example.test" /></td></tr>
    </x-tk.v2.table>

</x-tk.v2.data-grid>
```

Slot: `tabs`, `ordering`, `search`, `filters`, `actions`, `activeFilters`, `selection`,
`summary`, `footer`; slot kosong tidak menghasilkan bingkai/gap. `label` wajib
berisi nama konteks, `busy` boolean (default false). Isi slot utama adalah tabel.

- `data-grid-toolbar`: layout kontrol yang dapat membungkus ke baris berikutnya.
- `data-grid-search`: label aksesibel + input pencarian v2; atribut input,
  `wire:model`, `name`, `id`, placeholder diteruskan. Berikan nama/id unik bila
  ada beberapa pencarian pada dokumen yang sama.
- `data-grid-filters`: layout; tidak mengimplementasikan query/disclosure sendiri.
- `data-grid-table`: satu primitive native table, `kepala`, body default atau
  `bodies` untuk beberapa tbody keyed, `label`, `tableAttributes`, `paginasi`.
- `table` mempertahankan atribut pada wrapper dan prop `paginasi`; `data-table`
  mempertahankan atribut pada native table untuk kompatibilitas Dashboard.
  Keduanya mendelegasikan ke primitive yang sama. Footer tetap dalam bingkai tabel, di luar area scroll. `pageSize`/`pageSizeModel` opsional mengaktifkan pilihan jumlah baris; `paginationDisabled` untuk contoh katalog tanpa aksi. `data-grid-pagination` menyediakan range, nomor nyata dan kontrol sebelumnya/berikutnya.
- `data-grid-identity`: `primary`, opsional `subtitle`/`href`; `wire:navigate`
  dapat diteruskan ke tautan. Nilai prop di-escape.
- `data-grid-category`: marker kategori, `tone` salah satu neutral/info/success/
  warning/danger. Pilih tone berdasarkan makna nyata; default netral.
- `data-grid-number`: angka tabular; beri kelas `tk-v2-data-grid-cell--number`
  pada th/td untuk menyelaraskan seluruh kolom dan tombol sortir.
- `data-grid-state`: `kind` empty/no-results/loading/error, `title` wajib,
  `description` opsional; slot untuk aksi pemulihan yang memang tersedia.

Contoh hidup seluruh primitive dan keadaan ada di `/app/design-system`.
Inventaris penerapan dan pengecualian ada di [DATA-GRID-INVENTORY.md](DATA-GRID-INVENTORY.md).

## Guard representasi data

| Jenis data | Pola | Hindari |
| --- | --- | --- |
| Identitas utama | Nama semibold, tautan native bila bisa dibuka; ID/email sekunder | Baris onclick tanpa jalur keyboard |
| Kategori | Marker/chip netral yang konsisten | Semua role diberi warna bahaya, warna acak per baris |
| Status | Teks singkat + badge soft semantik, ikon opsional | Makna hanya dari warna |
| Angka perbandingan | Rata kanan, tabular, satuan/format seragam | Semua angka menjadi badge perhatian |
| Perlu perhatian | Counter gold dengan teks charcoal | Counter untuk setiap statistik biasa |
| Metadata panjang | Bungkus/clamp terencana, jalur melihat nilai lengkap | Memotong identitas penting atau mengandalkan title pada touch |
| Waktu | Format konsisten, timestamp lengkap jika relatif | Granularitas berbeda tanpa alasan |

Nilai nol tetap nol; nilai tidak diketahui bukan nol. Status arsip/inaktif tetap
terbaca dan aksinya tetap dapat diakses bila diizinkan. Jangan menambah komentar,
read receipt, koneksi live, grafik atau aksi ekspor fiktif demi meniru referensi.

## Guard interaksi dan state

- HTML tetap `table`, bukan `role="grid"` tanpa implementasi keyboard spreadsheet.
  Header sortir mengekspos `aria-sort`; checkbox mempunyai nama spesifik dan
  menjelaskan apakah memilih halaman ini atau seluruh hasil.
- Search/filter/sort/URL/debounce/pagination tetap milik Livewire. Perubahan
  kriteria memakai handler reset halaman/seleksi existing; jangan menambah store
  query kedua. Cursor paginator tidak dipaksa memiliki nomor/total halaman.
- Bedakan kosong awal dan tidak ada hasil filter. Pertahankan kriteria dan
  sediakan reset yang nyata. Loading menjaga konteks; error memberi jalur
  pemulihan sesuai kemampuan backend. Jangan membuat seluruh tabel polling
  menjadi live region yang terus dibacakan.
- Seleksi massal menjelaskan jumlah dan cakupan lintas halaman. Dialog konfirmasi
  dan otorisasi backend tetap berlaku; menyembunyikan tombol bukan otorisasi.
- Kontrol biasa terlihat; aksi jarang boleh di menu berlabel. Click/tap/keyboard
  dan focus tetap bekerja. Tooltip membantu, bukan satu-satunya nama aksesibel.
- Pada layar sempit, toolbar/filter membungkus dan tabel lebar menggulir di region
  berlabel yang dapat difokuskan. Halaman tidak ikut overflow; pagination tetap
  di luar scroll tabel. Menu/dialog tidak boleh terpotong wrapper; gunakan pola
  portal/top-layer yang sudah diaudit bila menu harus melampaui batas region.

## Aturan UX lintas halaman

1. Tetapkan informasi yang pertama perlu dibaca; bedakan identitas, nilai normal,
   dan metadata dengan weight/ukuran/kontras. Gunakan whitespace dan alignment
   sebelum menambah card atau warna.
2. Pilih bentuk berdasarkan tugas: tabel untuk perbandingan, timeline untuk
   urutan, metric untuk agregat dengan periode/scope jelas, drawer untuk inspeksi
   yang perlu menjaga konteks daftar. Tidak semua fitur memerlukan halaman baru.
3. Pengungkapan bertahap tidak boleh menyembunyikan aksi penting dari pengguna
   keyboard/touch. Drawer/dialog mengembalikan focus, mendukung Escape dan scroll
   containment. Gunakan halaman penuh bila perlu URL yang dapat dibagikan.
4. Onboarding menunjukkan langkah berikut yang berguna dan dapat dilanjutkan;
   hindari checklist besar yang memblokir tugas. Perubahan alur bisnis tetap
   memerlukan kebutuhan produk yang jelas.
5. Rancang juga disabled, pending, success, error, kosong, terpilih dan izin
   terbatas. Validasi form dekat field; toast untuk konfirmasi singkat. Jangan
   menyamakan ilustrasi dengan status operasional nyata.
6. Motion menjelaskan hubungan aksi/hasil dan mendukung reduced-motion; ilustrasi
   berulang berhenti saat tersembunyi/offscreen/tab tidak aktif.

## Validasi dan portabilitas

Periksa data panjang/kosong/nol, keyboard, filter, sortir, seleksi, paginator,
loading/error, serta 320/375/430/768/1280 px. Jalankan pemeriksaan README dan
laporkan apa yang benar-benar diuji. Contoh katalog bukan bukti setiap alur
server telah diuji manual.

Skill lokal `haluva-design-system` menyimpan fondasi visual dan aturan ini dalam
referensi mandiri beserta asset token portabel. Skill tidak menjadi dependency
runtime/CI repo, tidak membuka repo ini saat dipakai repo lain, dan tidak
menggantikan sumber token aplikasi. Perubahan panduan repo tetap direview
bersama implementasi. Instalasi lokal Codex tidak otomatis menyinkron ke ChatGPT web.


### Hasil validasi lokal 25 Oktober 2026

- Suite PostgreSQL terisolasi: 2.111 lulus, 4 dilewati, 8.814 assertions.
  Setelah perbaikan seleksi, 101 tes terarah lulus (514 assertions), termasuk
  regresi ID pilihan saat halaman berubah.
- Frontend: 63 lulus; Pint, build aplikasi/widget, kompilasi Blade dan diff
  whitespace lulus. Review terpisah memeriksa migrasi halaman dan foundation.
- Browser: Contacts diuji pada 320/375/430/768 px, katalog 375/768/1280 px,
  Tickets pada tablet. Pencarian tanpa hasil/reset, pilihan manual vs seluruh
  hasil, nomor halaman/jumlah baris dan pembatalan seleksi diverifikasi.
  Wide table menggulir di region sendiri; toolbar/footer/panel seleksi tidak
  overflow. State katalog dirender dari view yang sama dalam fixture loopback
  terisolasi; ini bukan bypass otorisasi route katalog produksi.
- PHPStan masih melaporkan 22 masalah pada 12 berkas existing; Deptrac
  melaporkan 16 pelanggaran pada 5 berkas existing. Semua berkas diagnostik
  diperiksa identik dengan baseline `b02e9d7c`; tidak diubah dalam pekerjaan ini.
  Kedua gate tetap belum hijau, bukan disembunyikan dengan baseline/ignore baru.
- Skill lokal diuji dengan demo HTML terpisah tanpa membaca repo: 8 assertion
  data dan sintaks JS lulus. YAML dan tautan referensi lokal tervalidasi.
  Validator Python bawaan belum berjalan karena modul PyYAML tidak tersedia;
  parsing YAML diperiksa dengan Symfony YAML yang sudah tersedia.

Tidak semua interaksi dari 53 pemakaian baseline diuji manual. Dokumen/PDF dan
matriks izin tetap mengikuti renderer/semantik masing-masing. Perubahan ini
belum di-merge atau di-deploy.


### Revisi layout sesuai referensi pengguna

Tab berada di sisi kiri satu baris header desktop; sisi kanan memuat tombol
ikon ordering, filter, search lalu aksi. Jika dataset tidak memiliki tab,
label dataset tampil sebagai teks biasa, bukan tab fiktif. Filter/search
tertutup secara default dan dibuka dalam panel kontekstual yang tetap
mempertahankan kontrol/Livewire binding. Tabel tampil tepat di bawah header,
dengan divider kolom lembut dan padding ringkas.

`ordering` memuat `data-grid-ordering` dengan map `fields`, `current`,
`direction` (asc/desc), opsional boolean `disabled` untuk contoh katalog.
Semua pilihan memanggil handler `sortBy` existing; header sortir tetap bisa
digunakan. `data-grid-control` adalah primitive disclosure yang dipakai
untuk kelompok ordering/filter/search dan memiliki label, icon dan panel.

Slot `selection` tampil sebagai panel floating kanan bawah saat terisi,
bukan strip inline. Jumlah, cakupan pilihan dan Batal tetap terlihat.
Mobile memakai inset aman dan wrapping; ruang bawah daftar disediakan agar
baris terakhir/footer dapat digulir melewati panel. Panel berada di bawah
modal dalam stacking order. Menu aksi massal tiket memakai disclosure yang sama, dengan tombol berlabel
(`compact=false`), panel berposisi fixed dan dibatasi viewport, sehingga dapat
membuka di atas tombol saat ruang bawah tidak mencukupi.


Validasi revisi toolbar/floating: 105 tes terarah lulus (531 assertions),
63 tes frontend lulus; build, Pint, kompilasi Blade dan PHPStan berkas tes
terkait lulus. Browser memverifikasi pencarian tersimpan, pengurutan Nama
menaik, filter Opt-in menghasilkan 11 kontak, Escape/Shift+Tab, menu bulk
320px (batas horizontal 16–304px), serta dialog konfirmasi yang tetap
meminta persetujuan dan mengembalikan fokus ke tombol Aksi massal. Tidak ada
aksi massal yang dijalankan dalam uji visual. Batas gate existing tetap
sebagaimana dicatat di atas.


## Refinement: table footer and selection hierarchy

Column headers use the soft neutral surface so the header differs from white body rows. Keep numeric headers right aligned. Pagination belongs inside the table border as a footer, outside its horizontal scroll region. Use real numbered pages only when the backend knows the total. Keep previous/next, current-page semantics and an honest range/total. Page-size controls are opt-in and must bind to a guarded server-owned size (default 10/25/50/100; preserve host-supported options such as Bot 10/20/50/100 through pageSizeOptions); changing size resets the page and reconciles selection. Contacts explicitly uses numbered pagination following the product decision; cursor-backed datasets must retain truthful cursor navigation unless separately migrated.

Floating bulk actions have two rows: first a semibold count in normal text plus quiet scope (for example **1 kontak dipilih** · pilihan manual), then the action buttons. Do not use an informational blue alert for the count or align count and actions on the same row. Preserve clear scope for all-matching selections and cancellation. Test footer/last-row visibility while the floating panel is open.


## Shared pagination coverage guard

All operational web tables use the same native table primitive, including its soft-gray header and in-border paginator footer. A page must pass its paginator and optional page-size binding to the shared component; it must not place a separate footer, range, page-size select or paginator links below the table. Render footer controls even for a single page so layout remains consistent. Preserve backend-supported sizes using explicit pageSizeOptions (unique positive integers, current size included); the backend independently validates the selected size and resets its page. Component validation is not backend authorization.

Card feeds and notes are not converted into arbitrary tables: they reuse the standalone pagination component below their own content. Permission matrices, printable invoices/PDFs and document comparison tables retain their specialized semantics. A repository architecture guard should enforce shared table/paginator usage while listing these intentional exceptions. Cover real page changes, host-specific options, invalid size rejection and scope reset in tests; update the live catalog and inventory with each API change.


## Tabs and breadcrumb hierarchy

Use shared segmented tabs for content views: a soft neutral track, white active segment, strong active text and restrained shadow, compact corner radius. Keep tab widths content-sized and allow horizontal scrolling inside the tablist on narrow screens, without page overflow. Avoid per-page underline variants. Content switches remain buttons with selected state and keyboard arrow/Home/End navigation; only the active tab participates in normal Tab order. Links to another page remain links, expose aria-current when active, and never pretend to be content tabs.

Breadcrumbs distinguish navigable ancestors from the current location. Ancestors are semibold primary-text links with hover/focus affordances; the current item is muted text marked aria-current=page (not a disabled link/button). Example: Broadcast › Baru. Separators are decorative, long labels may wrap, and existing page titles remain descriptive. Use existing route permissions and never query records solely to fabricate a breadcrumb label.

## Aksi baris dan lebar panel

Aksi pada record memakai `x-tk.v2.row-action` di dalam `row-actions`, dengan
ikon wajib dan label terlihat. `icon` mengikuti ikon existing; `tone` adalah
neutral/info/success/warning/danger. Ubah memakai info (biru), Hapus/cabut izin
memakai danger, aktivasi/persetujuan memakai success, jeda/pembatalan memakai
warning; baca/detail/unduh netral. Makna tetap ditulis pada label, bukan hanya
warna. Aksi submit mempertahankan form/CSRF, konfirmasi, izin, `wire:target`,
loading dan disabled. Navigasi memakai `href` yang menghasilkan anchor native.

Kolom aksi khusus diberi `tk-v2-data-grid-cell--actions` pada header dan cell;
grup menyediakan gap, ikon 16px yang tidak menyusut, serta inset dari garis
kanan. Jangan gunakan `width:1%` inline tanpa geometri aksi bersama. Kolom
bernama Aksi yang berisi data log bukan otomatis kolom tombol. Metadata panjang
boleh memakai `tk-v2-data-grid-cell--description` agar membungkus dan tidak
mendorong kontrol ke tepi tabel.

Aksi jarang dapat memakai `row-action-menu`: disclosure native berlabel,
Escape mengembalikan fokus, panah atas/bawah bergerak antaraksi, tombol/link
mempertahankan urutan Tab. Panel diposisikan dalam viewport, dapat membuka ke
atas pada baris terakhir, dan menggulir bila tinggi terbatas. Menu lain yang
terbuka dan dialog menutup disclosure lama. Jangan membuat salinan posisi
menu per layar. Contoh hidup ada di `/app/design-system` bagian Aksi baris.

Panel pengaturan Otomasi mengisi lebar konten; batas ukuran field (misalnya
zona waktu) dan panel editor samping tetap mengikuti kebutuhan tugas.
Dokumen, matriks izin, identity links dan aksi pemulihan empty-state tidak
dikonversi menjadi aksi record fiktif.

Aksi responsif memakai satu DOM: di atas 1024px ikon + label; 601–1024px
ikon saja dengan accessible name dan tooltip; sampai 600px satu disclosure
ellipsis berisi aksi berlabel lengkap. `row-actions` mengaturnya otomatis;
grup yang sudah memuat `row-action-menu` memakai `:responsive="false"`
untuk mencegah menu bersarang. Form, CSRF dan Livewire tidak diduplikasi.
