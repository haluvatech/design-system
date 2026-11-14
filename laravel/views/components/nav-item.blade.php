@props(['active' => false])
<a {{ $attributes->class('haluva-nav-item')->merge($active ? ['aria-current' => 'page'] : []) }}>
    @isset($icon)<span class="haluva-nav-item__icon" aria-hidden="true">{{ $icon }}</span>@endisset
    <span class="haluva-nav-item__label">{{ $slot }}</span>
</a>
