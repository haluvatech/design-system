@props(['id' => 'pengadaan'])
<section class="tk-v2-procurement" id="{{ $id }}" aria-labelledby="{{ $id }}-title">
    <header class="tk-v2-procurement__intro">
        <div>
            <p class="tk-v2-eyebrow">Pengadaan</p>
            <h2 id="{{ $id }}-title">Pengadaan & dokumen pembelian</h2>
        </div>
        <p>Sesuaikan pembelian Haluva dengan proses pengadaan Anda. Diskusikan kebutuhan, penawaran, dan dokumen pendukung bersama tim kami.</p>
    </header>
    <div class="tk-v2-procurement__grid">
        <article class="tk-v2-procurement__card" aria-labelledby="{{ $id }}-catalog-title">
            <span class="tk-v2-procurement__icon"><x-tk.icon name="building-storefront" size="24" /></span>
            <p class="tk-v2-procurement__category">Katalog elektronik</p>
            <h3 id="{{ $id }}-catalog-title">e-Katalog / INAPROC</h3>
            <p>Butuh pembelian melalui katalog elektronik? Sampaikan spesifikasi dan kebutuhan paket untuk kami tinjau bersama.</p>
            <div class="tk-v2-procurement__action">
                @if(config('marketing.ekatalog_url'))
                    <x-tk.v2.action-link :href="config('marketing.ekatalog_url')" target="_blank" rel="noopener" variant="secondary" icon="arrow-right">Lihat produk di e-Katalog / INAPROC</x-tk.v2.action-link>
                @else
                    <x-tk.v2.action-link :href="route('quote')" variant="secondary" icon="arrow-right">Diskusikan kebutuhan katalog</x-tk.v2.action-link>
                    <small>Tautan produk akan ditampilkan setelah tersedia.</small>
                @endif
            </div>
        </article>
        <article class="tk-v2-procurement__card" aria-labelledby="{{ $id }}-lpse-title">
            <span class="tk-v2-procurement__icon"><x-tk.icon name="document-duplicate" size="24" /></span>
            <p class="tk-v2-procurement__category">Tender & seleksi</p>
            <h3 id="{{ $id }}-lpse-title">LPSE / SPSE</h3>
            <p>Memiliki proses pengadaan melalui LPSE? Kirimkan persyaratan dan jadwalnya untuk meninjau kebutuhan teknis serta dokumen pendukung.</p>
            <div class="tk-v2-procurement__action">
                <x-tk.v2.action-link :href="route('quote')" variant="secondary" icon="arrow-right">Diskusikan pengadaan LPSE</x-tk.v2.action-link>
                <small>Penawaran dan kelengkapan disesuaikan dengan persyaratan pengadaan.</small>
            </div>
        </article>
    </div>
    <p class="tk-v2-procurement__note"><x-tk.icon name="document" size="18" /> Perlu penawaran resmi atau kontrak tahunan? <a class="tk-v2-link" href="{{ route('quote') }}">Hubungi tim kami <x-tk.icon name="arrow-right" size="16" /></a></p>
</section>
