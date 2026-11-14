{{-- Shared product asset; only sizing/alignment styles cross design-system boundaries. --}}
@props(['size' => 32, 'label' => null])
<img {{ $attributes->class('tk-product-symbol') }} src="{{ asset('brand/haluva-symbol.svg') }}" width="{{ $size }}" height="{{ $size }}" alt="{{ $label ?? '' }}" @if ($label === null) aria-hidden="true" @endif>
