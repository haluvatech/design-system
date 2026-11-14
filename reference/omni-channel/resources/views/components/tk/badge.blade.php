{{--
    Lencana .tk-badge (#98).
    variant: neutral|brand|success|warning|danger|info|count
    <x-tk.badge variant="success">Selesai</x-tk.badge>
--}}
@props(['variant' => 'neutral'])
<span {{ $attributes->class(['tk-badge', "tk-badge--{$variant}"]) }}>{{ $slot }}</span>
