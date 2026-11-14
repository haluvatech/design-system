<x-tk.v2.panel judul="Data Grid — komposisi dan hierarki">
    <x-tk.v2.data-grid label="Kontak contoh">
        <x-slot:tabs><x-tk.v2.tab aria-label="Tampilan kontak contoh"><x-tk.v2.tab-item :aktif="true">Semua kontak</x-tk.v2.tab-item><x-tk.v2.tab-item>Aktif</x-tk.v2.tab-item></x-tk.v2.tab></x-slot:tabs>
        <x-slot:search><x-tk.v2.data-grid-search id="grid-demo-search" name="gridDemoSearch" label="Cari kontak contoh" placeholder="Cari nama atau email..." /></x-slot:search>
        <x-slot:ordering><x-tk.v2.data-grid-ordering :fields="['name' => 'Nama', 'created_at' => 'Dibuat']" current="name" direction="asc" :disabled="true" /></x-slot:ordering>
        <x-slot:filters><x-tk.v2.form-select label="Layanan" name="gridDemoQueue"><option>Semua layanan</option><option>Dukungan</option></x-tk.v2.form-select></x-slot:filters>
        <x-slot:actions><x-tk.v2.button disabled>Tambah kontak (contoh)</x-tk.v2.button></x-slot:actions>
        <x-slot:selection>
            <div class="tk-v2-data-grid-selection">
                <div class="tk-v2-data-grid-selection__summary"><strong>2 kontak dipilih</strong><span class="tk-v2-data-grid-selection__scope"> · pilihan manual</span></div>
                <div class="tk-v2-data-grid-selection__actions"><x-tk.v2.button variant="secondary" disabled>Tambah label (contoh)</x-tk.v2.button><x-tk.v2.button variant="destructive" disabled>Blokir (contoh)</x-tk.v2.button><x-tk.v2.button variant="ghost" disabled>Batal</x-tk.v2.button></div>
            </div>
        </x-slot:selection>
        <x-tk.v2.table aria-label="Kontak contoh dan jumlah tiket" :paginasi="new \Illuminate\Pagination\LengthAwarePaginator(range(1, 6), 24, 6, 1)" :pagination-disabled="true">
            <x-slot:kepala><th scope="col">Kontak</th><th scope="col">Layanan</th><th scope="col">Status</th><th scope="col" class="tk-v2-data-grid-cell--number"><x-tk.v2.data-grid-number>Tiket</x-tk.v2.data-grid-number></th></x-slot:kepala>
            <tr><td><x-tk.v2.data-grid-identity primary="Nadia Putri" subtitle="nadia@example.test" /></td><td><x-tk.v2.data-grid-category tone="info">Dukungan</x-tk.v2.data-grid-category></td><td><x-tk.v2.status variant="success">Aktif</x-tk.v2.status></td><td><x-tk.v2.data-grid-number>132</x-tk.v2.data-grid-number></td></tr>
            <tr><td><x-tk.v2.data-grid-identity primary="Bagas Saputra" subtitle="bagas@example.test" /></td><td><x-tk.v2.data-grid-category>Layanan umum</x-tk.v2.data-grid-category></td><td><x-tk.v2.status variant="neutral">Tidak aktif</x-tk.v2.status></td><td><x-tk.v2.data-grid-number>9</x-tk.v2.data-grid-number></td></tr>
            @foreach ([['Sinta Wijaya', 'sinta@example.test', 'Dukungan', 'Aktif', 18], ['Raka Pratama', 'raka@example.test', 'Layanan umum', 'Aktif', 0], ['Fitri Anggraini', 'fitri@example.test', 'Dukungan', 'Aktif', 1045], ['Indra Saputra', 'indra@example.test', 'Layanan umum', 'Tidak aktif', 12]] as [$exampleName, $exampleEmail, $exampleQueue, $exampleStatus, $exampleCount])
                <tr><td><x-tk.v2.data-grid-identity :primary="$exampleName" :subtitle="$exampleEmail" /></td><td><x-tk.v2.data-grid-category :tone="$exampleQueue === 'Dukungan' ? 'info' : 'neutral'">{{ $exampleQueue }}</x-tk.v2.data-grid-category></td><td><x-tk.v2.status :variant="$exampleStatus === 'Aktif' ? 'success' : 'neutral'">{{ $exampleStatus }}</x-tk.v2.status></td><td><x-tk.v2.data-grid-number>{{ number_format($exampleCount, 0, ',', '.') }}</x-tk.v2.data-grid-number></td></tr>
            @endforeach
        </x-tk.v2.table>

    </x-tk.v2.data-grid>
    <x-tk.v2.data-grid-pagination :paginator="new \Illuminate\Pagination\LengthAwarePaginator(range(1, 25), 100, 25, 1)" :page-size="25" page-size-model="gridDemoPageSize" :disabled="true" />
