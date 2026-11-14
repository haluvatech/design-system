{{--
    Layout panel operator platform /platform (multi-tenant, 11 Sep 2026).
    Sejak #110 memakai kerangka shell /app yang sama persis (.tk-v2-shell:
    shellbar, rail, navigasi ponsel, menu profil) supaya kedua panel senada —
    hanya isinya yang berbeda: menu platform statis + "Workspace saya" (#108),
    tanpa WorkspaceSettings (konteks pusat), tanpa Reverb/webpush.
--}}
@php
    $operator = auth('platform')->user();
    // #108 — workspace yang diikuti akun pusat operator (keanggotaan saja;
    // pemeriksaan penuh saat diklik, di EnterWorkspaceController).
    $centralOperator = $operator->centralAccount();
    $workspaceSaya = $centralOperator !== null ? app(\App\Services\Identity\CentralIdentity::class)->usableTenants($centralOperator) : collect();
    $menuPlatform = [
        ['label' => 'Tenant', 'icon' => 'rectangle-stack', 'route' => 'platform.tenants', 'description' => 'Kelola workspace pelanggan, admin, langganan, dan modul.'],
        ['label' => 'Paket', 'icon' => 'credit-card', 'route' => 'platform.plans', 'description' => 'Atur paket langganan, harga, dan kuota.'],
        ['label' => 'Aplikasi Meta', 'icon' => 'key', 'route' => 'platform.meta-apps', 'description' => 'Aplikasi Meta bawaan untuk WhatsApp, Messenger, dan Instagram.'],
        ['label' => 'Keamanan', 'icon' => 'shield-check', 'route' => 'platform.security', 'description' => 'Verifikasi dua langkah akun operator Anda.'],
    ];
    $menuAktif = collect($menuPlatform)->first(fn ($item) => request()->routeIs($item['route'], $item['route'].'.*'));
@endphp
<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="csrf-token" content="{{ csrf_token() }}">
    <meta name="theme-color" content="{{ \App\Support\WorkspaceTheme::DEFAULTS['brand'] }}">
    <x-tk.favicon />
    <title>{{ filled($title ?? null) ? $title.' — Platform' : 'Platform' }} · {{ config('app.name') }}</title>
    @vite(['resources/css/design-system/workspace.css', 'resources/js/app-shell.js'])
    @livewireStyles
