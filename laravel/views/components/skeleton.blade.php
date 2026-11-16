@props(['variant' => 'line'])

<span {{ $attributes->except('aria-hidden')->class(['haluva-skeleton']) }} data-variant="{{ $variant }}" aria-hidden="true"></span>
