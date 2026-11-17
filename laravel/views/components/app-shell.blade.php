@props([
    'contentId' => 'haluva-content',
    'navigationLabel' => 'Navigasi utama',
    'contextLabel' => 'Navigasi bagian',
    'menuLabel' => 'Menu',
    'variant' => null,
    'workAreaLabel' => 'Panel kerja',
    'skipLabel' => 'Langsung ke konten',
])
@if(in_array($variant, ['flat', 'inset'], true))
<div {{ $attributes->class('haluva-app-shell') }} data-variant="{{ $variant }}">
    <a href="#{{ $contentId }}" class="haluva-shell__skip">{{ $skipLabel }}</a>
    <div class="haluva-shell__workspace">
        @if(isset($brand) || isset($navigation))
            <aside class="haluva-shell__sidebar">
                @isset($brand)<div class="haluva-shell__brand">{{ $brand }}</div>@endisset
                @isset($navigation)<nav class="haluva-shell__navigation" aria-label="{{ $navigationLabel }}">{{ $navigation }}</nav>@endisset
            </aside>
        @endif
        <div class="haluva-shell__page">
            @if(isset($heading) || isset($actions))
                <header class="haluva-shell__workspace-heading">
                    {{ $heading ?? '' }}
                    <div class="haluva-shell__actions">{{ $actions ?? '' }}</div>
                </header>
            @endif
            @isset($contextNavigation)<nav class="haluva-shell__workspace-context" aria-label="{{ $contextLabel }}">{{ $contextNavigation }}</nav>@endisset
            <main class="haluva-shell__main" id="{{ $contentId }}" tabindex="-1">{{ $slot }}</main>
        </div>
        @isset($workArea)<aside class="haluva-shell__work-area" aria-label="{{ $workAreaLabel }}">{{ $workArea }}</aside>@endisset
    </div>
</div>
@else
<div {{ $attributes->class('haluva-app-shell') }}>
    <a href="#{{ $contentId }}" class="haluva-shell__skip">{{ $skipLabel }}</a>
    <header class="haluva-shell__header">
        <div class="haluva-shell__actions">
            @isset($mobileNavigation)
                <details class="haluva-shell__mobile">
                    <summary>{{ $menuLabel }}</summary>
                    <nav aria-label="{{ $navigationLabel }}">{{ $mobileNavigation }}</nav>
                </details>
            @endisset
            {{ $brand ?? '' }}
        </div>
        <div class="haluva-shell__actions">{{ $actions ?? '' }}</div>
    </header>
    <div class="haluva-shell__body">
        @isset($navigation)<nav class="haluva-shell__rail" aria-label="{{ $navigationLabel }}">{{ $navigation }}</nav>@endisset
        <div class="haluva-shell__frame">
            @isset($contextNavigation)<nav class="haluva-shell__context" aria-label="{{ $contextLabel }}">{{ $contextNavigation }}</nav>@endisset
            <div class="haluva-shell__page">
                @isset($heading)<div class="haluva-shell__heading">{{ $heading }}</div>@endisset
                <main class="haluva-shell__main" id="{{ $contentId }}" tabindex="-1">{{ $slot }}</main>
            </div>
        </div>
    </div>
</div>
@endif
