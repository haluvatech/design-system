{{--
    Lencana .tk-v2-admin-badge (#98).
    variant: neutral|brand|success|warning|danger|info|count
    <x-tk.v2.badge variant="success">Selesai</x-tk.v2.badge>
--}}
@props(['variant' => 'neutral'])
<span {{ $attributes->class(['tk-v2-admin-badge', "tk-v2-admin-badge--{$variant}"]) }}>{{ $slot }}</span>
