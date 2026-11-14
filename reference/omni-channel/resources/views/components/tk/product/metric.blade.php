@props(['label', 'value', 'variant' => 'neutral'])
@php
    if (! in_array($variant, ['neutral', 'brand', 'info', 'success', 'danger'], true)) throw new InvalidArgumentException('Invalid metric variant.');
@endphp
<article class="tk-v2 tk-v2-metric tk-v2-metric--{{ $variant }}">
    <p class="tk-v2-metric__label">{{ $label }}</p>
    <p class="tk-v2-metric__value">{{ $value }}</p>
    @if (trim((string) $slot) !== '')<p class="tk-v2-metric__hint">{{ $slot }}</p>@endif
</article>
