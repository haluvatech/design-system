{{--
    Field select .tk-* (#98). Opsi lewat slot (<option>) atau prop `opsi`
    (array nilai => label).
    <x-tk.select label="Peran" name="peran" wire:model="peran" :opsi="['agent' => 'Agen']" />
--}}
@props([
    'label' => null,
    'name' => null,
    'petunjuk' => null,
    'opsi' => [],
    'placeholder' => null,
])
@php($idSelect = $attributes->get('id') ?? ($name ? 'tk-select-'.\Illuminate\Support\Str::slug($name) : null))
@php($galat = $name ? $errors->first($name) : null)
<div class="tk-form__row">
    @if ($label)
        <label class="tk-form__label" @if ($idSelect) for="{{ $idSelect }}" @endif>
            {{ $label }}@if ($attributes->has('required'))<span class="tk-form__req" aria-hidden="true">*</span>@endif
        </label>
    @endif

    <select @if ($idSelect) id="{{ $idSelect }}" @endif
            {{ $attributes->class(['tk-select']) }}
            @if ($galat) aria-invalid="true" @endif>
        @if ($placeholder)
            <option value="">{{ $placeholder }}</option>
        @endif
        @foreach ($opsi as $nilai => $teks)
            <option value="{{ $nilai }}">{{ $teks }}</option>
        @endforeach
        {{ $slot }}
    </select>

    @if ($petunjuk)
        <p class="tk-form__petunjuk">{{ $petunjuk }}</p>
    @endif

    @if ($galat)
        <p class="tk-form__error" role="alert">{{ $galat }}</p>
    @endif
</div>