</head>
<body class="tk-v2-workspace">
    <div class="tk-v2-shell" data-workspace-brand="default"
         x-data="{ navBuka: false, closeNav() { this.navBuka = false; this.$nextTick(() => this.$refs.navToggle.focus({ preventScroll: true })); } }" :data-menu-open="navBuka"
         x-on:resize.window="if (window.innerWidth > 1279) navBuka = false"
         x-on:livewire:navigating.document="navBuka = false"
         x-on:keydown.escape.window="if (navBuka) closeNav()">

        <header class="tk-v2 tk-v2-shellbar">
            <a class="tk-v2-shell-skip" href="#konten">Langsung ke konten</a>
            <div class="tk-v2-shellbar__leading">
                <div class="tk-v2-shellbar__history" x-data="tkShellHistory">
                    <button type="button" class="tk-v2-button" data-variant="ghost" data-size="sm" x-on:click="back()" :disabled="!canBack" aria-label="Kembali" title="Kembali"><x-tk.icon name="arrow-left" size="16" /></button>
                    <button type="button" class="tk-v2-button" data-variant="ghost" data-size="sm" x-on:click="forward()" :disabled="!canForward" aria-label="Maju" title="Maju"><x-tk.icon name="arrow-right" size="16" /></button>
                </div>
                <button type="button" data-shell-menu-toggle x-ref="navToggle" aria-controls="platform-mobile-navigation" class="tk-v2-button tk-v2-shellbar__mobile" data-variant="ghost" data-size="sm" x-on:click="navBuka = !navBuka" :aria-expanded="navBuka" aria-label="Menu navigasi"><x-tk.icon name="bars-3" size="16" /></button>
                <a class="tk-v2-shellbar__workspace" href="{{ route('platform.home') }}" wire:navigate aria-label="Panel Platform">
                    <x-tk.brand-symbol :size="26" />
                    <span class="tk-v2-shellbar__wordmark"><strong>Haluva</strong><small>Platform</small></span>
                </a>
            </div>
            <span class="tk-v2-shellbar__location">{{ $title ?? '' }}</span>
            <span class="tk-v2-status" title="Anda di panel operator platform">Superadmin</span>
            <div class="tk-v2-shellbar__actions"></div>
        </header>

        <div class="tk-v2-shell__body">
            <button class="tk-v2-shell__backdrop" x-show="navBuka" x-cloak x-on:click="closeNav()" aria-label="Tutup navigasi"></button>

            {{-- Navigasi ponsel — isi sama dengan rail. --}}
            <aside id="platform-mobile-navigation" class="tk-v2 tk-v2-mobile-navigation" x-show="navBuka" x-cloak
                   x-trap.inert.noscroll.noreturn="navBuka" role="dialog" aria-modal="true" aria-label="Menu navigasi lengkap"
                   x-on:click="if ($event.target.closest('a')) navBuka = false">
                <div class="tk-v2-mobile-navigation__heading">
                    <a class="tk-v2-shellbar__workspace" href="{{ route('platform.home') }}" wire:navigate aria-label="Panel Platform">
                        <x-tk.brand-symbol :size="26" />
                        <span class="tk-v2-shellbar__wordmark"><strong>Haluva</strong><small>Platform</small></span>
                    </a>
                    <x-tk.v2.button icon="x-mark" variant="ghost" aria-label="Tutup menu navigasi" x-on:click="closeNav()" />
                </div>
                <div class="tk-v2-mobile-navigation__body">
                    <nav class="tk-v2-mobile-navigation__links" aria-label="Tujuan utama">
                        @foreach ($menuPlatform as $item)
                            <a href="{{ route($item['route']) }}" wire:navigate @if (request()->routeIs($item['route'], $item['route'].'.*')) aria-current="page" @endif><x-tk.icon :name="$item['icon']" size="18" />{{ $item['label'] }}</a>
                        @endforeach
                    </nav>
                    @if ($workspaceSaya->isNotEmpty())
                        <details class="tk-v2-mobile-navigation__section" open>
                            <summary>Workspace saya <x-tk.icon name="chevron-down" size="16" /></summary>
                            <nav aria-label="Workspace saya">
                                @foreach ($workspaceSaya as $ws)
                                    <form method="POST" action="{{ route('platform.workspace.enter', $ws) }}">
                                        @csrf
                                        <button type="submit" class="tk-v2-mobile-navigation__workspace"><x-tk.icon name="arrow-top-right-on-square" size="16" />{{ $ws->name }}</button>
                                    </form>
                                @endforeach
                            </nav>
                        </details>
                    @endif
                </div>
                <div class="tk-v2-mobile-navigation__account">@include('layouts.partials.platform-profile-menu')</div>
            </aside>

            @persist('platform-navbar')
            <div class="tk-v2-rail-slot">
                <nav class="tk-v2 tk-v2-rail" aria-label="Navigasi platform" x-data="tkNavigationRail"
                     :data-expanded="expanded" x-on:pointerdown.window="pointerDown()" x-on:pointermove.window="pointerMove($event)" x-on:resize.window="if (window.innerWidth < 1280) close()" x-on:keydown.window="keyDown($event)" x-on:pointerenter="enter($event)" x-on:pointerleave="leave()"
                     x-on:focusin="focusIn($event)" x-on:focusout="focusOut($event)"
                     x-on:keydown.escape="dismiss($event)" x-on:click.outside="close()"
                     x-on:livewire:navigating.document="close()">
                    <button type="button" class="tk-v2-rail__item tk-v2-rail__toggle" x-ref="toggle"
                            x-on:click="toggle()" :aria-expanded="expanded" aria-controls="platform-primary-links"
                            :aria-label="expanded ? 'Ringkas menu utama' : 'Buka menu utama'">
                        <x-tk.icon name="bars-3" size="19" />
                        <span class="tk-v2-rail__label" x-text="expanded ? 'Ringkas menu' : 'Menu utama'">Menu utama</span>
                    </button>
                    <div class="tk-v2-rail__items" id="platform-primary-links">
                        <div class="tk-v2-rail__group" role="group" aria-label="Operator">
                            @foreach ($menuPlatform as $item)
                                <a class="tk-v2-rail__item" href="{{ route($item['route']) }}" wire:navigate data-shell-nav
                                   @if (request()->routeIs($item['route'], $item['route'].'.*')) aria-current="page" @endif
                                   aria-label="{{ $item['label'] }}">
                                    <x-tk.icon :name="$item['icon']" size="19" />
                                    <span class="tk-v2-rail__label">{{ $item['label'] }}</span>
                                </a>
                            @endforeach
                        </div>
                        @if ($workspaceSaya->isNotEmpty())
                            {{-- #108 — pindah ke workspace yang diikuti tanpa login ulang. --}}
                            <div class="tk-v2-rail__group" role="group" aria-label="Workspace saya">
                                @foreach ($workspaceSaya as $ws)
                                    <form method="POST" action="{{ route('platform.workspace.enter', $ws) }}">
                                        @csrf
                                        <button type="submit" class="tk-v2-rail__item" aria-label="Buka workspace {{ $ws->name }}" title="Buka workspace {{ $ws->name }}">
                                            <span class="tk-v2-rail__avatar-slot"><span class="tk-v2-avatar">{{ mb_substr($ws->name, 0, 1) }}</span></span>
                                            <span class="tk-v2-rail__label">{{ $ws->name }}</span>
                                        </button>
                                    </form>
                                @endforeach
                            </div>
                        @endif
                    </div>
                    <a class="tk-v2-rail__item" href="{{ route('help.index') }}" target="_blank" rel="noopener" aria-label="Bantuan" title="Bantuan"><x-tk.icon name="question-mark-circle" size="19" /><span class="tk-v2-rail__label">Bantuan</span></a>
                    @include('layouts.partials.platform-profile-menu')
                </nav>
            </div>
            @endpersist

            <div class="tk-v2-shell__frame">
                <div class="tk-v2-shell__page" x-bind:inert="navBuka && window.matchMedia('(max-width: 1279px)').matches">
                    <div class="tk-v2 tk-v2-shell__page-heading"><h1>{{ $title ?? '' }}</h1><p>{{ $menuAktif['description'] ?? '' }}</p></div>
                    <main class="tk-v2 tk-v2-shell__content" id="konten" tabindex="-1" data-content-generation="v2">{{ $slot }}</main>
                </div>
            </div>
        </div>
    </div>

    <div class="tk-v2"><x-tk.v2.toast application /></div>

    @stack('scripts')
    @livewireScriptConfig
</body>
</html>
