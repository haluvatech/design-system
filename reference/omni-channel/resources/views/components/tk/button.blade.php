{{--
    Tombol .tk-btn (#98).
    variant: primary|success|warning|danger|ghost (kosong = netral)
    <x-tk.button variant="primary" wire:click="simpan">Simpan</x-tk.button>
    <x-tk.button ikon aria-label="Tutup"><x-tk.icon name="x-mark" /></x-tk.button>
--}}
@props([
    'variant' => null,
    'size' => null,   // 'sm'
    'block' => false,
    'ikon' => false,
    'type' => 'button',
])
<button type="{{ $type }}" {{ $attributes->class([
    'tk-btn',
    "tk-btn--{$variant}" => filled($variant),
    'tk-btn--sm' => $size === 'sm',
    'tk-btn--block' => $block,
    'tk-btn--icon' => $ikon,
]) }}>{{ $slot }}</button>