</x-tk.v2.panel>
<x-tk.v2.panel judul="Data Grid — keadaan dan kontrol opsional">
    @foreach ([['empty','Belum ada layanan','Tambahkan layanan untuk mulai mengelompokkan percakapan.'],['no-results','Kontak tidak ditemukan','Ubah pencarian atau hapus filter untuk melihat hasil lainnya.'],['loading','Memuat kontak','Daftar sedang diperbarui.'],['error','Kontak belum dapat dimuat','Coba lagi setelah koneksi kembali tersedia.']] as [$gridKind,$gridTitle,$gridDescription])
        <x-tk.v2.data-grid :label="$gridTitle" :busy="$gridKind === 'loading'">
            @if ($gridKind === 'no-results')
                <x-slot:activeFilters><x-tk.v2.data-grid-category tone="info">Layanan: Dukungan</x-tk.v2.data-grid-category></x-slot:activeFilters>
                <x-slot:summary><span class="tk-v2-data-grid__sr-only">Ringkasan tabel:</span>Contoh filter aktif tanpa hasil.</x-slot:summary>
            @endif
            <x-tk.v2.table :aria-label="$gridTitle"><tr><td><x-tk.v2.data-grid-state :kind="$gridKind" :title="$gridTitle" :description="$gridDescription" /></td></tr></x-tk.v2.table>
        </x-tk.v2.data-grid>
    @endforeach
    <x-tk.v2.data-grid-toolbar><x-tk.v2.data-grid-filters><x-tk.v2.data-grid-category tone="success">Operasional</x-tk.v2.data-grid-category><x-tk.v2.data-grid-category tone="warning">Peninjauan</x-tk.v2.data-grid-category><x-tk.v2.data-grid-category tone="danger">Prioritas kritis</x-tk.v2.data-grid-category></x-tk.v2.data-grid-filters></x-tk.v2.data-grid-toolbar>
</x-tk.v2.panel>

<x-tk.v2.panel judul="Pagination — opsi khusus domain (contoh Bot)">
    <x-tk.v2.data-grid-pagination :paginator="new \Illuminate\Pagination\LengthAwarePaginator(range(1, 20), 21, 20, 1)" :page-size="20" page-size-model="demoBotPageSize" :page-size-options="[10,20,50,100]" :disabled="true" />
</x-tk.v2.panel>

<x-tk.v2.panel judul="Aksi baris — ikon, makna, dan menu" id="grid-row-action-example">
    <p>Contoh komponen: aksi perubahan data dinonaktifkan; tautan membuka kembali contoh ini.</p>
    <x-tk.v2.table aria-label="Contoh aksi baris">
        <x-slot:kepala><th>Nama</th><th class="tk-v2-data-grid-cell--description">Keterangan</th><th class="tk-v2-data-grid-cell--actions">Aksi</th></x-slot:kepala>
        <tr><td>Layanan contoh</td><td class="tk-v2-data-grid-cell--description">Identitas dan keterangan tetap bisa dibaca ketika teks panjang membungkus ke baris berikutnya.</td><td class="tk-v2-data-grid-cell--actions"><x-tk.v2.row-actions><x-tk.v2.row-action icon="pencil-square" tone="info" disabled>Ubah</x-tk.v2.row-action><x-tk.v2.row-action icon="trash" tone="danger" disabled>Hapus</x-tk.v2.row-action></x-tk.v2.row-actions></td></tr>
        <tr><td>Bot contoh</td><td class="tk-v2-data-grid-cell--description">Menu dapat dibuka dengan klik atau keyboard dan menyesuaikan ruang di layar.</td><td class="tk-v2-data-grid-cell--actions"><x-tk.v2.row-actions :responsive="false"><x-tk.v2.row-action-menu label="Aksi untuk bot contoh"><x-tk.v2.row-action icon="eye" href="#grid-row-action-example">Lihat contoh</x-tk.v2.row-action><x-tk.v2.row-action icon="pencil-square" tone="info" disabled>Ubah</x-tk.v2.row-action><x-tk.v2.row-action icon="check" tone="success" disabled>Aktifkan</x-tk.v2.row-action><x-tk.v2.row-action icon="pause" tone="warning" disabled>Jeda</x-tk.v2.row-action><x-tk.v2.row-action icon="trash" tone="danger" disabled>Hapus</x-tk.v2.row-action></x-tk.v2.row-action-menu></x-tk.v2.row-actions></td></tr>
    </x-tk.v2.table>
    <x-tk.v2.card class="tk-v2-admin-otm"><x-slot:kepala><h3>Panel pengaturan selebar konten</h3></x-slot:kepala><p>Geometri bersama untuk panel Balasan otomatis, Jam kerja, dan Pelanggan idle.</p></x-tk.v2.card>
</x-tk.v2.panel>
