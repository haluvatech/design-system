{{--
    Kartu .tk-card (#98). Slot bernama `kepala` (atau prop `judul` singkat),
    isi di slot utama, slot bernama `kaki` opsional.
    <x-tk.card judul="Profil">...</x-tk.card>
--}}
@props(['judul' => null])
<section {{ $attributes->class(['tk-card']) }}>
    @isset($kepala)
        <header class="tk-card__kepala">{{ $kepala }}</header>
    @elseif ($judul)
        <header class="tk-card__kepala"><h2 class="tk-card__judul">{{ $judul }}</h2></header>
    @endisset

    <div class="tk-card__isi">{{ $slot }}</div>

    @isset($kaki)
        <footer class="tk-card__kaki">{{ $kaki }}</footer>
    @endisset
</section>
