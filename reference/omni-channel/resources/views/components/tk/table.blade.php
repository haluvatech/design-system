{{--
    Tabel data .tk-tabel (#98): slot `kepala` untuk baris <th> (pakai
    <x-tk.th-sort> untuk kolom yang bisa diurutkan), slot utama untuk <tr>
    baris data, prop `paginasi` menerima paginator Livewire/Eloquent dan
    merender kaki paginasi bergaya .tk-*.

    <x-tk.table :paginasi="$daftar">
        <x-slot:kepala>
            <x-tk.th-sort medan="name" :arah="$urutMedan === 'name' ? $urutArah : null">Nama</x-tk.th-sort>
            <th>Email</th>
        </x-slot:kepala>
        @foreach ($daftar as $baris) <tr>...</tr> @endforeach
    </x-tk.table>

    Konvensi sortir: komponen Livewire pemilik tabel menyediakan method
    `sortBy(string $medan)` (dipanggil th-sort lewat wire:click).
--}}
@props(['paginasi' => null])
<div {{ $attributes->class(['tk-tabel-wadah']) }}>
    <div class="tk-tabel-gulir">
        <table class="tk-tabel">
            @isset($kepala)
                <thead><tr>{{ $kepala }}</tr></thead>
            @endisset
            <tbody>{{ $slot }}</tbody>
        </table>
    </div>

    @if ($paginasi)
        <div class="tk-tabel__kaki">
            {{ $paginasi->links('tk.paginasi') }}
        </div>
    @endif
</div>
