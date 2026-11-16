@props(['orientation' => 'horizontal', 'decorative' => true])

@php($hasLabel = $orientation === 'horizontal' && $slot->isNotEmpty())
<div
    {{ $attributes->class(['haluva-separator']) }}
    data-orientation="{{ $orientation }}"
    @if (!$decorative) role="separator" aria-orientation="{{ $orientation }}" @endif
    @if ($decorative && !$hasLabel) aria-hidden="true" @endif
>
    @if ($hasLabel)
        <span class="haluva-separator__label">{{ $slot }}</span>
    @endif
</div>
