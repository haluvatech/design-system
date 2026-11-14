@props(['as' => 'p', 'variant' => 'body', 'muted' => false])
@php
    $tag = in_array($as, ['p', 'span', 'div', 'label', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6'], true) ? $as : 'p';
@endphp
<{{ $tag }} {{ $attributes->class('haluva-text') }} data-variant="{{ $variant }}" @if($muted) data-muted @endif>{{ $slot }}</{{ $tag }}>
