@props(['shape' => 'line'])
@php
    if (! in_array($shape, ['line', 'border'], true)) throw new InvalidArgumentException('Unsupported light trail shape.');
@endphp
<svg {{ $attributes->class('tk-v2-light-trail') }} data-shape="{{ $shape }}" @if ($shape === 'line') viewBox="0 0 100 12" preserveAspectRatio="none" @endif fill="none" aria-hidden="true" focusable="false">
    @if ($shape === 'line')<path class="tk-v2-light-trail__track" d="M0 6H100" />@endif
    @if ($shape === 'border')<rect class="tk-v2-light-trail__trace" x="1" y="1" rx="11" pathLength="100" />@endif
    @foreach (['glow', 'core'] as $layer)
        @if ($shape === 'border')
            <rect class="tk-v2-light-trail__pulse tk-v2-light-trail__pulse--{{ $layer }}" x="1" y="1" rx="11" pathLength="100" />
        @else
            <path class="tk-v2-light-trail__pulse tk-v2-light-trail__pulse--{{ $layer }}" d="M0 6H100" pathLength="100" />
        @endif
    @endforeach
</svg>
