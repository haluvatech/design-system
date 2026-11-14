{{--
    Modal Alpine .tk-modal (#98). Identitas modal lewat prop `name`.

    Buka  dari Livewire : $this->dispatch('tk-modal-open', name: 'hapus-tiket');
    Buka  dari Alpine   : $dispatch('tk-modal-open', { name: 'hapus-tiket' })
    Tutup dari mana pun : event 'tk-modal-close' dengan nama yang sama,
                          tombol ✕, klik tirai, atau tombol Escape.

    Slot bernama `kaki` untuk deretan tombol aksi.
--}}
@props([
    'name',
    'judul' => null,
    'lebar' => '440px',
])
<div x-data="{ buka: false }"
     x-on:tk-modal-open.window="if (($event.detail?.name ?? $event.detail) === '{{ $name }}') buka = true"
     x-on:tk-modal-close.window="if (($event.detail?.name ?? $event.detail) === '{{ $name }}') buka = false"
     x-on:keydown.escape.window="buka = false">
    <div class="tk-modal" x-show="buka" x-cloak
         x-on:click.self="buka = false"
         role="dialog" aria-modal="true"
         @if ($judul) aria-label="{{ $judul }}" @endif>
        <div class="tk-modal__panel" style="width: min({{ $lebar }}, 100%)" {{ $attributes }}>
            <div style="display: flex; align-items: center; justify-content: space-between; gap: var(--tk-space-3); margin-bottom: var(--tk-space-4)">
                @if ($judul)
                    <h2 class="tk-card__judul">{{ $judul }}</h2>
                @endif
                <x-tk.button ikon variant="ghost" aria-label="Tutup dialog" x-on:click="buka = false">
                    <x-tk.icon name="x-mark" size="16" />
                </x-tk.button>
            </div>

            {{ $slot }}

            @isset($kaki)
                <div style="display: flex; justify-content: flex-end; gap: var(--tk-space-2); margin-top: var(--tk-space-5)">
                    {{ $kaki }}
                </div>
            @endisset
        </div>
    </div>
</div>
