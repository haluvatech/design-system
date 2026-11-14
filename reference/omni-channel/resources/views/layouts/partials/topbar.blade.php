{{--
    Topbar shell /app (#98, diisi #102) — tinggi 44px (kontrak .tk-topbar inbox).

    Tiga slot di kanan:
    - pencarian global   → komponen Livewire app.topbar.search, HANYA untuk
      supervisor/admin (paritas global search panel lama; agen tidak pernah
      melihatnya di sana pun);
    - lonceng notifikasi → komponen Livewire app.topbar.notification-bell, polling 30 detik;
    - menu profil        → nama + peran + email, tautan keamanan, keluar (POST).
--}}
@php($penggunaBar = auth()->user())
@php($peranBar = match ($penggunaBar->role) {
    'admin' => 'Admin',
    'supervisor' => 'Supervisor',
    'agent' => 'Agen',
    default => $penggunaBar->role,
})

<header class="tk-appbar">
    <button type="button"
            class="tk-btn tk-btn--ghost tk-btn--icon tk-appbar__laci"
            aria-label="Buka menu navigasi"
            x-on:click="navBuka = true">
        <x-tk.icon name="bars-3" />
    </button>

    {{-- #23 — judul + satu kalimat "halaman ini untuk apa" (AppNavigation::current()),
         didahului remah "Pengaturan ›" pada halaman pengaturan. --}}
    @php($halamanBar = \App\Support\AppNavigation::current())
    <div class="tk-appbar__kepala">
        <div class="tk-appbar__baris">
            @if ($halamanBar['settings'] ?? false)
                <a href="{{ route(\App\Support\AppNavigation::SETTINGS_ROUTE) }}" class="tk-appbar__remah" wire:navigate>Pengaturan</a>
                <x-tk.icon name="chevron-right" size="18" class="tk-appbar__remah-sep" />
            @endif
            <h1 class="tk-appbar__judul">{{ $judul ?? '' }}</h1>
        </div>
        @if (filled($halamanBar['description'] ?? null))
            <p class="tk-appbar__desc">{{ $halamanBar['description'] }}</p>
        @endif
    </div>

    @if ($imp = session(\App\Http\Controllers\Platform\ImpersonateController::SESSION_KEY))
        {{-- Operator platform sedang "masuk sebagai" admin tenant ini. --}}
        <x-tk.badge variant="warning" title="Operator {{ $imp['operator'] ?? '' }} — sesi dukungan platform">
            Operator platform · {{ $imp['tenant'] ?? '' }}
        </x-tk.badge>
    @endif

    {{-- #172 — lencana langganan untuk admin: masa coba / menunggak / menunggu pembayaran (D3). Satu query ringan (QuotaGuard di-cache per request). --}}
    @if ($penggunaBar->isAdmin() && ($langgananBar = app(\App\Services\Subscription\QuotaGuard::class)->current()))
        @if ($langgananBar->isTrialing() && $langgananBar->trial_ends_at)
            <a href="{{ route('app.subscription') }}" wire:navigate class="tk-badge tk-badge--info" title="Masa coba berakhir {{ $langgananBar->trial_ends_at->timezone('Asia/Jakarta')->translatedFormat('d F Y') }}">
                Masa coba · {{ max(0, (int) now()->diffInDays($langgananBar->trial_ends_at, false)) }} hari lagi
            </a>
        @elseif ($langgananBar->status === \App\Models\Subscription::PAST_DUE)
            <a href="{{ route('app.subscription') }}" wire:navigate class="tk-badge tk-badge--danger" title="Tagihan lewat jatuh tempo — workspace akan ditangguhkan">
                Tagihan menunggak
            </a>
        @elseif ($langgananBar->status === \App\Models\Subscription::ACTIVE && ($tagihanBar = $langgananBar->openInvoice()) && ! $tagihanBar->isOverdue())
            {{-- D3 — tagihan terbuka yang belum jatuh tempo. --}}
            <a href="{{ route('app.subscription') }}" wire:navigate class="tk-badge tk-badge--warning" title="Tagihan {{ $tagihanBar->number }} jatuh tempo {{ $tagihanBar->due_at->copy()->timezone('Asia/Jakarta')->translatedFormat('d F Y') }}">
                Tagihan menunggu pembayaran
            </a>
        @endif
    @endif

    <div class="tk-appbar__slot">
        {{-- Pencarian global (#102) — supervisor/admin saja. --}}
        @if ($penggunaBar->canSeeAllTickets())
            <livewire:app.topbar.search />
        @endif

        <span class="tk-appbar__sep" aria-hidden="true"></span>

        {{-- Pil status ketersediaan (README §Kerangka aplikasi). --}}
        <livewire:app.topbar.availability />

        {{-- Lonceng notifikasi (#102). --}}
        <livewire:app.topbar.notification-bell />

        {{-- Menu profil (#102): nama + peran, keamanan akun, keluar. --}}
        <x-tk.dropdown posisi="kanan">
            <x-slot:pemicu>
                <button type="button" class="tk-btn tk-btn--ghost" aria-label="Menu profil">
                    <span class="tk-avatar tk-avatar--sm">{{ mb_substr($penggunaBar->name, 0, 1) }}</span>
                    <x-tk.icon name="chevron-down" size="14" />
                </button>
            </x-slot:pemicu>

            <div class="tk-dropdown__kepala">
                <div style="font-weight: 600">{{ $penggunaBar->name }}</div>
                <div class="tk-form__petunjuk">{{ $penggunaBar->email }}</div>
                <span class="tk-badge tk-badge--brand tk-profil__peran">{{ $peranBar }}</span>
            </div>

            {{-- #176 — situs bantuan publik (docs/bantuan): halaman di luar shell,
                 dibuka di tab baru; sengaja tanpa wire:navigate (SPA #151 hanya untuk /app). --}}
            <a class="tk-dropdown__item" href="{{ route('help.index') }}" target="_blank" rel="noopener">
                <x-tk.icon name="question-mark-circle" size="16" />
                Bantuan
            </a>
            {{-- #2 — akun pusat dengan lebih dari satu workspace. --}}
            @if ($penggunaBar->workspaceCount() > 1 && ! \App\Models\TenantDomain::tenantForHost(request()->getHost()))
                <a class="tk-dropdown__item" href="{{ route('app.workspace') }}">
                    <x-tk.icon name="rectangle-stack" size="16" />
                    Ganti workspace
                </a>
            @endif
            <a class="tk-dropdown__item" href="{{ route('app.security') }}" wire:navigate>
                <x-tk.icon name="lock-closed" size="16" />
                Keamanan akun
            </a>

            <form method="POST" action="{{ route('app.logout') }}">
                @csrf
                <button type="submit" class="tk-dropdown__item tk-dropdown__item--bahaya">
                    <x-tk.icon name="arrow-right-start-on-rectangle" size="16" />
                    Keluar
                </button>
            </form>
        </x-tk.dropdown>
    </div>
</header>
