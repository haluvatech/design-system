@props([
    'type' => 'button',
    'variant' => 'primary',
    'size' => 'md',
    'icon' => null,
    'iconRight' => null,
    'loading' => false,
    'target' => null,
    'disabled' => false,
    'block' => false,
])
@php
    $iconOnly = trim(strip_tags((string) $slot)) === '';
    if (! in_array($variant, ['primary', 'secondary', 'ghost', 'destructive'], true)
        || ! in_array($size, ['sm', 'md', 'lg'], true)
        || ! in_array($type, ['button', 'submit', 'reset'], true)) {
        throw new InvalidArgumentException('Invalid v2 button variant, size or type.');
    }
    if (! is_bool($loading) || ! is_bool($disabled) || ! is_bool($block)) {
        throw new InvalidArgumentException('V2 button loading, disabled and block must be boolean; use target for a Livewire action.');
    }
    if ($attributes->has('href')) {
        throw new InvalidArgumentException('Use a link for navigation, not a v2 button.');
    }
    if ($iconOnly && ((! $icon && ! $iconRight) || ! filled($attributes->get('aria-label')))) {
        throw new InvalidArgumentException('An icon-only v2 button requires an icon and aria-label.');
    }
@endphp
<button type="{{ $type }}" data-size="{{ $size }}" data-variant="{{ $variant }}"
        aria-busy="{{ $loading ? 'true' : 'false' }}"
        x-data="tkV2Button(@js($loading))" x-bind:aria-busy="busy ? 'true' : 'false'"
        @if ($loading) data-loading @endif
        @if ($target) wire:loading.attr="data-loading" wire:target="{{ $target }}" @endif
        @disabled($disabled)
        {{ $attributes->except(['aria-busy', 'data-loading'])->class([
            'tk-v2-button', 'tk-v2-button--block' => $block, 'tk-v2-button--icon' => $iconOnly,
        ]) }}>
    <span class="tk-v2-button__leading" aria-hidden="true">
        <span class="tk-v2-button__spinner"><x-tk.icon name="arrow-path" size="16" /></span>
        @if ($icon)<x-tk.icon :name="$icon" size="16" class="tk-v2-button__icon" />@endif
    </span>
    @unless ($iconOnly)<span class="tk-v2-button__label">{{ $slot }}</span>@endunless
    @if ($iconRight)<x-tk.icon :name="$iconRight" size="16" class="tk-v2-button__trailing" />@endif
</button>
