@props(['framed' => false, 'heading' => 'h3'])

<div {{ $attributes->class(['haluva-empty-state']) }} @if ($framed) data-framed @endif>
    @isset($icon)
        <span class="haluva-empty-state__icon" aria-hidden="true">{{ $icon }}</span>
    @endisset
    <x-haluva::text :as="$heading" class="haluva-empty-state__title">{{ $slot }}</x-haluva::text>
    @isset($description)
        <p class="haluva-empty-state__description">{{ $description }}</p>
    @endisset
    {{ $action ?? '' }}
</div>
