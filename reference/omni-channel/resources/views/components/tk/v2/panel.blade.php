@props(['judul' => null])
<section {{ $attributes->class('tk-v2-panel') }}>
    @if($judul)<header class="tk-v2-panel__heading"><h2>{{ $judul }}</h2></header>@endif
    <div class="tk-v2-panel__body">{{ $slot }}</div>
    @isset($kaki)<footer class="tk-v2-panel__footer">{{ $kaki }}</footer>@endisset
</section>
