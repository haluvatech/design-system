@props([
    'type' => 'button',
    'variant' => 'primary',
    'size' => 'md',
    'block' => false,
    'disabled' => false,
])

<button
    {{ $attributes->class(['haluva-button', 'haluva-button--block' => $block]) }}
    type="{{ $type }}"
    data-variant="{{ $variant }}"
    data-size="{{ $size }}"
    @disabled($disabled)
>{{ $slot }}</button>

