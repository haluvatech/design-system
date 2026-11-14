{{-- Full-page living specimen: isolated document includes every marketing selector,
     responsive variant, native navigation, FAQ, tour and canonical product fragment. --}}
<div class="tk-v2 tk-v2-marketing">
    <p class="tk-v2-public-label">Identitas Haluva · simbol tiga kanal dengan simetri putar 120°</p>
    <x-tk.v2.public-brand />
    <p class="tk-v2-public-note">CTA sesi: tamu memakai Masuk/Minta demo; pengguna workspace memakai Buka dashboard; superadmin memakai Panel platform. Contoh dokumen penuh di bawah mengikuti sesi aktif.</p>
    <div class="tk-v2-public-actions">
        <x-tk.v2.action-link :href="route('quote', ['tujuan' => 'demo'])">Minta demo</x-tk.v2.action-link>
        <x-tk.v2.action-link :href="route('app.dashboard')">Buka dashboard</x-tk.v2.action-link>
        <x-tk.v2.action-link :href="route('platform.home')">Panel platform</x-tk.v2.action-link>
    </div>
    <div class="tk-v2-public-actions">
        <x-tk.v2.product-logo :size="24" label="Simbol Haluva 24 piksel" />
        <x-tk.v2.product-logo :size="32" label="Simbol Haluva 32 piksel" />
        <x-tk.v2.product-logo :size="48" label="Simbol Haluva 48 piksel" />
    </div>
    <p class="tk-v2-public-label">Badge kanal · identitas, bukan status koneksi</p>
    <ul class="tk-v2-channels">
        @foreach (['whatsapp', 'instagram', 'messenger', 'telegram', 'email', 'chat'] as $channel)
            <li><x-tk.v2.channel-badge :channel="$channel" /></li>
        @endforeach
    </ul>
    <p class="tk-v2-public-label">Pola masalah → solusi</p>
    <x-tk.v2.problem-solution number="01" title="Pesan tersebar" impact="Contoh konteks masalah yang dialami tim." solution="Contoh hasil yang dibantu oleh produk." />
    <x-tk.v2.channel-convergence />
    <p class="tk-v2-public-note">Pola alur integrasi hingga evaluasi:</p>
    <x-tk.v2.service-flow :steps="\App\Support\Marketing\LandingContent::journey()" />
    <p class="tk-v2-public-copy">Landing v2 memakai public-layout, public-brand, section-intro, action-link, pricing-plans dan scroll-story. Hero dan tur memuat komponen produk existing melalui dokumen terisolasi; bukan akses ke workspace aktif.</p>
    <p class="tk-v2-public-note">Contoh keadaan paket kosong:</p>
    <div class="tk-v2-public-empty"><p>Paket layanan sedang diperbarui.</p><x-tk.v2.action-link :href="route('help.index')" variant="secondary">Buka pusat bantuan</x-tk.v2.action-link></div>
    <p class="tk-v2-public-label">Dokumen publik dan formulir v2</p>
    <div class="tk-v2-public-form">
        <div class="tk-v2-form-grid">
            <x-tk.v2.select label="Jenis organisasi" name="catalog-organization" required><option>Perusahaan</option><option>Instansi pemerintah</option></x-tk.v2.select>
            <x-tk.v2.select label="Paket" name="catalog-plan" disabled><option>Belum dipilih</option></x-tk.v2.select>
        </div>
        <x-tk.v2.select label="Pilihan dengan galat" name="catalog-invalid" error="Pilih salah satu opsi."><option value="">Pilih…</option></x-tk.v2.select>
        <fieldset class="tk-v2-fieldset"><legend>Dokumen <span class="tk-v2-field__requirement">(opsional)</span></legend><label class="tk-v2-check-option"><input type="checkbox">Surat penawaran</label></fieldset>
    </div>
    <x-tk.v2.document-layout label="Contoh navigasi dokumen">
        <x-slot:navigation><a href="#public-document-specimen" aria-current="page">Ringkasan</a><a href="{{ route('help.index') }}">Pusat bantuan</a></x-slot:navigation>
        <x-slot:support>Contoh informasi dukungan dalam disclosure mobile.</x-slot:support>
        <h1 id="public-document-specimen">Hierarki dokumen</h1><p>Isi panjang mengikuti warna, tipografi, dan jarak v2.</p><h2>Judul bagian</h2><p><strong>Penekanan</strong> dan <a href="{{ route('legal.privacy') }}">tautan dokumen</a>.</p>
        <table><thead><tr><th>Kolom</th><th>Informasi</th></tr></thead><tbody><tr><td>Contoh</td><td>Tabel tetap dapat dibaca pada layar kecil.</td></tr></tbody></table>
    </x-tk.v2.document-layout>
    <div class="tk-v2-public-callout"><div><h2>Ajakan ringkas</h2><p>Gunakan pola ini untuk konteks pendukung.</p></div><x-tk.v2.action-link :href="route('quote')">Diskusikan kebutuhan</x-tk.v2.action-link></div>
    @if (config('marketing.enabled'))
        <p class="tk-v2-public-note"><a class="tk-v2-link" href="{{ route('landing') }}" target="_blank" rel="noopener">Buka contoh penuh dan uji pada lebar mobile <x-tk.icon name="arrow-top-right-on-square" size="16" /></a></p>
        <iframe class="tk-v2-marketing-frame" src="{{ route('landing') }}" title="Katalog hidup landing page v2 dan pratinjau produk" width="100%" height="800" loading="lazy"></iframe>
        @foreach (['pricing' => 'Harga dan FAQ', 'help.index' => 'Bantuan dan navigasi topik', 'legal.terms' => 'Syarat Layanan', 'legal.privacy' => 'Kebijakan Privasi', 'quote' => 'Formulir penawaran'] as $specimenRoute => $specimenTitle)
            <p class="tk-v2-public-label">{{ $specimenTitle }}</p>
            <iframe class="tk-v2-marketing-frame" src="{{ route($specimenRoute) }}" title="Katalog {{ $specimenTitle }} v2" width="100%" height="640" loading="lazy"></iframe>
        @endforeach
        <p class="tk-v2-public-note">Dokumen pratinjau hero/tur di dalam contoh ini memakai sandbox tanpa izin script atau form; same-origin hanya untuk font lokal. Katalog penuh di atas adalah dokumen aplikasi tepercaya untuk mencoba menu, scroll story, billing, rincian paket, dan kontrol jeda.</p>
    @else
        <p class="tk-v2-public-note">Contoh penuh tersedia setelah <code>MARKETING_ENABLED=true</code> dan server dimulai ulang. Flag tetap tertutup pada instalasi yang menjadikan beranda sebagai pintu masuk aplikasi.</p>
    @endif
</div>
