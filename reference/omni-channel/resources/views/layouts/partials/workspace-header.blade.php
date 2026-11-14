@php($penggunaBar = auth()->user())
<header class="tk-v2 tk-v2-shellbar" :class="{ 'tk-v2-shellbar--split': $store.inboxDetail.open && $store.inboxDetail.available }">
    <a class="tk-v2-shell-skip" href="#konten">Langsung ke konten</a>
    <div class="tk-v2-shellbar__leading">
        <div class="tk-v2-shellbar__history" x-data="tkShellHistory">
            <button type="button" class="tk-v2-button" data-variant="ghost" data-size="sm" x-on:click="back()" :disabled="!canBack" aria-label="Kembali" title="Kembali"><x-tk.icon name="arrow-left" size="16" /></button>
            <button type="button" class="tk-v2-button" data-variant="ghost" data-size="sm" x-on:click="forward()" :disabled="!canForward" aria-label="Maju" title="Maju"><x-tk.icon name="arrow-right" size="16" /></button>
        </div>
        @if(count($contextGroups) || request()->routeIs('app.inbox'))
            <button type="button" data-context-toggle class="tk-v2-button tk-v2-shellbar__context" data-variant="ghost" data-size="sm" x-on:click="$store.nav.toggle()" :aria-expanded="!$store.nav.minimized" :aria-label="$store.nav.minimized ? 'Buka sidebar' : 'Tutup sidebar'" title="Sidebar (Ctrl+B)">
                <span x-show="!$store.nav.minimized"><x-tk.icon name="panel-left-close" size="16" /></span>
                <span x-show="$store.nav.minimized" x-cloak><x-tk.icon name="panel-left-open" size="16" /></span>
            </button>
        @endif
        <button type="button" data-shell-menu-toggle class="tk-v2-button tk-v2-shellbar__mobile" data-variant="ghost" data-size="sm" x-on:click="navBuka = !navBuka" :aria-expanded="navBuka" aria-label="Menu navigasi"><x-tk.icon name="bars-3" size="16" /></button>
        <x-tk.v2.workspace-brand />
    </div>
    <x-tk.v2.breadcrumb :items="\App\Support\AppNavigation::breadcrumbs($judul ?? null)" class="tk-v2-shellbar__location" />
    @if ($imp = session(\App\Http\Controllers\Platform\ImpersonateController::SESSION_KEY))
        {{-- Operator platform sedang "masuk sebagai" admin tenant ini. --}}
        <span class="tk-v2-status"  title="Operator {{ $imp['operator'] ?? '' }} — sesi dukungan platform">
            Operator platform · {{ $imp['tenant'] ?? '' }}
        </span>
    @endif

    {{-- #172 — lencana langganan untuk admin: masa coba / menunggak / menunggu pembayaran (D3). Satu query ringan (QuotaGuard di-cache per request). --}}
    @if ($penggunaBar->isAdmin() && ($langgananBar = app(\App\Services\Subscription\QuotaGuard::class)->current()))
        @if ($langgananBar->isTrialing() && $langgananBar->trial_ends_at)
            <a href="{{ route('app.subscription') }}" wire:navigate class="tk-v2-status" title="Masa coba berakhir {{ $langgananBar->trial_ends_at->timezone('Asia/Jakarta')->translatedFormat('d F Y') }}">
                Masa coba · {{ max(0, (int) now()->diffInDays($langgananBar->trial_ends_at, false)) }} hari lagi
            </a>
        @elseif ($langgananBar->status === \App\Models\Subscription::PAST_DUE)
            <a href="{{ route('app.subscription') }}" wire:navigate class="tk-v2-status tk-v2-status--danger" title="Tagihan lewat jatuh tempo — workspace akan ditangguhkan">
                Tagihan menunggak
            </a>
        @elseif ($langgananBar->status === \App\Models\Subscription::ACTIVE && ($tagihanBar = $langgananBar->openInvoice()) && ! $tagihanBar->isOverdue())
            {{-- D3 — tagihan terbuka yang belum jatuh tempo. --}}
            <a href="{{ route('app.subscription') }}" wire:navigate class="tk-v2-status tk-v2-status--warning" title="Tagihan {{ $tagihanBar->number }} jatuh tempo {{ $tagihanBar->due_at->copy()->timezone('Asia/Jakarta')->translatedFormat('d F Y') }}">
                Tagihan menunggu pembayaran
            </a>
        @endif
    @endif

    <div class="tk-v2-shellbar__actions">
        {{-- Pencarian global (#102) — supervisor/admin saja. --}}
        @if ($penggunaBar->canSeeAllTickets())
            <livewire:app.topbar.search />
        @endif

        

        {{-- Pil status ketersediaan (README §Kerangka aplikasi). --}}
        <livewire:app.topbar.availability />

        {{-- Lonceng notifikasi (#102). --}}
        <livewire:app.topbar.notification-bell />


    </div>
    @if(request()->routeIs('app.inbox'))
    <div class="tk-v2-shellbar__detail" x-show="$store.inboxDetail.open && $store.inboxDetail.available" x-cloak>
        <div class="tk-v2-detail-tabs" role="tablist" aria-label="Panel detail chat">
            @foreach(['detail' => 'Detail', 'history' => 'Riwayat', 'notes' => 'Catatan'] as $key => $label)
            <button type="button" class="tk-v2-button" data-size="md" data-variant="ghost" role="tab"
                :aria-selected="$store.inboxDetail.tab === '{{ $key }}'" x-on:click="$store.inboxDetail.tab = '{{ $key }}'; $dispatch('tk-inbox-detail-tab', { tab: '{{ $key }}' })">{{ $label }}</button>
            @endforeach
        </div>
        <x-tk.v2.button icon="x-mark" variant="ghost" aria-label="Tutup panel detail" x-on:click="$store.inboxDetail.open = false" />
    </div>
    @endif
</header>
