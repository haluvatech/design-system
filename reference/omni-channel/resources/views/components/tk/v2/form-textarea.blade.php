{{--
    Field textarea .tk-* (#98).
    <x-tk.v2.form-textarea label="Catatan" name="catatan" wire:model="catatan" rows="4" />
--}}
@props([
    'label' => null,
    'name' => null,
    'petunjuk' => null,
])
@php($fieldKey = $name ?? collect($attributes->getAttributes())->first(fn ($value, $key) => str_starts_with($key, 'wire:model')) ?? $label ?? 'field')
@php($idArea = $attributes->get('id') ?? 'v2-field-'.\Illuminate\Support\Str::slug($fieldKey))
@php($galat = $name ? $errors->first($name) : null)
<div class="tk-v2-admin-form__row">
    @if ($label)
        <label class="tk-v2-admin-form__label" @if ($idArea) for="{{ $idArea }}" @endif>
            {{ $label }}@if ($attributes->has('required'))<span class="tk-v2-admin-form__req" aria-hidden="true">*</span>@endif
        </label>
    @endif

    <textarea @if ($idArea) id="{{ $idArea }}" @endif @if($name) name="{{ $name }}" @endif
              {{ $attributes->except(['id', 'aria-describedby', 'aria-invalid'])->class(['tk-v2-input tk-v2-textarea']) }}
              @if ($galat) aria-invalid="true" @endif
               aria-describedby="{{ trim(($attributes->get('aria-describedby') ?? '').' '.($petunjuk ? $idArea.'-hint' : '').' '.($galat ? $idArea.'-error' : '')) }}">{{ $slot }}</textarea>

    @if ($petunjuk)
        <p class="tk-v2-admin-form__petunjuk" id="{{ $idArea }}-hint">{{ $petunjuk }}</p>
    @endif

    @if ($galat)
        <p class="tk-v2-admin-form__error" id="{{ $idArea }}-error" role="alert">{{ $galat }}</p>
    @endif
</div>
