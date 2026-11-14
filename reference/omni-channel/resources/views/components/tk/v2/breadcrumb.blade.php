@props(['items', 'label' => 'Jejak navigasi'])
@php
    if (! is_array($items) || $items === [] || ! array_is_list($items) || ! filled($label)) {
        throw new InvalidArgumentException('Breadcrumb requires an ordered non-empty list and an accessible label.');
    }
    foreach ($items as $index => $item) {
        if (! is_array($item) || ! is_string($item['label'] ?? null) || ! filled($item['label'])
            || (isset($item['href']) && (! is_string($item['href']) || ! preg_match('~^(?:/|https?://)~i', $item['href'])))
            || ($index === array_key_last($items) && isset($item['href']))) {
            throw new InvalidArgumentException('Breadcrumb labels must be non-empty; only ancestors may have a navigation URL.');
        }
    }
@endphp
<nav {{ $attributes->class(['tk-v2-breadcrumb']) }} aria-label="{{ $label }}">
    <ol class="tk-v2-breadcrumb__list">
        @foreach ($items as $item)
            <li class="tk-v2-breadcrumb__item">
                @unless ($loop->first)
                    <x-tk.icon name="chevron-right" size="14" class="tk-v2-breadcrumb__separator" aria-hidden="true" />
                @endunless
                @if ($loop->last)
                    <span class="tk-v2-breadcrumb__current" aria-current="page" title="{{ $item['label'] }}">{{ $item['label'] }}</span>
                @elseif (isset($item['href']))
                    <a class="tk-v2-breadcrumb__link" href="{{ $item['href'] }}" title="{{ $item['label'] }}" wire:navigate>{{ $item['label'] }}</a>
                @else
                    <span class="tk-v2-breadcrumb__ancestor">{{ $item['label'] }}</span>
                @endif
            </li>
        @endforeach
    </ol>
</nav>
