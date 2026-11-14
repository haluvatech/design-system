{{--
    Field textarea .tk-* (#98).
    <x-tk.textarea label="Catatan" name="catatan" wire:model="catatan" rows="4" />
--}}
@props([
    'label' => null,
    'name' => null,
    'petunjuk' => null,
])
@php($idArea = $attributes->get('id') ?? ($name ? 'tk-textarea-'.\Illuminate\Support\Str::slug($name) : null))
@php($galat = $name ? $errors->first($name) : null)
<div class="tk-form__row">
    @if ($label)
        <label class="tk-form__label" @if ($idArea) for="{{ $idArea }}" @endif>
            {{ $label }}@if ($attributes->has('required'))<span class="tk-form__req" aria-hidden="true">*</span>@endif
        </label>
    @endif

    <textarea @if ($idArea) id="{{ $idArea }}" @endif
              {{ $attributes->class(['tk-input']) }}
              @if ($galat) aria-invalid="true" @endif>{{ $slot }}</textarea>

    @if ($petunjuk)
        <p class="tk-form__petunjuk">{{ $petunjuk }}</p>
    @endif

    @if ($galat)
        <p class="tk-form__error" role="alert">{{ $galat }}</p>
    @endif
</div>
