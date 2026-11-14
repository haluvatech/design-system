<div class="tk-v2 tk-v2-dashboard">
    <section class="tk-v2-dashboard__intro"><div><p class="tk-v2-dashboard__eyebrow">Contoh konteks halaman</p><h1>Ringkasan layanan</h1><p>Shell menggunakan rail ringkas dengan menu berlabel yang terbuka sebagai overlay, panel kontekstual, dan frame inset.</p></div></section>
    <x-tk.v2.panel judul="Menu utama overlay">
        <p>Arahkan pointer ke rail kiri untuk membuka menu ikon dan teks selebar 240 px tanpa menggeser konten. Tombol Menu utama dan fokus keyboard juga membuka menu. Escape menutupnya dan mengembalikan fokus. Sidebar Inbox/Pengaturan tetap dikendalikan terpisah.</p>
        <p>Uji pada rail hidup halaman ini atau iframe di bawah: berpindah dari ikon ke label, keluar menu, Tab, Escape, dan pindah halaman. Rail ringkas 56 px menampilkan ikon saja. Ikon di area scroll sejajar dengan Dashboard dan Bantuan; rail ringkas tidak menyisihkan lebar scrollbar. Menu panjang tetap dapat digulir dengan roda mouse, touchpad dan fokus keyboard. Scrollbar tipis tampil kembali pada menu expanded. Tujuan aktif memakai latar slate lembut dengan teks dan ikon gelap, konsisten dengan sidebar Inbox, Pengaturan, dan drawer mobile. Label muncul saat menu dibuka. Avatar tetap pada posisi yang sama; menu terbuka menampilkan nama akun dan chevron profil. Kontrol preferensi hover sementara tidak ditampilkan; perilaku hover tetap mengikuti preferensi browser yang tersimpan. Panel expand memenuhi tinggi viewport dengan logo workspace. Tablet/mobile di bawah 1280 px menampilkan drawer berlabel, kategori Inbox serta submenu Pengaturan. Fokus sisa klik profil tidak menahan overlay saat pointer keluar.</p>
    </x-tk.v2.panel>
    <div class="tk-v2-dashboard__stats">
        <x-tk.product.metric label="Percakapan masuk" value="182" />
        <x-tk.product.metric label="Respons pertama" value="6 mnt" />
        <x-tk.product.metric label="Kepatuhan SLA" value="87,4%" variant="danger">23 tiket lewat tenggat</x-tk.product.metric>
        <x-tk.product.metric label="CSAT" value="—">Belum ada survei terjawab</x-tk.product.metric>
        <x-tk.product.metric label="Ditangani bot" value="—">Belum ada sumber data</x-tk.product.metric>
    </div>
    <x-tk.v2.panel judul="Kontrol dan status">
        <x-tk.v2.button variant="secondary" x-on:click="$dispatch('tk-v2-toast', { pesan: 'Perubahan disimpan', description: 'Data contoh pada katalog v2.', jenis: 'success' })">Contoh toast bertumpuk</x-tk.v2.button>
        <p class="tk-v2-dashboard__hint">Buka ikon detail pada iframe Inbox untuk melihat split panel. Tab Detail/Riwayat/Catatan berada di header aplikasi.</p>
        <x-tk.v2.information>Simpan kombinasi filter yang sering dipakai, mis. “WA belum dibalas”.</x-tk.v2.information>
        <x-tk.v2.search-trigger label="Contoh pencarian" disabled />
        <p class="tk-v2-dashboard__hint"><x-tk.icon name="panel-left-close" size="16" /> Tutup sidebar · <x-tk.icon name="panel-left-open" size="16" /> Buka sidebar. Rail tetap tersedia saat sidebar ditutup.</p>
        <div class="tk-v2-dashboard__filters"><x-tk.v2.input label="Dari" name="catalog-dashboard-date" type="date" value="2026-10-20" /><x-tk.v2.select label="Antrean" name="catalog-dashboard-queue"><option>Semua</option></x-tk.v2.select><x-tk.v2.select label="Kanal" name="catalog-dashboard-channel"><option>Semua</option></x-tk.v2.select><x-tk.v2.button size="lg" loading>Mengambil data</x-tk.v2.button></div>
        <x-tk.v2.status variant="success">Sesuai target</x-tk.v2.status><x-tk.v2.status variant="warning">Perlu perhatian</x-tk.v2.status><x-tk.v2.status variant="danger">Lewat tenggat</x-tk.v2.status>
    </x-tk.v2.panel>
    <div class="tk-v2-dashboard__charts">
        <x-tk.v2.panel judul="Volume"><x-tk.product.volume :values="[2,4,8,12,9,4]" :peak="3" label="Contoh volume" /><p class="tk-v2-dashboard__hint">Data contoh deterministik</p></x-tk.v2.panel>
        <x-tk.v2.panel judul="Keadaan kosong"><div class="tk-v2-dashboard__empty"><x-tk.icon name="chart-bar" size="24" /><p>Belum ada data pada rentang ini</p></div></x-tk.v2.panel>
    </div>
    <x-tk.v2.panel judul="Tabel beban"><x-tk.v2.data-table aria-label="Contoh beban"><x-slot:kepala><th>Tim</th><th>Menunggu</th></x-slot:kepala><tr><td>Layanan umum</td><td>12</td></tr></x-tk.v2.data-table><x-slot:kaki>Catatan kontekstual tabel.</x-slot:kaki></x-tk.v2.panel>
    <p class="tk-v2-dashboard__hint">Header, rail, submenu, avatar profil di dasar navigation rail, ikon panel-left-close/open (khusus halaman bersidebar), tombol Kembali/Maju, logo bertumpuk, serta submenu Pengaturan di dalam frame, notifikasi, pencarian dan toast dipakai langsung oleh shell katalog ini. Gunakan tombol panel atau Ctrl+B untuk menguji expand/collapse. Seluruh halaman aplikasi dan platform memakai komponen v2.</p>
    <x-tk.v2.notification-center :unread-count="2" title-id="catalog-notification-center-title">
        <x-slot:controls><div class="tk-v2-notifications__views"><x-tk.v2.button variant="ghost" size="lg" aria-pressed="true">Semua</x-tk.v2.button><x-tk.v2.button variant="ghost" size="lg" aria-pressed="false">Belum dibaca</x-tk.v2.button></div></x-slot:controls>
        <x-tk.v2.notification-item title="Percakapan ditugaskan kepada Anda" body="Tim layanan menyerahkan percakapan pelanggan untuk ditindaklanjuti." time="2 menit" icon="chat-bubble-left-right" :href="route('app.inbox')" />
        <x-tk.v2.notification-item title="Tiket mendekati tenggat" body="Periksa antrean dan lanjutkan penanganan tiket." time="18 menit" icon="exclamation-triangle"><x-tk.v2.button variant="ghost" size="md" disabled>Tandai dibaca</x-tk.v2.button></x-tk.v2.notification-item>
        <x-tk.v2.notification-item title="Percakapan selesai" body="Permintaan pelanggan sudah ditangani oleh tim layanan." time="1 jam" icon="check-circle" :read="true" :href="route('app.inbox')" />
        <x-slot:footer><span>1 sudah dibaca · Data contoh</span><x-tk.v2.button variant="ghost" size="md" disabled>Hapus yang dibaca</x-tk.v2.button></x-slot:footer>
    </x-tk.v2.notification-center>
    <x-tk.v2.panel judul="Percakapan Inbox v2">
        <div class="tk-v2-inbox-thread">
            <x-tk.v2.chat-message sender="Pelanggan contoh" time="09.40">Bagaimana status permohonan saya?</x-tk.v2.chat-message>
            <x-tk.v2.chat-message :outgoing="true" sender="Tim layanan" time="09.41" status="read">Dokumen sudah diterima dan sedang kami tinjau.</x-tk.v2.chat-message>
            <x-tk.v2.chat-message :outgoing="true" :failed="true" sender="Tim layanan" time="09.42" status="failed">Contoh pesan gagal.<x-slot:failure><p class="tk-v2-inbox-notice tk-v2-inbox-notice--danger">Pengiriman gagal. Draf tetap tersedia.</p></x-slot:failure></x-tk.v2.chat-message>
        </div>
        <x-tk.v2.button variant="secondary" x-on:click="$dispatch('tk-modal-open', { name: 'catalog-inbox-modal' })">Contoh dialog Inbox</x-tk.v2.button>
        <x-tk.v2.modal name="catalog-inbox-modal" judul="Contoh dialog"><p>Konten dialog v2 dengan Escape dan tombol tutup.</p></x-tk.v2.modal>
        <iframe src="{{ route('app.inbox') }}" title="Contoh hidup sidebar, panduan, filter dan percakapan Inbox v2" width="100%" height="700" loading="lazy"></iframe>
    </x-tk.v2.panel>
    <iframe src="{{ route('app.dashboard') }}" title="Contoh hidup shell dan Dashboard v2" width="100%" height="700" loading="lazy"></iframe>
