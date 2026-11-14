<section {{ $attributes->class('haluva-card') }}>
    @isset($header)<header class="haluva-card__header">{{ $header }}</header>@endisset
    <div class="haluva-card__body">{{ $slot }}</div>
    @isset($footer)<footer class="haluva-card__footer">{{ $footer }}</footer>@endisset
</section>
