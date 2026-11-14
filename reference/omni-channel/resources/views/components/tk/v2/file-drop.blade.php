@props([
    'model',
    'label' => 'Berkas',
    'accept' => null,
    'multiple' => false,
    'maxMb' => 12,
    'petunjuk' => null,
    'id' => null,
])
{{--
    Unggah berkas tarik-dan-lepas (pengganti <input type=file> bawaan).
    Berkas langsung diunggah ke penyimpanan sementara Livewire begitu dipilih
    (bilah progres per berkas); tombol kirim formulir hanya mengirim rujukan
    berkas sementara, bukan isi berkasnya. Properti Livewire `$model` tetap
    berisi TemporaryUploadedFile (atau array-nya bila multiple) seperti
    wire:model="…" biasa, jadi validasi di komponen tidak berubah.
--}}
@php
    $id ??= 'tk-drop-'.\Illuminate\Support\Str::slug($model).'-'.\Illuminate\Support\Str::random(4);
@endphp
<div {{ $attributes->class('tk-v2-admin-form__row tk-v2-file-drop') }}
     x-data="tkFileDrop({ model: @js($model), multiple: @js((bool) $multiple), maxBytes: {{ (int) $maxMb }} * 1024 * 1024, accept: @js($accept) })"
     x-on:dragover.prevent="over = true"
     x-on:dragleave.prevent="over = false"
     x-on:drop.prevent="over = false; pilih($event.dataTransfer.files)">
    <span class="tk-v2-admin-form__label" id="{{ $id }}-label">{{ $label }}</span>
    <label for="{{ $id }}" class="tk-v2-file-drop__zone" :class="{ 'is-over': over }" aria-describedby="{{ $id }}-petunjuk">
        <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 16V4m0 0-4 4m4-4 4 4"/><path d="M4 16v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/></svg>
        <span><strong>Tarik berkas ke sini</strong> atau klik untuk memilih</span>
        <input id="{{ $id }}" type="file" class="tk-v2-file-drop__input" @if ($accept) accept="{{ $accept }}" @endif @if ($multiple) multiple @endif
               aria-labelledby="{{ $id }}-label" x-on:change="pilih($event.target.files); $event.target.value = ''">
    </label>
    <p class="tk-v2-admin-form__petunjuk" id="{{ $id }}-petunjuk">{{ $petunjuk ?? 'Maks. '.$maxMb.' MB per berkas.' }}</p>

    <ul class="tk-v2-file-drop__list" x-show="berkas.length" x-cloak aria-live="polite">
        <template x-for="(b, i) in berkas" :key="b.kunci">
            <li class="tk-v2-file-drop__item" :class="'is-' + b.status">
                <template x-if="b.pratinjau"><img :src="b.pratinjau" alt="" class="tk-v2-file-drop__thumb"></template>
                <div class="tk-v2-file-drop__meta">
                    <span class="tk-v2-file-drop__name" x-text="b.nama"></span>
                    <span class="tk-v2-file-drop__state" x-text="keterangan(b)"></span>
                    <span class="tk-v2-file-drop__bar" x-show="b.status === 'mengunggah'"><span :style="'width:' + b.progres + '%'"></span></span>
                </div>
                <button type="button" class="tk-v2-file-drop__remove" x-on:click="hapus(i)" :aria-label="'Hapus ' + b.nama">×</button>
            </li>
        </template>
    </ul>
    @error($model) <p class="tk-v2-admin-form__error" role="alert">{{ $message }}</p> @enderror
    @error($model.'.*') <p class="tk-v2-admin-form__error" role="alert">{{ $message }}</p> @enderror
</div>
