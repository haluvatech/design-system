{{--
    Layout shell UI mandiri /app (#98).

    Dipakai halaman Livewire lewat #[Layout('layouts.app')]. Kerangkanya:
    sidebar navbar (reproduksi navbar panel /qontak), topbar 44px dengan tiga
    slot placeholder (search, lonceng, profil — komponen sungguhan digarap
    #102), area konten ($slot), toast global, dan @stack('scripts') untuk
    script per halaman.

    Judul halaman: set lewat #[Title('...')] atau ->title('...') di komponen
    Livewire — nilainya sampai ke sini sebagai $title dan tampil di tab
    browser + topbar.
--}}
<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="csrf-token" content="{{ csrf_token() }}">
    <meta name="theme-color" content="{{ \App\Support\WorkspaceTheme::metaColor() }}">
    <link rel="manifest" href="/manifest.webmanifest">
    {{--
        #131 — Favicon dari App\Support\WorkspaceSettings bila admin sudah
        mengunggahnya (Pengaturan → Identitas & merek); jatuh ke simbol Haluva
        statis bawaan bila belum — tidak ada lambang inisial di sini karena
        <link rel="icon"> tidak bisa merender teks.
    --}}
    <x-tk.favicon :workspace="true" />
    <title>{{ filled($title ?? null) ? $title.' — '.config('app.name') : config('app.name') }}</title>

    {{--
        Konfigurasi Reverb disuntik server-side (#99) — pola yang sama dengan
        filament/echo.blade.php di panel /qontak: kunci dari config
        broadcasting, host/port/scheme dari config reverb (nilai yang
        DIUMUMKAN ke klien, bukan alamat publish internal). echo.js membaca
        window.tkReverb lebih dulu sebelum jatuh ke env VITE_REVERB_* saat
        build — Echo tetap hidup pada bundel yang dibangun tanpa .env.
        Script inline di <head> dijamin berjalan sebelum modul Vite (defer).
    --}}
    <script>
        window.tkReverb = {
            key: @json(config('broadcasting.connections.reverb.key')),
            host: @json(config('reverb.apps.apps.0.options.host')) || window.location.hostname,
            port: @json(config('reverb.apps.apps.0.options.port')),
            scheme: @json(config('reverb.apps.apps.0.options.scheme')),
        };
    </script>

    @vite(['resources/css/design-system/workspace.css', 'resources/js/app-shell.js'])
    @if (request()->routeIs('app.design-system'))
        @vite(['resources/css/design-system/marketing.css'])
    @endif
    @livewireStyles
    {{--
        #36 — Tema workspace (warna, radius) lalu CSS kustom developer, SETELAH
        aset Vite supaya menimpa token --tk-*. Kosong bila belum diatur.
    --}}
    {{ \App\Support\WorkspaceTheme::styleTag() }}
</head>
<body class="tk-v2-workspace">
    @php
        $tkSeksi = \App\Support\AppNavigation::isSettingsRequest();
        $canSwitchWorkspace = auth()->user()->workspaceCount() > 1 && ! \App\Models\TenantDomain::tenantForHost(request()->getHost());
        $shellGroups = \App\Support\AppNavigation::forUser(auth()->user());
        // Primary destinations live once, on the rail. Only genuine submenus
        // belong to the inset context panel; Inbox owns its conversation panels.
        $mobileSettingsGroups = \App\Support\AppNavigation::settingsForUser(auth()->user());
        $contextGroups = $tkSeksi ? $mobileSettingsGroups : [];
    @endphp
    <div class="tk-v2-shell {{ $tkSeksi ? 'tk-v2-shell--settings' : '' }} {{ count($contextGroups) ? 'tk-v2-shell--context' : '' }} {{ request()->routeIs('app.inbox') ? 'tk-v2-shell--inbox' : '' }}"
         data-workspace-brand="{{ \App\Support\WorkspaceTheme::color('brand') ? 'custom' : 'default' }}"
         x-data="{ navBuka: false }" :data-menu-open="navBuka" :data-context-hidden="$store.nav.minimized"
         x-on:resize.window="if (window.innerWidth > 1279) navBuka = false"
         x-on:livewire:navigating.document="navBuka = false"
         x-on:keydown.escape.window="if (navBuka) { navBuka = false; $el.querySelector('[data-shell-menu-toggle]')?.focus(); }"
         x-on:keydown.window="if ({{ count($contextGroups) || request()->routeIs('app.inbox') ? 'true' : 'false' }} && ($event.ctrlKey || $event.metaKey) && $event.key.toLowerCase() === 'b' && !$event.altKey && !$event.shiftKey) { $event.preventDefault(); $store.nav.toggle(); }">
        @include('layouts.partials.workspace-header', ['judul' => $title ?? null])
        <div class="tk-v2-shell__body">
            <button class="tk-v2-shell__backdrop" x-show="navBuka" x-cloak x-on:click="navBuka = false" aria-label="Tutup navigasi"></button>
            @include('layouts.partials.workspace-mobile-navigation')
            @persist('navbar')
                @include('layouts.partials.workspace-rail')
            @endpersist
            <div class="tk-v2-shell__frame">
                @if(count($contextGroups))
                    <x-tk.v2.context-navigation :groups="$contextGroups" :settings="$tkSeksi" />
                @endif
                <div class="tk-v2-shell__page" x-bind:inert="navBuka && window.matchMedia('(max-width: 1279px)').matches">
                @unless(request()->routeIs('app.dashboard', 'app.inbox'))
                    <div class="tk-v2 tk-v2-shell__page-heading"><h1>{{ $title ?? '' }}</h1><p>{{ \App\Support\AppNavigation::current()['description'] ?? '' }}</p></div>
                @endunless
                <livewire:app.channel-alert />
                @if (auth()->user()->isAdmin())
                    {{-- C1/C3 — sambutan admin pertama + pemberitahuan contoh percakapan. --}}
                    <livewire:app.welcome />
                @endif
                <main class="tk-v2 tk-v2-shell__content" id="konten" tabindex="-1" data-content-generation="v2">@if(request()->routeIs('app.inbox'))<h1 class="tk-v2-shell__sr-title">Inbox</h1>@endif{{ $slot }}</main>
                </div>
            </div>
        </div>
    </div>

    <div class="tk-v2"><x-tk.v2.toast application /></div>

    @include('layouts.partials.webpush')

    @stack('scripts')
    @livewireScriptConfig
</body>
</html>
