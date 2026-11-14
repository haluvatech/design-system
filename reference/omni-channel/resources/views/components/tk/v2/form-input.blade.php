{{--
    Field input .tk-* (#98): label + input + petunjuk + galat validasi.
    `name` = kunci error bag (biasanya sama dengan properti wire:model).
    <x-tk.v2.form-input label="Email" name="email" type="email" wire:model="email" required />

    type="password" otomatis mendapat tombol tampil/sembunyikan (mata) di
    ujung kanan — Alpine lokal, tak menyentuh wire:model.
--}}
@props([
    'label' => null,
    'name' => null,
    'petunjuk' => null,
])
@php($fieldKey = $name ?? collect($attributes->getAttributes())->first(fn ($value, $key) => str_starts_with($key, 'wire:model')) ?? $label ?? 'field')
@php($idInput = $attributes->get('id') ?? 'v2-field-'.\Illuminate\Support\Str::slug($fieldKey))
@php($galat = $name ? $errors->first($name) : null)
@php($sandi = $attributes->get('type') === 'password')
<div class="tk-v2-admin-form__row">
    @if ($label)
        <label class="tk-v2-admin-form__label" @if ($idInput) for="{{ $idInput }}" @endif>
            {{ $label }}@if ($attributes->has('required'))<span class="tk-v2-admin-form__req" aria-hidden="true">*</span>@endif
        </label>
    @endif

    @if ($sandi)
        <div class="tk-v2-field__control" x-data="{ tampak: false }">
            <input @if ($idInput) id="{{ $idInput }}" @endif @if($name) name="{{ $name }}" @endif
                   {{ $attributes->except(['id', 'aria-describedby', 'aria-invalid'])->class(['tk-v2-input', 'tk-v2-input--password' => $sandi]) }}
                   x-bind:type="tampak ? 'text' : 'password'"
                   @if ($galat) aria-invalid="true" @endif
               aria-describedby="{{ trim(($attributes->get('aria-describedby') ?? '').' '.($petunjuk ? $idInput.'-hint' : '').' '.($galat ? $idInput.'-error' : '')) }}">
            <button type="button" class="tk-v2-field__toggle" aria-controls="{{ $idInput }}" @disabled((bool) $attributes->get('disabled', false))
                    x-on:click="tampak = !tampak"
                    x-bind:aria-pressed="tampak"
                    x-bind:aria-label="tampak ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'"
                    x-bind:title="tampak ? 'Sembunyikan' : 'Tampilkan'"
                    aria-label="Tampilkan kata sandi">
                <x-tk.icon name="eye" size="16" x-show="! tampak" />
                <x-tk.icon name="eye-slash" size="16" x-show="tampak" x-cloak />
            </button>
        </div>
    @else
        <input @if ($idInput) id="{{ $idInput }}" @endif @if($name) name="{{ $name }}" @endif
               {{ $attributes->except(['id', 'aria-describedby', 'aria-invalid'])->class(['tk-v2-input', 'tk-v2-input--password' => $sandi]) }}
               @if ($galat) aria-invalid="true" @endif
               aria-describedby="{{ trim(($attributes->get('aria-describedby') ?? '').' '.($petunjuk ? $idInput.'-hint' : '').' '.($galat ? $idInput.'-error' : '')) }}">
    @endif

    @if ($petunjuk)
        <p class="tk-v2-admin-form__petunjuk" id="{{ $idInput }}-hint">{{ $petunjuk }}</p>
    @endif

    @if ($galat)
        <p class="tk-v2-admin-form__error" id="{{ $idInput }}-error" role="alert">{{ $galat }}</p>
    @endif
</div>
