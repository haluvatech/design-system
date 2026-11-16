@props(['placement' => 'start'])

<label class="haluva-switch" data-placement="{{ $placement }}">
    <span class="haluva-switch__control">
        <input {{ $attributes->except(['type', 'role'])->class(['haluva-switch__input']) }} type="checkbox" role="switch">
        <span class="haluva-switch__track" aria-hidden="true"></span>
    </span>
    <span>
        <span class="haluva-switch__label">{{ $slot }}</span>
        @isset($description)
            <span {{ $description->attributes->class(['haluva-switch__description']) }}>{{ $description }}</span>
        @endisset
    </span>
</label>
