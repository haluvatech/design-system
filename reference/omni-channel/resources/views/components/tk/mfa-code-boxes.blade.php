{{--
    Enam kotak kode terpisah untuk tantangan MFA (#129, README §Layar 12).

    Perilaku (Alpine `mfaCodeBoxes`, resources/js/app-shell.js): ketik lurus
    dari kotak pertama sampai keenam tanpa menyentuh tetikus, backspace mundur,
    tempel kode penuh mengisi semua kotak, dan begitu keenam digit terisi
    formulir dikirim sendiri.

    DUA HAL YANG TIDAK BOLEH DIUBAH TANPA MENGUJI ULANG MENGETIK CEPAT:

    1. `wire:ignore` pada wadah kotak. Tanpa itu, setiap pembaruan Livewire
       mem-morph ulang keenam input, dan kursor pengguna dilempar kembali ke
       kotak lain di tengah pengetikan.
    2. Kotak dirender STATIS di Blade, bukan lewat `<template x-for>`.
       Versi x-for me-render ulang node setiap kali array digit berubah —
       yaitu setiap ketikan — sehingga nilai input ditimpa dan fokus hilang.
    3. Listener input/keydown/paste dipasang dari init() memakai
       addEventListener, BUKAN atribut x-on: pada tiap kotak. Alpine tidak
       memproses atribut anak di dalam subtree wire:ignore, jadi versi x-on
       diam saja: digit pertama masuk (ketikan browser biasa) lalu fokus tidak
       pernah maju — persis gejala "harus klik manual tiap kotak".

    Nilai gabungan disetel ke properti Livewire secara LOKAL saat mengetik
    ($wire.set dengan argumen ketiga false = tanpa permintaan jaringan);
    permintaan ke server hanya terjadi sekali, saat formulir dikirim.

    Progresif: tanpa JavaScript, <noscript> menampilkan satu kolom teks biasa
    yang terikat wire:model ke properti yang sama.

    <x-tk.mfa-code-boxes name="code" label="Kode 6 digit" :value="$code" />
--}}
@props([
    'name' => 'code',
    'label' => 'Kode 6 digit',
    'value' => '',
])
@php
    $galat = $errors->first($name);
    $digitAwal = array_pad(array_slice(str_split((string) $value), 0, 6), 6, '');
@endphp
<div class="tk-form__row">
    <label class="tk-form__label" id="tk-mfa-boxes-label">
        {{ $label }}<span class="tk-form__req" aria-hidden="true">*</span>
    </label>

    <div class="tk-mfa-boxes"
         role="group"
         aria-labelledby="tk-mfa-boxes-label"
         @if ($galat) aria-invalid="true" @endif
         wire:ignore
         x-data="mfaCodeBoxes(@js($name))"
         x-on:mfa-code-invalid.window="reset()">
        @foreach (range(0, 5) as $i)
            <input type="text"
                   class="tk-mfa-boxes__input"
                   inputmode="numeric"
                   pattern="[0-9]*"
                   maxlength="2"
                   autocomplete="{{ $i === 0 ? 'one-time-code' : 'off' }}"
                   value="{{ $digitAwal[$i] }}"
                   aria-label="Digit ke-{{ $i + 1 }} dari 6">
        @endforeach
    </div>

    @if ($galat)
        <p class="tk-form__error" role="alert">{{ $galat }}</p>
    @endif
</div>

<noscript>
    <x-tk.input label="{{ $label }} (tanpa JavaScript)" name="{{ $name }}" type="text"
                wire:model="{{ $name }}" inputmode="numeric" pattern="[0-9]*" maxlength="6"
                autocomplete="one-time-code" required
                petunjuk="Masukkan keenam digit di satu kolom ini." />
    <style>.tk-mfa-boxes { display: none; }</style>
</noscript>
