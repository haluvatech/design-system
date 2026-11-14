{{--
    Navbar shell /app (#98) — reproduksi visual navbar panel /qontak:
    kartu mengambang gradient --tk-nav-from→--tk-nav-to (bawaan charcoal #191C1B→#101311,
    bisa diganti per workspace #36), radius 1.25rem, item aktif pil
    putih (kelas .tk-nav* di app-shell.css, nilainya disalin dari theme.css).

    Isi menunya datang dari App\Support\AppNavigation — kelompok & urutan sama
    dengan panel, sudah tersaring per peran.
--}}
@php($penggunaNav = auth()->user())

{{-- Tirai penutup laci di layar sempit. --}}
<div class="tk-nav-tirai" x-show="navBuka" x-cloak x-on:click="navBuka = false"></div>

<nav class="tk-nav"
     :class="{ 'tk-nav--minimized': $store.nav?.minimized }"
     :data-buka="navBuka"
     :data-minimized="$store.nav?.minimized"
     aria-label="Navigasi utama"
     x-on:keydown.escape.window="navBuka = false"
     x-on:keydown.window="if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'b' && !event.shiftKey && !event.altKey) { event.preventDefault(); $store.nav?.toggle(); }">
    {{--
        #131 — Kepala sidebar membaca App\Support\WorkspaceSettings (cache,
        tidak query per request): logo utama bila sudah diunggah (dirender
        maks tinggi 28px, kelas .tk-nav__logo), jatuh ke simbol produk Haluva
        terbaru (.tk-nav__mark) saat logo belum ada.
    --}}
    <div class="tk-nav__kepala"
         :title="$store.nav?.minimized ? 'Perluas sidebar (Ctrl+B)' : ''"
         x-on:click="$store.nav?.minimized && $store.nav.toggle()">
        <div class="tk-nav__brand">
            @if ($logoUrlNav = \App\Support\WorkspaceSettings::logoUrl())
                <img src="{{ $logoUrlNav }}" alt="Logo {{ \App\Support\WorkspaceSettings::name() }}" class="tk-nav__logo">
            @else
                <span class="tk-nav__mark"><x-tk.brand-symbol :size="24" /></span>
            @endif
            <span class="tk-nav__nama">{{ \App\Support\WorkspaceSettings::name() }}</span>
        </div>

        <button type="button"
                class="tk-nav__toggle"
                x-on:click.stop="$store.nav.toggle()"
                :aria-label="$store.nav?.minimized ? 'Perluas sidebar (Ctrl+B)' : 'Ciutkan sidebar (Ctrl+B)'"
                :title="$store.nav?.minimized ? 'Perluas sidebar (Ctrl+B)' : 'Ciutkan sidebar (Ctrl+B)'">
            <x-tk.icon name="chevron-left" size="16" class="tk-nav__toggle-icon" />
        </button>
    </div>

    <div class="tk-nav__gulir">
        @foreach (\App\Support\AppNavigation::forUser($penggunaNav) as $kelompok)
            @if ($kelompok['label'])
                <p class="tk-nav__grup" title="{{ $kelompok['label'] }}">{{ $kelompok['label'] }}</p>
                <div class="tk-nav__grup-sep" aria-hidden="true"></div>
            @endif

            @foreach ($kelompok['items'] as $item)
                {{-- Rute anak (mis. app.contacts.show) tetap menyalakan item induknya. --}}
                {{-- Item "Pengaturan" (#23) menyala di seluruh halaman pengaturan lewat pola `match`. --}}
                @php($aktif = request()->routeIs(...$item['match'])
                    && request()->route('page') === ($item['params']['page'] ?? null))
                @php($angkaBadge = $item['badge'] === 'unreplied-mine'
                    ? app(\App\Services\Ticket\InboxQueries::class)->unrepliedMineCount($penggunaNav)
                    : 0)
                <a href="{{ route($item['route'], $item['params']) }}"
                   class="tk-nav__item"
                   @if ($item['also'] !== []) data-nav-also='@json($item['also'])' @endif
                   wire:navigate
                   @if ($aktif) aria-current="page" @endif
                   title="{{ $item['label'] }}{{ $angkaBadge > 0 ? ' ('.$angkaBadge.' belum dibalas)' : '' }}">
                    <x-tk.icon :name="$item['icon']" size="18" />
                    <span class="tk-nav__item-label">{{ $item['label'] }}</span>
                    @if ($angkaBadge > 0)
                        <span class="tk-nav__badge" aria-label="{{ $angkaBadge }} percakapan Anda belum dibalas">{{ $angkaBadge > 99 ? '99+' : $angkaBadge }}</span>
                    @endif
                </a>
            @endforeach
        @endforeach
    </div>

    <div class="tk-nav__kaki">
        <div class="tk-nav__kaki-info">
            <span class="tk-avatar">{{ mb_substr($penggunaNav->name, 0, 1) }}</span>
            <div style="min-width: 0">
                <div class="tk-nav__kaki-nama">{{ $penggunaNav->name }}</div>
                <div class="tk-nav__kaki-peran">{{ $penggunaNav->role }}</div>
            </div>
        </div>

        <button type="button"
                class="tk-nav__kaki-toggle"
                x-on:click.stop="$store.nav.toggle()"
                :aria-label="$store.nav?.minimized ? 'Perluas sidebar (Ctrl+B)' : 'Ciutkan sidebar (Ctrl+B)'"
                :title="$store.nav?.minimized ? 'Perluas sidebar (Ctrl+B)' : 'Ciutkan sidebar (Ctrl+B)'">
            <x-tk.icon name="chevron-right" size="16" class="tk-nav__kaki-toggle-icon" />
        </button>
    </div>
</nav>