</div>

<x-tk.v2.panel judul="Counter gold dan identitas kanal">
    <div class="tk-v2-stack">
        <nav class="tk-v2-inbox-inbox-nav" aria-label="Contoh counter Inbox">
            <button type="button" class="tk-v2-inbox-inbox-nav__item" aria-current="page">Semua chat <span class="tk-v2-inbox-inbox-nav__jumlah">132</span></button>
            <button type="button" class="tk-v2-inbox-inbox-nav__item">Belum ditugaskan <span class="tk-v2-inbox-inbox-nav__jumlah">97</span></button>
        </nav>
        @foreach ([['WA','WhatsApp','#25D366'],['IG','Instagram','#E1306C'],['FB','Messenger','#0866FF'],['TG','Telegram','#26A5E4'],['@','Email','#654718'],['LC','Live chat','#B18A45'],['TT','TikTok','#111111'],['TH','Threads','#101010'],['X','X','#000000']] as [$mark,$label,$color])
            <div class="tk-v2-inbox-convo">
                <x-tk.product.conversation name="Nadia Putri" preview="Informasi permohonan layanan" time="2 mnt" :channel="['mark'=>$mark,'label'=>$label,'color'=>$color]" :unread="6">
                    <x-slot:status>{{ $label }}</x-slot:status>
                </x-tk.product.conversation>
            </div>
        @endforeach
    </div>
