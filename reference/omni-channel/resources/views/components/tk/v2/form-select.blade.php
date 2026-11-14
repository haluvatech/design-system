{{--
    Field select .tk-* (#98). Opsi lewat slot (<option>) atau prop `opsi`
    (array nilai => label).
    <x-tk.v2.form-select label="Peran" name="peran" wire:model="peran" :opsi="['agent' => 'Agen']" />
--}}
@props([
    'label' => null,
    'name' => null,
    'petunjuk' => null,
    'opsi' => [],
    'placeholder' => null,
])
@php($fieldKey = $name ?? collect($attributes->getAttributes())->first(fn ($value, $key) => str_starts_with($key, 'wire:model')) ?? $label ?? 'field')
@php($idSelect = $attributes->get('id') ?? 'v2-field-'.\Illuminate\Support\Str::slug($fieldKey))
@php($galat = $name ? $errors->first($name) : null)
<div class="tk-v2-admin-form__row">
    @if ($label)
        <label class="tk-v2-admin-form__label" @if ($idSelect) for="{{ $idSelect }}" @endif>
            {{ $label }}@if ($attributes->has('required'))<span class="tk-v2-admin-form__req" aria-hidden="true">*</span>@endif
        </label>
    @endif

    <x-tk.v2.native-select :id="$idSelect" :name="$name" :aria-invalid="$galat ? 'true' : null" :aria-describedby="$galat ? $idSelect.'-error' : ($petunjuk ? $idSelect.'-hint' : null)" {{ $attributes }}>
        @if ($placeholder)
            <option value="">{{ $placeholder }}</option>
        @endif
        @foreach ($opsi as $nilai => $teks)
            <option value="{{ $nilai }}">{{ $teks }}</option>
        @endforeach
        {{ $slot }}
    </x-tk.v2.native-select>

    @if ($petunjuk)
        <p class="tk-v2-admin-form__petunjuk" id="{{ $idSelect }}-hint">{{ $petunjuk }}</p>
    @endif

    @if ($galat)
        <p class="tk-v2-admin-form__error" id="{{ $idSelect }}-error" role="alert">{{ $galat }}</p>
    @endif
</div>
