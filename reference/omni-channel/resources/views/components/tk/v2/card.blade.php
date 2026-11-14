{{--
    Kartu .tk-v2-admin-card (#98). Slot bernama `kepala` (atau prop `judul` singkat),
    isi di slot utama, slot bernama `kaki` opsional.
    <x-tk.v2.card judul="Profil">...</x-tk.v2.card>
--}}
@props(['judul' => null])
<section {{ $attributes->class(['tk-v2-panel tk-v2-admin-card']) }}>
    @isset($kepala)
        <header class="tk-v2-admin-card__kepala">{{ $kepala }}</header>
    @elseif ($judul)
        <header class="tk-v2-admin-card__kepala"><h2 class="tk-v2-admin-card__judul">{{ $judul }}</h2></header>
    @endisset

    <div class="tk-v2-admin-card__isi">{{ $slot }}</div>

    @isset($kaki)
        <footer class="tk-v2-admin-card__kaki">{{ $kaki }}</footer>
    @endisset
</section>
