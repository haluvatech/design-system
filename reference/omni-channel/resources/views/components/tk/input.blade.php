{{--
    Field input .tk-* (#98): label + input + petunjuk + galat validasi.
    `name` = kunci error bag (biasanya sama dengan properti wire:model).
    <x-tk.input label="Email" name="email" type="email" wire:model="email" required />

    type="password" otomatis mendapat tombol tampil/sembunyikan (mata) di
    ujung kanan — Alpine lokal, tak menyentuh wire:model.
--}}
@props([
    'label' => null,
    'name' => null,
    'petunjuk' => null,
])
@php($idInput = $attributes->get('id') ?? ($name ? 'tk-input-'.\Illuminate\Support\Str::slug($name) : null))
@php($galat = $name ? $errors->first($name) : null)
@php($sandi = $attributes->get('type') === 'password')
<div class="tk-form__row">
    @if ($label)
        <label class="tk-form__label" @if ($idInput) for="{{ $idInput }}" @endif>
            {{ $label }}@if ($attributes->has('required'))<span class="tk-form__req" aria-hidden="true">*</span>@endif
        </label>
    @endif

    @if ($sandi)
        <div class="tk-sandi" x-data="{ tampak: false }">
            <input @if ($idInput) id="{{ $idInput }}" @endif
                   {{ $attributes->class(['tk-input']) }}
                   x-bind:type="tampak ? 'text' : 'password'"
                   @if ($galat) aria-invalid="true" @endif>
            <button type="button" class="tk-sandi__toggle"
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
        <input @if ($idInput) id="{{ $idInput }}" @endif
               {{ $attributes->class(['tk-input']) }}
               @if ($galat) aria-invalid="true" @endif>
    @endif

    @if ($petunjuk)
        <p class="tk-form__petunjuk">{{ $petunjuk }}</p>
    @endif

    @if ($galat)
        <p class="tk-form__error" role="alert">{{ $galat }}</p>
    @endif
</div>
