{{--
    Modal Alpine .tk-v2-inbox-modal (#98). Identitas modal lewat prop `name`.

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
    <div class="tk-v2-inbox-modal" x-show="buka" x-trap.inert.noscroll="buka" x-cloak
         x-on:click.self="buka = false"
         role="dialog" aria-modal="true"
         @if ($judul) aria-label="{{ $judul }}" @endif>
        <div class="tk-v2-inbox-modal__panel" style="width: min({{ $lebar }}, 100%)" {{ $attributes }}>
            <div style="display: flex; align-items: center; justify-content: space-between; gap: var(--tk-v2-space-3); margin-bottom: var(--tk-v2-space-4)">
                @if ($judul)
                    <h2 class="tk-v2-inbox-card__judul">{{ $judul }}</h2>
                @endif
                <x-tk.v2.button icon="x-mark" variant="ghost" aria-label="Tutup dialog" x-on:click="buka = false" />
            </div>

            <div class="tk-v2-inbox-modal__body">{{ $slot }}</div>

            @isset($kaki)
                <div class="tk-v2-inbox-modal__footer">
                    {{ $kaki }}
                </div>
            @endisset
        </div>
    </div>
</div>