</x-tk.v2.panel>
<x-tk.v2.panel judul="Dokumen web v2">
    <div class="tk-v2 tk-v2-invoice">
        <div class="kepala"><div><h1>Faktur contoh</h1><p class="muted">Data contoh · tidak untuk pembayaran</p></div><span class="status lunas">Lunas</span></div>
        <table><thead><tr><th>Keterangan</th><th>Jumlah</th></tr></thead><tbody><tr><td>Paket layanan</td><td class="angka">Rp499.000</td></tr><tr class="total"><td>Total</td><td>Rp499.000</td></tr></tbody></table>
    </div>
    <div class="tk-v2-status-document"><p>Status permintaan penghapusan data <span class="kode">DEMO-123</span></p><x-tk.v2.status variant="success">Selesai diproses</x-tk.v2.status></div>
</x-tk.v2.panel>

@include('design-system.data-grid')

<x-tk.v2.panel judul="Tab segmented — pilihan tampilan">
    <x-tk.v2.tab aria-label="Contoh jenis pengiriman">
        <x-tk.v2.tab-item :aktif="true">Sekali kirim</x-tk.v2.tab-item>
        <x-tk.v2.tab-item>Berulang</x-tk.v2.tab-item>
    </x-tk.v2.tab>
    <x-tk.v2.tab aria-label="Contoh bagian Pantauan">
        <x-tk.v2.tab-item :aktif="true">Hasil</x-tk.v2.tab-item>
        <x-tk.v2.tab-item>Kata kunci</x-tk.v2.tab-item>
        <x-tk.v2.tab-item>Tagar &amp; akun</x-tk.v2.tab-item>
        <x-tk.v2.tab-item>Umpan RSS</x-tk.v2.tab-item>
    </x-tk.v2.tab>
