@props(['label'])

<div {{ $attributes->class(['haluva-data-grid']) }}>
    <div class="haluva-data-grid__scroll" role="region" aria-label="{{ $label }}" tabindex="0">
        <table aria-label="{{ $label }}">{{ $slot }}</table>
    </div>
    @isset($footer)
        <footer class="haluva-data-grid__footer">{{ $footer }}</footer>
    @endisset
</div>
