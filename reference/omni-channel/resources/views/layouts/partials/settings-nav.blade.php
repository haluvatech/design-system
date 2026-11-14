{{--
    Sidebar bagian Pengaturan (#29, pola Mekari Qontak) — berdiri di samping
    rail ikon sidebar utama dan menggantikan menunya. TIDAK di-@persist (hanya
    navbar utama), jadi penanda aktif & grup yang terbuka dihitung server per
    request. Grup bisa dilipat; grup berisi halaman aktif terbuka bawaan.
--}}
@php($grupSetelan = \App\Support\AppNavigation::settingsForUser(auth()->user()))
<aside class="tk-seksi {{ $kelas ?? '' }}" aria-label="Menu pengaturan">
    <p class="tk-seksi__judul">Pengaturan</p>

    {{-- Di layar sempit menu ini jadi baris gulir mendatar: geser halaman
         aktif ke tengah supaya tidak tersembunyi di luar layar. --}}
    <nav class="tk-seksi__gulir"
         x-data
         x-init="$nextTick(() => { const a = $el.querySelector('[aria-current=page]'); if (a && $el.scrollWidth > $el.clientWidth) $el.scrollLeft = a.offsetLeft - ($el.clientWidth - a.offsetWidth) / 2 })">
        @foreach ($grupSetelan as $grup)
            @php($grupAktif = collect($grup['items'])->contains(fn ($item) => \App\Support\AppNavigation::isActive($item)))
            <div class="tk-seksi__grup" x-data="{ buka: @js($grupAktif || $loop->first) }" wire:key="seksi-{{ $loop->index }}">
                <button type="button" class="tk-seksi__grup-kepala" x-on:click="buka = ! buka" x-bind:aria-expanded="buka">
                    <span>{{ $grup['label'] }}</span>
                    <span class="tk-seksi__panah" x-bind:class="buka ? '' : 'tk-seksi__panah--tutup'"><x-tk.icon name="chevron-down" size="16" /></span>
                </button>
                <div class="tk-seksi__isi" x-show="buka" @unless ($grupAktif || $loop->first) style="display: none" @endunless>
                    @foreach ($grup['items'] as $item)
                        <a href="{{ route($item['route'], $item['params']) }}"
                           class="tk-seksi__item"
                           wire:navigate
                           @if (\App\Support\AppNavigation::isActive($item)) aria-current="page" @endif>
                            @if ($item['mark'])
                                <span class="tk-seksi__mark" style="--tk-mark: {{ $item['color'] }}" aria-hidden="true">{{ $item['mark'] }}</span>
                            @else
                                <x-tk.icon :name="$item['icon']" size="18" />
                            @endif
                            <span>{{ $item['label'] }}</span>
                        </a>
                    @endforeach
                </div>
            </div>
        @endforeach
    </nav>
</aside>
