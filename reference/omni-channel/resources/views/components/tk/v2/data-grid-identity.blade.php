@props(['primary', 'subtitle' => null, 'href' => null])
<div class="tk-v2-data-grid-identity">
    @if ($href)
        <a href="{{ $href }}" {{ $attributes->class(['tk-v2-data-grid-identity__primary']) }}>{{ $primary }}</a>
    @else
        <span {{ $attributes->class(['tk-v2-data-grid-identity__primary']) }}>{{ $primary }}</span>
    @endif
    @if ($subtitle)<span class="tk-v2-data-grid-identity__secondary">{{ $subtitle }}</span>
    @endif
    {{ $slot }}
</div>
