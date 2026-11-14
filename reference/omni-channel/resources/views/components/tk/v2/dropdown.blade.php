{{--
    Dropdown Alpine .tk-v2-admin-dropdown (#98). Pemicu di slot bernama `pemicu`,
    isi panel di slot utama (pakai .tk-v2-admin-dropdown__item untuk tiap baris).
    posisi: kanan|kiri (sisi panel menempel pada pemicu).
--}}
@props(['posisi' => 'kiri'])
<div {{ $attributes->class(['tk-v2-admin-dropdown']) }}
     x-data="{ buka: false }"
     x-on:click.outside="buka = false"
     x-on:keydown.escape.window="buka = false">
    <div x-on:click="buka = ! buka">
        {{ $pemicu }}
    </div>

    <div class="tk-v2-admin-dropdown__panel tk-v2-admin-dropdown__panel--{{ $posisi }}"
         x-show="buka" x-cloak x-transition.opacity.duration.100ms>
        {{ $slot }}
    </div>
</div>
