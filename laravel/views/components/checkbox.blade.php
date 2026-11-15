@props(['variant' => 'plain'])

<label class="haluva-checkbox" data-variant="{{ $variant }}">
    <span class="haluva-checkbox__control">
        <input {{ $attributes->except('type')->class(['haluva-checkbox__input']) }} type="checkbox">
        <span class="haluva-checkbox__box" aria-hidden="true"></span>
    </span>
    <span>
        <span class="haluva-checkbox__label">{{ $slot }}</span>
        @isset($description)
            <span {{ $description->attributes->class(['haluva-checkbox__description']) }}>{{ $description }}</span>
        @endisset
        @isset($error)
            <span {{ $error->attributes->class(['haluva-checkbox__error']) }}>{{ $error }}</span>
        @endisset
    </span>
</label>