</x-tk.v2.panel>

<x-tk.v2.panel judul="Breadcrumb — ancestor dan halaman saat ini">
    <x-tk.v2.breadcrumb :items="[['label' => 'Broadcast', 'href' => route('app.broadcasts')], ['label' => 'Baru']]" />
</x-tk.v2.panel>
<x-tk.v2.panel judul="Breadcrumb — judul panjang di header tetap ringkas">
    <div class="tk-v2 tk-v2-shellbar">
        <x-tk.v2.breadcrumb class="tk-v2-shellbar__location" :items="[['label' => 'Broadcast', 'href' => route('app.broadcasts')], ['label' => str_repeat('Nama kampanye panjang ', 12), 'href' => route('app.broadcasts')], ['label' => 'Ubah']]" />
        <x-tk.v2.button disabled>Kontrol header</x-tk.v2.button>
    </div>
</x-tk.v2.panel>

<x-tk.v2.panel judul="Brand header — clear space tablet">
    <div class="tk-v2 tk-v2-shellbar">
        <div class="tk-v2-shellbar__leading"><x-tk.v2.workspace-brand /></div>
    </div>
    <p>Wordmark bawaan tampil utuh dan memiliki ruang di kanan sebelum divider. Label workspace kustom tetap dapat diringkas.</p>
</x-tk.v2.panel>

<x-tk.v2.panel judul="Header — status dan notifikasi terlihat jelas">
    <div class="tk-v2-data-grid-selection__actions">
        <button type="button" class="tk-v2-availability" aria-label="Contoh status Online"><span class="tk-v2-availability__dot" aria-hidden="true"></span><span class="tk-v2-availability__label">Online</span></button>
        <button type="button" class="tk-v2-availability tk-v2-availability--away" aria-label="Contoh status Istirahat"><span class="tk-v2-availability__dot" aria-hidden="true"></span><span class="tk-v2-availability__label">Istirahat</span></button>
        <div class="tk-v2-menu tk-v2-bell"><x-tk.v2.button variant="secondary" size="lg" icon="bell" class="tk-v2-bell__tombol" aria-label="Contoh 3 notifikasi belum dibaca" /><span class="tk-v2-bell__badge" aria-hidden="true">3</span></div>
    </div>
</x-tk.v2.panel>

<x-tk.v2.panel judul="Header — branding kustom pada ponsel">
<div class="tk-v2 tk-v2-shellbar">
    <div class="tk-v2-shellbar__leading">
        <x-tk.v2.button variant="ghost" size="sm" icon="bars-3" aria-label="Menu contoh" />
        <a class="tk-v2-shellbar__workspace" href="#">
            <img class="tk-v2-shellbar__logo" alt="Logo workspace contoh" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='360' height='80'%3E%3Crect width='360' height='80' rx='8' fill='%23B18A45'/%3E%3C/svg%3E">
            <span>Workspace dengan nama organisasi yang sangat panjang</span>
        </a>
    </div>
    <div class="tk-v2-shellbar__actions">
        <x-tk.v2.button variant="secondary" size="lg" icon="magnifying-glass" aria-label="Cari contoh" />
        <button class="tk-v2-availability tk-v2-availability--away" aria-label="Contoh Istirahat"><span class="tk-v2-availability__dot"></span><span class="tk-v2-availability__label">Istirahat</span></button>
        <div class="tk-v2-menu tk-v2-bell"><x-tk.v2.button class="tk-v2-bell__tombol" variant="secondary" size="lg" icon="bell" aria-label="Notifikasi contoh" /><span class="tk-v2-bell__badge">99+</span></div>
    </div>
</div>
</x-tk.v2.panel>
