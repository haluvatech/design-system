{{--
    Katalog design system internal (#118, Gelombang 0 fase 8). Akses admin
    saja lewat App\Livewire\App\DesignSystem — pengganti "penjaga design
    system" otomatis: setiap kelas `.tk-*` baru wajib punya contoh hidup di
    sini sebelum dipakai di layar jalur A/B/C.

    Tidak ada CSS lokal di berkas ini — semua tampilan lewat kelas `.tk-*`
    yang sudah ada + komponen `x-tk.*`.
--}}
<div class="tk-v2-admin-dash">
    <x-tk.v2.card judul="Identitas produk Haluva">
        <div class="tk-product-identity">
            <span class="tk-product-identity__plate"><x-tk.brand-symbol :size="32" /></span>
            <span>Haluva Omnichannel · logo bawaan lintas generasi</span>
        </div>
        <p>Simbol dari satu aset SVG, dipakai pada shell aplikasi, auth, ilustrasi, dan halaman publik. Logo khusus workspace tetap mengikuti pengaturan merek.</p>
    </x-tk.v2.card>

    <x-tk.v2.card judul="Design system v2 — landing produk">
        @include('design-system.marketing')
    </x-tk.v2.card>
    <x-tk.v2.card judul="Design system v2 — autentikasi">
        @include('design-system.v2')
    </x-tk.v2.card>

    <x-tk.v2.card judul="Design system v2 — shell dan Dashboard">
        @include('design-system.workspace')
    </x-tk.v2.card>
    <x-tk.v2.card judul="Token warna">
        <div class="tk-v2-admin-dash__stats">
            @foreach ([
                ['--tk-v2-primary', 'aksi utama'],
                ['--tk-v2-navigation-active-surface', 'latar lembut navigasi aktif'],
                ['--tk-v2-primary-strong', 'hover aksi utama'],
                ['--tk-v2-subtle', 'latar item aktif, chip'],
                ['--tk-v2-surface', 'kanvas kolom'],
                ['--tk-v2-subtle', 'latar aplikasi, composer'],
                ['--tk-v2-surface', 'kartu, bar'],
                ['--tk-v2-subtle', 'hover baris'],
                ['--tk-v2-border-soft', 'garis'],
                ['--tk-v2-border', 'garis kontrol'],
                ['--tk-v2-success', 'selesai, sehat'],
                ['--tk-v2-warning', 'SLA, kuota, dijeda'],
                ['--tk-v2-danger', 'gagal, ditolak, opt-out'],
                ['--tk-v2-info', 'berjalan, bot'],
            ] as [$token, $keterangan])
                <div class="tk-v2-admin-dash__card" style="border-left-color: var({{ $token }})">
                    <span aria-hidden="true" style="display: block; width: 100%; height: 28px; border-radius: var(--tk-v2-radius); background: var({{ $token }}); margin-bottom: var(--tk-v2-space-2)"></span>
                    <p class="tk-v2-admin-dash__card-label"><code>{{ $token }}</code></p>
                    <p class="tk-v2-admin-dash__card-label">{{ $keterangan }}</p>
                </div>
            @endforeach
        </div>
    </x-tk.v2.card>

    <x-tk.v2.card judul="Tipografi">
        <div class="tk-v2-admin-form" style="gap: var(--tk-v2-space-4)">
            <p style="font-size: var(--tk-v2-text-base); font-weight: 700">--tk-v2-text-base — 14px, judul kartu &amp; nama kontak</p>
            <p style="font-size: var(--tk-v2-text-base)">--tk-v2-text-base — 13px, isi</p>
            <p style="font-size: var(--tk-v2-text-sm); font-weight: 600">--tk-v2-text-sm — 12px, tombol &amp; isian</p>
            <p style="font-size: var(--tk-v2-text-xs); font-weight: 600; text-transform: uppercase; letter-spacing: .04em">--tk-v2-text-xs — 11px, badge &amp; label kolom</p>
        </div>
    </x-tk.v2.card>

    <x-tk.v2.card judul="Tombol — x-tk.v2.action">
        <div class="tk-v2-admin-chips">
            <x-tk.v2.action>Netral</x-tk.v2.action>
            <x-tk.v2.action variant="primary">Primer</x-tk.v2.action>
            <x-tk.v2.action variant="success">Sukses</x-tk.v2.action>
            <x-tk.v2.action variant="warning">Perhatian</x-tk.v2.action>
            <x-tk.v2.action variant="danger">Bahaya</x-tk.v2.action>
            <x-tk.v2.action variant="ghost">Ghost</x-tk.v2.action>
            <x-tk.v2.action variant="primary" size="sm">Kecil</x-tk.v2.action>
            <x-tk.v2.action ikon aria-label="Tutup"><x-tk.icon name="x-mark" size="16" /></x-tk.v2.action>
            <x-tk.v2.action disabled>Nonaktif</x-tk.v2.action>
        </div>
    </x-tk.v2.card>

    <x-tk.v2.card judul="Lencana — x-tk.v2.badge">
        <div class="tk-v2-admin-chips">
            <x-tk.v2.badge variant="neutral">Netral</x-tk.v2.badge>
            <x-tk.v2.badge variant="brand">Brand</x-tk.v2.badge>
            <x-tk.v2.badge variant="success">Sukses</x-tk.v2.badge>
            <x-tk.v2.badge variant="warning">Perhatian</x-tk.v2.badge>
            <x-tk.v2.badge variant="danger">Bahaya</x-tk.v2.badge>
            <x-tk.v2.badge variant="info">Info</x-tk.v2.badge>
            <x-tk.v2.badge variant="count">3</x-tk.v2.badge>
        </div>
    </x-tk.v2.card>

    <x-tk.v2.card judul="Formulir — x-tk.v2.form-input, x-tk.v2.form-select, x-tk.v2.form-textarea">
        <div class="tk-v2-admin-form">
            <x-tk.v2.form-input label="Nama kontak" name="contoh_nama" placeholder="Nama pelanggan" />
            <x-tk.v2.form-select label="Peran" name="contoh_peran" placeholder="Pilih peran" :opsi="['agent' => 'Agen', 'supervisor' => 'Supervisor', 'admin' => 'Admin']" />
            <x-tk.v2.form-textarea label="Catatan internal" name="contoh_catatan" rows="3" placeholder="Catatan untuk tim" />
        </div>
    </x-tk.v2.card>

    <x-tk.v2.card judul="Tab — x-tk.v2.tab">
        <p class="tk-v2-admin-dash__card-label" style="margin-bottom: var(--tk-v2-space-3)">Tab segmented bersama: aktif putih, latar abu-abu lembut, dukungan keyboard dan scroll horizontal pada layar sempit.</p>
        <x-tk.v2.tab>
            <x-tk.v2.tab-item :aktif="true">Milik saya</x-tk.v2.tab-item>
            <x-tk.v2.tab-item :aktif="false">Antrean</x-tk.v2.tab-item>
            <x-tk.v2.tab-item :aktif="false">Selesai</x-tk.v2.tab-item>
        </x-tk.v2.tab>
        <div style="margin-top: var(--tk-v2-space-4)">
            <x-tk.v2.tab>
                <x-tk.v2.tab-item :aktif="true">Detail</x-tk.v2.tab-item>
                <x-tk.v2.tab-item :aktif="false">Riwayat</x-tk.v2.tab-item>
                <x-tk.v2.tab-item :aktif="false">Catatan</x-tk.v2.tab-item>
            </x-tk.v2.tab>
        </div>
    </x-tk.v2.card>

    <x-tk.v2.card judul="Ikon — x-tk.icon">
        <p class="tk-v2-admin-dash__card-label" style="margin-bottom: var(--tk-v2-space-3)">
            Heroicons v2 outline, stroke 1.5, {{ count($icons) }} nama tersedia. Pemakaian: <code>&lt;x-tk.icon name="check" size="16" /&gt;</code>.
        </p>
        <div class="tk-v2-admin-dash__stats" style="grid-template-columns: repeat(auto-fill, minmax(110px, 1fr))">
            @foreach ($icons as $nama)
                <div class="tk-v2-admin-dash__card" style="display: flex; flex-direction: column; align-items: center; gap: var(--tk-v2-space-2); text-align: center">
                    <x-tk.icon :name="$nama" size="22" />
                    <code style="font-size: var(--tk-v2-text-xs); word-break: break-word">{{ $nama }}</code>
                </div>
            @endforeach
        </div>
    </x-tk.v2.card>

    {{-- =====================================================================
         Kelas baru Gelombang 0 (#118) — README §"Prasyarat sebelum baris
         kode pertama" no. 4.
         ================================================================= --}}

    <x-tk.v2.card judul=".tk-v2-admin-input-group — input berprefiks">
        <p class="tk-v2-admin-dash__card-label" style="margin-bottom: var(--tk-v2-space-3)">
            Kolom isian dengan awalan tetap yang tidak bisa diubah pengguna, mis. kunci kanal <code>telegram_</code> + identifier pilihan admin (#162). Prefiks memakai <code>.tk-v2-admin-input-group__prefix</code>; inputnya tetap <code>.tk-v2-admin-input</code> biasa dan otomatis mengisi sisa ruang.
        </p>
        <div class="tk-v2-admin-input-group" style="max-width: 320px">
            <span class="tk-v2-admin-input-group__prefix" aria-hidden="true">telegram_</span>
            <input class="tk-v2-admin-input" placeholder="mis. cs2" aria-label="Contoh identifier">
        </div>
    </x-tk.v2.card>

    <x-tk.v2.card judul=".tk-v2-admin-meter">
        <p class="tk-v2-admin-dash__card-label" style="margin-bottom: var(--tk-v2-space-3)">
            Bar kuota/anggaran, tinggi 8px, radius pill, trek <code>--tk-v2-subtle</code>. Varian <code>--safe</code>/<code>--warn</code>/<code>--danger</code>; lebar isi diatur lewat <code>style="width:…"</code> karena nilainya dihitung dari data, bukan gaya lokal.
        </p>
        <div class="tk-v2-admin-form">
            <div>
                <p class="tk-v2-admin-form__label">Kuota terpakai 42% — aman</p>
                <span class="tk-v2-admin-meter tk-v2-admin-meter--safe"><span class="tk-v2-admin-meter__bar" style="width: 42%"></span></span>
            </div>
            <div>
                <p class="tk-v2-admin-form__label">Kuota terpakai 76% — perhatian (ambang 70%)</p>
                <span class="tk-v2-admin-meter tk-v2-admin-meter--warn"><span class="tk-v2-admin-meter__bar" style="width: 76%"></span></span>
            </div>
            <div>
                <p class="tk-v2-admin-form__label">Kuota terpakai 96% — bahaya (ambang 90%)</p>
                <span class="tk-v2-admin-meter tk-v2-admin-meter--danger"><span class="tk-v2-admin-meter__bar" style="width: 96%"></span></span>
            </div>
        </div>
    </x-tk.v2.card>

    <x-tk.v2.card judul=".tk-v2-admin-steps">
        <p class="tk-v2-admin-dash__card-label" style="margin-bottom: var(--tk-v2-space-3)">
            Indikator wizard multi-langkah (onboarding WA, broadcast, impor CSV). Langkah aktif ditandai <code>aria-current="step"</code>; langkah lampau memakai modifier <code>--done</code>.
        </p>
        <ol class="tk-v2-admin-steps" style="list-style: none; padding: 0; margin: 0">
            <li class="tk-v2-admin-steps__item tk-v2-admin-steps__item--done"><span class="tk-v2-admin-steps__num" aria-hidden="true">1</span> Kanal &amp; nomor</li>
            <span class="tk-v2-admin-steps__sep" aria-hidden="true"></span>
            <li class="tk-v2-admin-steps__item" aria-current="step"><span class="tk-v2-admin-steps__num" aria-hidden="true">2</span> Audiens</li>
            <span class="tk-v2-admin-steps__sep" aria-hidden="true"></span>
            <li class="tk-v2-admin-steps__item"><span class="tk-v2-admin-steps__num" aria-hidden="true">3</span> Pesan</li>
            <span class="tk-v2-admin-steps__sep" aria-hidden="true"></span>
            <li class="tk-v2-admin-steps__item"><span class="tk-v2-admin-steps__num" aria-hidden="true">4</span> Jadwal &amp; laju</li>
            <span class="tk-v2-admin-steps__sep" aria-hidden="true"></span>
            <li class="tk-v2-admin-steps__item"><span class="tk-v2-admin-steps__num" aria-hidden="true">5</span> Tinjau &amp; kirim</li>
        </ol>
    </x-tk.v2.card>

    <x-tk.v2.card judul=".tk-v2-admin-matrix">
        <p class="tk-v2-admin-dash__card-label" style="margin-bottom: var(--tk-v2-space-3)">
            Tabel centang lebar (matriks izin × peran). Bungkus dengan <code>.tk-v2-admin-matrix-wrap</code> agar bisa digulir mendatar; kolom pertama <code>position: sticky; left: 0</code> supaya nama hak tetap terlihat.
        </p>
        <div class="tk-v2-admin-matrix-wrap">
            <table class="tk-v2-admin-matrix">
                <thead>
                    <tr>
                        <th scope="col">Hak akses</th>
                        <th scope="col">Admin</th>
                        <th scope="col">Supervisor</th>
                        <th scope="col">Agent</th>
                        <th scope="col">Peran kustom</th>
                    </tr>
                </thead>
                <tbody>
                    @foreach (['Kelola pengguna & peran', 'Kelola kanal', 'Lihat semua tiket', 'Kirim broadcast', 'Kelola otomasi'] as $hak)
                        <tr>
                            <th scope="row">{{ $hak }}</th>
                            <td><span class="tk-v2-admin-visually-hidden">Diizinkan</span><x-tk.icon name="check" size="16" /></td>
                            <td><span class="tk-v2-admin-visually-hidden">Diizinkan</span><x-tk.icon name="check" size="16" /></td>
                            <td><span class="tk-v2-admin-visually-hidden">Tidak diizinkan</span>—</td>
                            <td><span class="tk-v2-admin-visually-hidden">Tidak diizinkan</span>—</td>
                        </tr>
                    @endforeach
                </tbody>
            </table>
        </div>
    </x-tk.v2.card>

    <x-tk.v2.card judul=".tk-v2-admin-spark">
        <p class="tk-v2-admin-dash__card-label" style="margin-bottom: var(--tk-v2-space-3)">
            Deret batang tren (kualitas nomor, progres broadcast). Tinggi tetap 32px, tiap batang <code>flex: 1</code>; tinggi isi lewat <code>style="height:…"</code> karena nilainya dari data.
        </p>
        <div class="tk-v2-admin-spark" style="max-width: 320px">
            @foreach ([40, 55, 48, 62, 70, 58, 66, 74, 69, 80, 30, 20] as $i => $tinggi)
                <span class="tk-v2-admin-spark__bar {{ $tinggi < 35 ? 'tk-v2-admin-spark__bar--danger' : ($tinggi < 50 ? 'tk-v2-admin-spark__bar--warn' : '') }}" style="height: {{ $tinggi }}%" wire:key="spark-{{ $i }}"></span>
            @endforeach
        </div>

        <p class="tk-v2-admin-dash__card-label" style="margin: var(--tk-v2-space-4) 0 var(--tk-v2-space-3)">
            Menyorot satu batang (mis. jam puncak dasbor, #126): <code>aria-current="true"</code> pada batangnya — pola atribut yang sama dengan <code>.tk-v2-admin-steps__item[aria-current]</code>, bukan varian warna baru.
        </p>
        <div class="tk-v2-admin-spark" style="max-width: 320px">
            @foreach ([28, 34, 52, 68, 74, 88, 96, 84, 72, 64, 46, 30] as $i => $tinggi)
                <span class="tk-v2-admin-spark__bar" @if ($i === 6) aria-current="true" @endif style="height: {{ $tinggi }}%" wire:key="spark-puncak-{{ $i }}"></span>
            @endforeach
        </div>
    </x-tk.v2.card>

    <x-tk.v2.card judul=".tk-v2-admin-composer--compact">
        <p class="tk-v2-admin-dash__card-label" style="margin-bottom: var(--tk-v2-space-3)">
            Modifier <code>.tk-v2-admin-composer</code> untuk varian satu baris, terpasang penuh di Inbox (#119): padding <code>8px 16px 12px</code>, <code>align-items: flex-end</code>, gap 8px.
        </p>
        <div class="tk-v2-admin-composer tk-v2-admin-composer--compact" style="border: 1px solid var(--tk-v2-border-soft); border-radius: var(--tk-v2-radius-lg)">
            <div class="tk-v2-admin-composer__bar">
                <button type="button" class="tk-v2-admin-composer__iconbtn" title="Sisipkan" aria-label="Sisipkan lampiran atau template">
                    <x-tk.icon name="plus" size="20" />
                </button>
                <div class="tk-v2-admin-composer__field">
                    <label for="tk-contoh-compact" class="tk-v2-admin-visually-hidden">Tulis balasan</label>
                    <textarea id="tk-contoh-compact" class="tk-v2-admin-composer__input" rows="1" placeholder="Ketik pesan" readonly></textarea>
                </div>
                <button type="button" class="tk-v2-admin-composer__send" aria-label="Kirim pesan">
                    <x-tk.icon name="paper-airplane" size="18" />
                </button>
            </div>
        </div>
    </x-tk.v2.card>

    <x-tk.v2.card judul=".tk-v2-admin-notice">
        <p class="tk-v2-admin-dash__card-label" style="margin-bottom: var(--tk-v2-space-3)">
            Baris pesan sebaris ikon dalam bar composer/thread. Lima varian semantik; <code>--danger</code> dan <code>--info</code> ditambahkan di #119 untuk banner opt-out dan bot pada Inbox.
        </p>
        <div class="tk-v2-admin-form">
            <div class="tk-v2-admin-notice tk-v2-admin-notice--success"><x-tk.icon name="check-circle" size="17.6" /><span class="tk-v2-admin-notice__body">Tiket sudah selesai.</span></div>
            <div class="tk-v2-admin-notice tk-v2-admin-notice--warning"><x-tk.icon name="clock" size="17.6" /><span class="tk-v2-admin-notice__body">Jendela 24 jam sudah tertutup.</span></div>
            <div class="tk-v2-admin-notice tk-v2-admin-notice--danger"><x-tk.icon name="no-symbol" size="17.6" /><span class="tk-v2-admin-notice__body">Kontak berhenti berlangganan.</span></div>
            <div class="tk-v2-admin-notice tk-v2-admin-notice--info"><x-tk.icon name="cpu-chip" size="17.6" /><span class="tk-v2-admin-notice__body">Bot sedang menangani percakapan ini.</span></div>
            <div class="tk-v2-admin-notice tk-v2-admin-notice--muted">Kanal belum dipetakan ke provider mana pun.</div>
        </div>
    </x-tk.v2.card>

    <x-tk.v2.card judul=".tk-v2-admin-bubble--failed">
        <p class="tk-v2-admin-dash__card-label" style="margin-bottom: var(--tk-v2-space-3)">
            Modifier <code>.tk-v2-admin-bubble</code> untuk pesan keluar berstatus gagal (#119) — dipasangkan dengan <code>.tk-v2-admin-notice--danger</code> untuk kode Meta dan jalan keluarnya.
        </p>
        <div class="tk-v2-admin-msg tk-v2-admin-msg--out" style="max-width: 320px">
            <div class="tk-v2-admin-bubble tk-v2-admin-bubble--failed">Ini katalog terbaru kami, silakan dipilih ya kak.</div>
        </div>
        <div class="tk-v2-admin-notice tk-v2-admin-notice--danger" style="max-width: 320px; margin-top: var(--tk-v2-space-2)">
            <span class="tk-v2-admin-notice__body"><strong>Gagal terkirim · kode 131047</strong> — di luar jendela 24 jam, perlu template.</span>
            <x-tk.v2.action variant="ghost" size="sm">Kirim sebagai template</x-tk.v2.action>
        </div>
    </x-tk.v2.card>

    <x-tk.v2.card judul=".tk-v2-admin-chgroup">
        <p class="tk-v2-admin-dash__card-label" style="margin-bottom: var(--tk-v2-space-3)">
            Header grup kanal selebar grid (<code>grid-column: 1 / -1</code>), dipakai di halaman Kanal untuk mengelompokkan kartu per jenis. Modifier <code>.tk-v2-admin-prov__card--warning</code> (#122) melengkapi <code>--success</code>/<code>--danger</code>/<code>--neutral</code> yang sudah ada untuk kanal yang perlu perhatian tapi belum gagal.
        </p>
        <div class="tk-v2-admin-prov">
            <div class="tk-v2-admin-chgroup">
                <div>
                    <p class="tk-v2-admin-chgroup__title">WhatsApp Cloud API</p>
                    <p class="tk-v2-admin-chgroup__desc">2 nomor terhubung</p>
                </div>
                <x-tk.v2.action variant="ghost" size="sm"><x-tk.icon name="plus" size="14" /> Tambah nomor</x-tk.v2.action>
            </div>
            <div class="tk-v2-admin-prov__card tk-v2-admin-prov__card--success">
                <p class="tk-v2-admin-prov__title">Contoh kartu sehat</p>
                <p class="tk-v2-admin-prov__muted">Ditempatkan di bawah header grup dalam grid yang sama.</p>
            </div>
            <div class="tk-v2-admin-prov__card tk-v2-admin-prov__card--warning">
                <p class="tk-v2-admin-prov__title">Contoh kartu perhatian</p>
                <p class="tk-v2-admin-prov__muted">Mis. kanal yang belum pernah diuji.</p>
            </div>
        </div>
    </x-tk.v2.card>

    <x-tk.v2.card judul=".tk-v2-admin-notice--danger">
        <p class="tk-v2-admin-dash__card-label" style="margin-bottom: var(--tk-v2-space-3)">
            Banner agregat masalah (#122), dipakai halaman Kanal saat ada kanal gagal/salah konfigurasi. Elemen <code>.tk-v2-admin-notice__action</code> merapatkan tombol aksi ke kanan banner.
        </p>
        <div class="tk-v2-admin-notice tk-v2-admin-notice--danger" role="status">
            <x-tk.icon name="exclamation-triangle" size="16" />
            <span><strong>1 kanal perlu tindakan</strong> — WhatsApp Cloud: Salah konfigurasi</span>
            <x-tk.v2.action variant="ghost" size="sm" class="tk-v2-admin-notice__action">Tinjau semua</x-tk.v2.action>
        </div>
    </x-tk.v2.card>

    <x-tk.v2.card judul="Modal & toast">
        <p class="tk-v2-admin-dash__card-label" style="margin-bottom: var(--tk-v2-space-3)">Modal dan toast dipicu lewat event, tidak dirender terus-menerus — lihat komentar di berkas komponennya.</p>
        <div class="tk-v2-admin-chips">
            <x-tk.v2.action x-on:click="$dispatch('tk-modal-open', { name: 'contoh-katalog' })">Buka contoh modal</x-tk.v2.action>
            <x-tk.v2.action variant="ghost" x-on:click="$dispatch('tk-toast', { pesan: 'Contoh toast dari katalog design system.', jenis: 'info' })">Tampilkan contoh toast</x-tk.v2.action>
        </div>
        <x-tk.v2.modal name="contoh-katalog" judul="Contoh modal">
            <p>Isi modal memakai <code>.tk-v2-admin-form</code>/<code>.tk-v2-admin-props</code> sesuai kebutuhan layar.</p>
            <x-slot:kaki>
                <x-tk.v2.action variant="ghost" x-on:click="$dispatch('tk-modal-close', { name: 'contoh-katalog' })">Tutup</x-tk.v2.action>
            </x-slot:kaki>
        </x-tk.v2.modal>
    </x-tk.v2.card>

    <x-tk.v2.card judul=".tk-v2-admin-wa (WhatsApp Official, #123)">
        <p class="tk-v2-admin-dash__card-label" style="margin-bottom: var(--tk-v2-space-3)">
            Kerangka layout halaman WhatsApp Official 7 tab: <code>.tk-v2-admin-wa</code> (kolom kartu), <code>.tk-v2-admin-wa__ident</code> (kepala: tombol kembali + identitas nomor), <code>.tk-v2-admin-wa__cols</code> (grid dua kolom tab Kualitas & limit), <code>.tk-v2-admin-wa__day</code> (satu baris jam operasional). Isi kartu tetap memakai <code>.tk-v2-admin-card</code>/<code>.tk-v2-admin-props</code>/<code>.tk-v2-admin-meter</code>/<code>.tk-v2-admin-spark</code> yang sudah ada.
        </p>
        <div class="tk-v2-admin-wa">
            <div class="tk-v2-admin-wa__ident">
                <x-tk.v2.action size="sm"><x-tk.icon name="chevron-left" size="12" /> Kanal</x-tk.v2.action>
                <img src="https://placehold.co/64x64" alt="" class="tk-v2-admin-wa__avatar" style="margin-bottom: 0">
                <div>
                    <p class="tk-v2-admin-card__judul" style="margin: 0">WhatsApp Cloud · +62 811-0000-000</p>
                    <p class="tk-v2-admin-prov__muted">WABA WABA-123 · Phone ID PNID-456</p>
                </div>
            </div>
            <div class="tk-v2-admin-wa__cols">
                <div class="tk-v2-admin-prov__card tk-v2-admin-prov__card--success">
                    <p class="tk-v2-admin-prov__title">Kartu kiri</p>
                </div>
                <div class="tk-v2-admin-prov__card tk-v2-admin-prov__card--neutral">
                    <p class="tk-v2-admin-prov__title">Kartu kanan</p>
                </div>
            </div>
            <div class="tk-v2-admin-wa__day">
                <span>Senin</span>
                <label class="tk-v2-admin-cek"><input type="checkbox"> Tutup</label>
                <x-tk.v2.form-input type="time" value="08:00" />
                <x-tk.v2.form-input type="time" value="16:00" />
            </div>
        </div>
    </x-tk.v2.card>

    <x-tk.v2.card judul=".tk-v2-admin-mfa-boxes (#129)">
        <p class="tk-v2-admin-dash__card-label" style="margin-bottom: var(--tk-v2-space-3)">
            Enam kotak kode untuk tantangan sesi existing. Login memakai <code>x-tk.v2.mfa-code</code> dalam area v2 di atas. Contoh legacy ini memakai logic Alpine <code>mfaCodeBoxes</code> untuk auto-maju, backspace mundur, dan paste; login v2 memakai adapter OTP tersendiri. Contoh di bawah statis; tidak mengirim kode.
        </p>
        <div class="tk-v2-admin-mfa-boxes" style="max-width: 280px">
            @foreach (['1', '2', '3', '', '', ''] as $digit)
                <input type="text" class="tk-v2-admin-mfa-boxes__input" inputmode="numeric" maxlength="1" value="{{ $digit }}" aria-label="Contoh kotak kode" readonly>
            @endforeach
        </div>
    </x-tk.v2.card>

    <x-tk.v2.card judul=".tk-v2-admin-auth — referensi login lama (legacy)">
        <p class="tk-v2-admin-dash__card-label" style="margin-bottom: var(--tk-v2-space-3)">
            Referensi komposisi dua panel existing: panel navy <code>.tk-v2-admin-auth__brand</code> dan form <code>.tk-v2-admin-auth__kartu</code>. Halaman <code>/app/login</code> sudah memakai v2; contoh lama ini bukan acuan migrasi berikutnya dan dipertahankan selama transisi.
        </p>
        <div class="tk-v2-admin-auth" style="min-height: 0; width: min(560px, 100%)">
            <aside class="tk-v2-admin-auth__brand" style="padding: var(--tk-v2-space-4)">
                <div class="tk-v2-admin-auth__brand-head">
                    <span class="tk-v2-admin-auth__mark">TS</span>
                    <span class="tk-v2-admin-auth__nama">Haluva Omnichannel</span>
                </div>
                <ul class="tk-v2-admin-auth__points">
                    <li><x-tk.icon name="shield-check" size="14" /><span>Peran, MFA, jejak audit</span></li>
                </ul>
                <p class="tk-v2-admin-auth__kaki">© Nama Organisasi</p>
            </aside>
            <section class="tk-v2-admin-auth__panel" style="padding: var(--tk-v2-space-4)">
                <div class="tk-v2-admin-auth__kartu">
                    <header class="tk-v2-admin-auth__kepala">
                        <h3 class="tk-v2-admin-auth__judul" style="font-size: var(--tk-v2-text-base)">Masuk</h3>
                        <p class="tk-v2-admin-auth__sub">Gunakan akun operator Anda.</p>
                    </header>
                    <p class="tk-v2-admin-auth__mfa-hint"><x-tk.icon name="lock-closed" size="12" /> Akun ber-MFA diminta kode setelah kata sandi.</p>
                </div>
            </section>
        </div>
    </x-tk.v2.card>

    <x-tk.v2.card judul=".tk-v2-admin-onboard (#129)">
        <p class="tk-v2-admin-dash__card-label" style="margin-bottom: var(--tk-v2-space-3)">
            Checklist onboarding workspace di dasbor admin (App\Support\OnboardingChecklist). Badge <code>.tk-v2-admin-badge--success</code>/<code>--neutral</code> menandai langkah yang terdeteksi otomatis dari data nyata; langkah manual memakai <code>.tk-v2-admin-cek</code> yang sudah ada.
        </p>
        <div class="tk-v2-admin-onboard">
            <div class="tk-v2-admin-onboard__item tk-v2-admin-onboard__item--done">
                <span class="tk-v2-admin-onboard__badge tk-v2-admin-onboard__badge--done" aria-hidden="true"><x-tk.icon name="check" size="12" /></span>
                <div class="tk-v2-admin-onboard__body">
                    <p class="tk-v2-admin-onboard__title">1 · Hubungkan WhatsApp Official</p>
                    <p class="tk-v2-admin-onboard__desc">Terdeteksi otomatis begitu ada satu kanal aktif tersimpan.</p>
                </div>
                <x-tk.v2.badge variant="success">Terdeteksi otomatis</x-tk.v2.badge>
            </div>
            <div class="tk-v2-admin-onboard__item">
                <span class="tk-v2-admin-onboard__badge" aria-hidden="true">2</span>
                <div class="tk-v2-admin-onboard__body">
                    <p class="tk-v2-admin-onboard__title">2 · Atur jam kerja &amp; auto-reply</p>
                    <p class="tk-v2-admin-onboard__desc">Jam operasional dan pesan di luar jam sudah diisi.</p>
                </div>
                <label class="tk-v2-admin-cek"><input type="checkbox"> Selesai</label>
            </div>
        </div>
    </x-tk.v2.card>

</div>
