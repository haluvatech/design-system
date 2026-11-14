@props(['tone' => 'neutral'])
@php
    if (! in_array($tone, ['neutral', 'info', 'success', 'warning', 'danger'], true)) {
        throw new InvalidArgumentException('Unsupported Data Grid category tone.');
    }
@endphp
<span {{ $attributes->class(['tk-v2-data-grid-category', 'tk-v2-data-grid-category--'.$tone]) }}><span class="tk-v2-data-grid-category__dot" aria-hidden="true"></span>{{ $slot }}</span>
