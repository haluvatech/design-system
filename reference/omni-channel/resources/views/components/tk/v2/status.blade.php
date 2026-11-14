@props(['variant' => 'neutral'])
@php
    if (!in_array($variant, ['neutral','brand','info','success','warning','danger'],true)) throw new InvalidArgumentException('Invalid v2 status variant.');
@endphp
<span {{ $attributes->class(['tk-v2-status', 'tk-v2-status--'.$variant]) }}>{{ $slot }}</span>
