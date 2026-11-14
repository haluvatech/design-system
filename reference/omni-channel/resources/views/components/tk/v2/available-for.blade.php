@props(['capability', 'sebut' => false, 'izin' => true])
{{-- "Tersedia untuk: Facebook, Instagram, Threads" — dari ChannelCapabilities, jangan ditulis manual di modul.
     `sebut` menambahkan nama kemampuannya ("Cari tagar — tersedia untuk: …") bila satu halaman memuat beberapa baris.
     `izin` (bawaan nyala): sebut akun tersambung yang izin modulnya belum diberikan (ModuleGrants) + tautan "Aktifkan". --}}
@php
    $platforms = \App\Support\Channels\ChannelCapabilities::platformsFor($capability);
    $kurangIzin = $izin && tenancy()->initialized ? \App\Services\Messaging\ModuleGrants::channelsLacking($capability) : collect();
@endphp
<p {{ $attributes->class('tk-v2-admin-form__petunjuk') }} data-capability="{{ $capability->value }}">
    {{ $sebut ? $capability->label().' — tersedia untuk' : 'Tersedia untuk' }}: {{ $platforms === [] ? 'belum ada kanal' : implode(', ', $platforms) }}
</p>
@foreach ($kurangIzin as $kanal)
    @php($platform = \App\Support\ChannelCatalog::forChannel($kanal->key, \App\Services\Messaging\ModuleGrants::adapter($kanal)))
    <p class="tk-v2-admin-form__petunjuk" data-izin-kurang="{{ $kanal->key }}" style="margin: 2px 0 0">
        <x-tk.icon name="lock-closed" size="12" />
        {{ $kanal->label }} belum diizinkan untuk {{ \App\Support\Channels\ModulePermissions::label(\App\Support\Channels\ModulePermissions::keyForCapability($capability), \App\Services\Messaging\ModuleGrants::adapter($kanal)) }}.
        @if ($platform)
            <a href="{{ route('app.channels.platform', $platform['slug']) }}" wire:navigate>Aktifkan di halaman integrasi</a>
        @endif
    </p>
@endforeach
