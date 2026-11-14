@props(['responsive' => true, 'label' => 'Aksi baris'])
@if (trim((string) $slot) !== '')
    <div {{ $attributes->class('tk-v2-row-actions') }}>
        @if ($responsive)
            <x-tk.v2.row-action-menu :label="$label" :responsive="true">{{ $slot }}</x-tk.v2.row-action-menu>
        @else
            {{ $slot }}
        @endif
    </div>
@endif
