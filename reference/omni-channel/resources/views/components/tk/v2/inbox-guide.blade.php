{{--
    Panduan per peran (#23) — "apa yang harus saya lakukan di sini?".
    Tampil di kolom tengah Inbox selama belum ada percakapan dipilih: itu
    halaman mendarat SEMUA peran (/app → /app/inbox), jadi setiap orang
    melihat alur kerjanya sendiri tanpa membuka dokumentasi.

    - Agen       : alur harian Online → pilih → tangani → transfer/selesaikan.
    - Supervisor : memantau antrean, membantu tiket menumpuk, laporan.
    - Admin      : kemajuan persiapan workspace (OnboardingChecklist) +
                   langkah berikutnya, lalu alur harian yang sama dengan agen.

    Bisa diciutkan; pilihan diingat per peramban (localStorage, opsional).
--}}
@php
    $penggunaPanduan = auth()->user();
    $peranPanduan = $penggunaPanduan->isAdmin() ? 'admin' : ($penggunaPanduan->canSeeAllTickets() ? 'supervisor' : 'agent');

    $persiapan = null;
    if ($peranPanduan === 'admin') {
        $daftarLangkah = app(\App\Support\OnboardingChecklist::class)->items();
        $selesai = collect($daftarLangkah)->where('completed', true)->count();
        $persiapan = [
            'selesai' => $selesai,
            'total' => count($daftarLangkah),
            'berikut' => collect($daftarLangkah)->firstWhere('completed', false),
        ];
    }

    $alurHarian = [
        ['judul' => 'Pasang status Online', 'isi' => 'Klik tombol status di kanan atas. Hanya agen yang Online yang menerima percakapan baru.'],
        ['judul' => 'Pilih percakapan', 'isi' => 'Tab Antrean berisi pesan yang belum ditangani siapa pun; Milik saya berisi percakapan Anda. Counter membantu Anda melihat percakapan yang perlu ditangani.'],
        ['judul' => 'Tangani & balas', 'isi' => 'Klik Tugaskan agar percakapan menjadi milik Anda, lalu balas. Jawaban yang sering dipakai ada di tombol Balasan cepat.'],
        ['judul' => 'Bukan wewenang Anda?', 'isi' => 'Klik Transfer untuk meneruskan ke tim atau agen lain — tulis alasannya agar rekan langsung paham.'],
        ['judul' => 'Tutup dengan rapi', 'isi' => 'Klik Selesaikan bila urusan pelanggan tuntas, atau Tunda bila masih menunggu jawaban pelanggan.'],
    ];

    $alurPemantau = [
        ['judul' => 'Cek Dashboard', 'isi' => 'Lihat antrean yang menumpuk, waktu respons pertama, dan beban tiap agen.', 'rute' => 'app.dashboard'],
        ['judul' => 'Bantu antrean', 'isi' => 'Buka tab Antrean di sini — balas sendiri, atau Tugaskan/Transfer percakapan ke agen yang sedang longgar.'],
        ['judul' => 'Atur tim', 'isi' => 'Undang agen dan tentukan chat apa saja yang bisa dibuka tiap agen lewat tombol Akses chat.', 'rute' => 'app.users'],
        ['judul' => 'Kenali pelanggan', 'isi' => 'Halaman Kontak menyimpan riwayat setiap pelanggan dari semua kanal.', 'rute' => 'app.contacts'],
        ['judul' => 'Laporkan hasil', 'isi' => 'Unduh laporan harian atau bulanan dalam Excel/PDF.', 'rute' => 'app.reports'],
    ];
@endphp

<div class="tk-v2-inbox-panduan"
     x-data="{ ciut: (() => { try { return localStorage.getItem('tk_panduan_ciut') === '1' } catch (e) { return false } })() }"
     x-init="$watch('ciut', (v) => { try { localStorage.setItem('tk_panduan_ciut', v ? '1' : '0') } catch (e) {} })">

    <template x-if="ciut">
        <div class="tk-v2-inbox-empty">
            <x-tk.icon name="chat-bubble-left-right" size="48" class="tk-v2-inbox-empty__icon" />
            <p class="tk-v2-inbox-empty__title">Belum ada percakapan dipilih</p>
            <p>Pilih percakapan di panel kiri untuk mulai membalas.</p>
            <button type="button" class="tk-v2-button " data-size="lg" data-variant="ghost" x-on:click="ciut = false">
                <x-tk.icon name="question-mark-circle" size="16" /> Tampilkan panduan
            </button>
        </div>
    </template>

    <div class="tk-v2-inbox-panduan__kartu" x-show="! ciut">
        <header class="tk-v2-inbox-panduan__kepala">
            <div>
                <p class="tk-v2-inbox-panduan__peran">
                    {{ ['admin' => 'Anda masuk sebagai Admin', 'supervisor' => 'Anda masuk sebagai Supervisor', 'agent' => 'Anda masuk sebagai Agen'][$peranPanduan] }}
                </p>
                <h2 class="tk-v2-inbox-panduan__judul">
                    {{ ['admin' => 'Siapkan workspace, lalu layani pelanggan', 'supervisor' => 'Pantau tim dan jaga antrean tetap bergerak', 'agent' => 'Alur kerja harian Anda'][$peranPanduan] }}
                </h2>
            </div>
            <button type="button" class="tk-v2-button " data-size="lg" data-variant="ghost" x-on:click="ciut = true">Sembunyikan</button>
        </header>

        @if ($persiapan && $persiapan['berikut'])
            <div class="tk-v2-inbox-panduan__persiapan">
                <div class="tk-v2-inbox-panduan__persiapan-atas">
                    <span><strong>Persiapan workspace</strong> · {{ $persiapan['selesai'] }} dari {{ $persiapan['total'] }} langkah</span>
                    <a href="{{ route('app.dashboard') }}" wire:navigate class="tk-v2-inbox-panduan__tautan">Lihat semua langkah</a>
                </div>
                <span class="tk-v2-inbox-meter tk-v2-inbox-meter--safe" role="progressbar" aria-valuenow="{{ $persiapan['selesai'] }}" aria-valuemin="0" aria-valuemax="{{ $persiapan['total'] }}" aria-label="Kemajuan persiapan workspace">
                    <span class="tk-v2-inbox-meter__bar" style="width: {{ (int) round($persiapan['selesai'] / max(1, $persiapan['total']) * 100) }}%"></span>
                </span>
                <div class="tk-v2-inbox-panduan__berikut">
                    <div>
                        <p class="tk-v2-inbox-panduan__berikut-label">Langkah berikutnya</p>
                        <p class="tk-v2-inbox-panduan__berikut-judul">{{ $persiapan['berikut']['title'] }}</p>
                        <p class="tk-v2-inbox-panduan__isi">{{ $persiapan['berikut']['description'] }}</p>
                    </div>
                    <a href="{{ route($persiapan['berikut']['route']) }}" wire:navigate class="tk-v2-button " data-size="lg" data-variant="primary">
                        Kerjakan sekarang <x-tk.icon name="arrow-right" size="16" />
                    </a>
                </div>
            </div>
        @endif

        @if ($peranPanduan === 'supervisor')
            <ol class="tk-v2-inbox-panduan__langkah">
                @foreach ($alurPemantau as $langkah)
                    <li>
                        <span class="tk-v2-inbox-panduan__no" aria-hidden="true">{{ $loop->iteration }}</span>
                        <div>
                            <p class="tk-v2-inbox-panduan__langkah-judul">
                                @if (isset($langkah['rute']))
                                    <a href="{{ route($langkah['rute']) }}" wire:navigate class="tk-v2-inbox-panduan__tautan">{{ $langkah['judul'] }}</a>
                                @else
                                    {{ $langkah['judul'] }}
                                @endif
                            </p>
                            <p class="tk-v2-inbox-panduan__isi">{{ $langkah['isi'] }}</p>
                        </div>
                    </li>
                @endforeach
            </ol>
        @else
            @if ($peranPanduan === 'admin')
                <p class="tk-v2-inbox-panduan__subjudul">Saat workspace siap, alur harian tim Anda:</p>
            @endif
            <ol class="tk-v2-inbox-panduan__langkah">
                @foreach ($alurHarian as $langkah)
                    <li>
                        <span class="tk-v2-inbox-panduan__no" aria-hidden="true">{{ $loop->iteration }}</span>
                        <div>
                            <p class="tk-v2-inbox-panduan__langkah-judul">{{ $langkah['judul'] }}</p>
                            <p class="tk-v2-inbox-panduan__isi">{{ $langkah['isi'] }}</p>
                        </div>
                    </li>
                @endforeach
            </ol>
        @endif

        <footer class="tk-v2-inbox-panduan__kaki">
            Tekan <span class="tk-v2-inbox-kbd">?</span> untuk daftar pintasan papan ketik ·
            <a href="{{ route('help.index') }}" class="tk-v2-inbox-panduan__tautan" target="_blank" rel="noopener">Pusat bantuan</a>
        </footer>
    </div>
</div>
