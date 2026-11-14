@props(['title', 'description' => null, 'landingAccess' => null])
@php($landingAccess = $landingAccess ?? request()->attributes->get('publicAccess'))
<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="description" content="{{ $description ?? config('marketing.tagline') }}">
    <meta name="theme-color" content="#ffffff">
    <x-tk.favicon />
    <title>{{ $title }}</title>
    @vite(['resources/css/design-system/marketing.css', 'resources/js/marketing.js'])
</head>
<body class="tk-v2 tk-v2-page tk-v2-marketing">
    <a class="tk-v2-skip" href="#konten">Langsung ke konten</a>
    <header class="tk-v2-public-header" data-public-header>
        <div class="tk-v2-container tk-v2-public-header__inner">
            <x-tk.v2.public-brand />
            <button type="button" class="tk-v2-button" data-size="lg" data-variant="ghost" data-menu-toggle hidden aria-controls="public-menu" aria-expanded="false" aria-label="Buka menu navigasi">
                <span data-menu-open-icon><x-tk.icon name="bars-3" size="20" /></span>
                <span data-menu-close-icon hidden><x-tk.icon name="x-mark" size="20" /></span>
            </button>
            <nav class="tk-v2-public-nav" id="public-menu" aria-label="Navigasi utama">
                <div class="tk-v2-public-nav__links">
                    @foreach ([['integrasi', 'Cara kerja', 'Dari koneksi kanal hingga layanan', 'arrows-right-left'], ['fitur', 'Fitur', 'Peralatan untuk tim layanan', 'rectangle-group'], ['solusi', 'Untuk siapa', 'Layanan pelanggan dan operasional tim', 'users']] as [$anchor, $label, $copy, $icon])
                        <a href="{{ route('landing') }}#{{ $anchor }}"><span class="tk-v2-public-nav__icon"><x-tk.icon :name="$icon" size="20" /></span><span class="tk-v2-public-nav__label"><strong>{{ $label }}</strong><small>{{ $copy }}</small></span><span class="tk-v2-public-nav__arrow"><x-tk.icon name="chevron-right" size="16" /></span></a>
                    @endforeach
                    <a href="{{ route('pricing') }}" @if(request()->routeIs('pricing')) aria-current="page" @endif><span class="tk-v2-public-nav__icon"><x-tk.icon name="banknotes" size="20" /></span><span class="tk-v2-public-nav__label"><strong>Harga</strong><small>Paket dan kebutuhan organisasi</small></span><span class="tk-v2-public-nav__arrow"><x-tk.icon name="chevron-right" size="16" /></span></a>
                    <a href="{{ route('help.index') }}" @if(request()->routeIs('help.*')) aria-current="page" @endif><span class="tk-v2-public-nav__icon"><x-tk.icon name="question-mark-circle" size="20" /></span><span class="tk-v2-public-nav__label"><strong>Bantuan</strong><small>Panduan memulai dan mengelola layanan</small></span><span class="tk-v2-public-nav__arrow"><x-tk.icon name="chevron-right" size="16" /></span></a>
                </div>
                <div class="tk-v2-public-nav__actions">
                    @if ($landingAccess === null)<x-tk.v2.action-link :href="route('app.login')" variant="secondary">Masuk</x-tk.v2.action-link>@endif
                    <x-tk.v2.action-link :href="$landingAccess?->href ?? route('quote', ['tujuan' => 'demo'])" icon="arrow-right">{{ $landingAccess?->label ?? 'Minta demo' }}</x-tk.v2.action-link>
                </div>
            </nav>
        </div>
    </header>
    <main id="konten">{{ $slot }}</main>
    <footer class="tk-v2-public-footer">
        <div class="tk-v2-container tk-v2-public-footer__grid">
            <div><x-tk.v2.public-brand /><p class="tk-v2-public-copy">Percakapan terhubung.<br>Layanan lebih terkelola.</p></div>
            <div><p class="tk-v2-public-label">Produk</p><a href="{{ route('landing') }}#fitur">Fitur</a><a href="{{ route('landing') }}#solusi">Solusi</a><a href="{{ route('pricing') }}">Harga</a></div>
            <div><p class="tk-v2-public-label">Mulai di sini</p><a href="{{ $landingAccess?->href ?? route('quote', ['tujuan' => 'demo']) }}">{{ $landingAccess?->label ?? 'Minta demo' }}</a><a href="{{ route('help.index') }}">Pusat bantuan</a>@if ($landingAccess === null)<a href="{{ route('app.login') }}">Masuk ke aplikasi</a>@endif</div>
            <div><p class="tk-v2-public-label">Informasi</p><a href="{{ route('legal.terms') }}">Syarat Layanan</a><a href="{{ route('legal.privacy') }}">Kebijakan Privasi</a><a href="{{ route('landing') }}#pengadaan">Informasi pengadaan</a><a href="{{ route('quote') }}">Hubungi kami</a></div>
        </div>
        <div class="tk-v2-container tk-v2-public-footer__bottom"><span>© {{ date('Y') }} {{ config('marketing.product_name') }}</span><span>Untuk percakapan dan layanan yang lebih terhubung.</span></div>
    </footer>
</body>
</html>
