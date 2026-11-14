{{--
    Kepala kolom yang bisa diurutkan (#98), dipakai di slot `kepala`
    <x-tk.table>. Memanggil method `sortBy($medan)` pada komponen Livewire
    pemilik tabel (nama method sudah bahasa Inggris sejak #113). `arah`:
    'asc'|'desc' bila kolom ini yang sedang aktif, null bila bukan.
--}}
@props(['medan', 'arah' => null])
<th {{ $attributes }} @if ($arah) aria-sort="{{ $arah === 'asc' ? 'ascending' : 'descending' }}" @endif>
    <button type="button" class="tk-tabel__sort" wire:click="sortBy('{{ $medan }}')">
        {{ $slot }}
        @if ($arah === 'asc')
            <x-tk.icon name="chevron-down" size="12" style="transform: rotate(180deg)" />
        @elseif ($arah === 'desc')
            <x-tk.icon name="chevron-down" size="12" />
        @else
            <x-tk.icon name="chevron-up-down" size="12" />
        @endif
    </button>
</th>
