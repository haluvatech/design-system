@props(['href', 'variant' => 'primary', 'icon' => null])
@php
    if (trim(strip_tags((string) $slot)) === '') throw new InvalidArgumentException('Public action link requires visible text.');
    if (! in_array($variant, ['primary', 'secondary', 'ghost'], true) || ! filled($href)) throw new InvalidArgumentException('Invalid public action link.');
@endphp
<a href="{{ $href }}" data-size="lg" data-variant="{{ $variant }}" {{ $attributes->class('tk-v2-button tk-v2-action-link') }}>
    {{ $slot }}@if ($icon)<x-tk.icon :name="$icon" size="16" />@endif
</a>
