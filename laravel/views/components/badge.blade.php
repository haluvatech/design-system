@props(['variant' => 'neutral'])
<span {{ $attributes->class('haluva-badge') }} data-variant="{{ $variant }}">{{ $slot }}</span>
