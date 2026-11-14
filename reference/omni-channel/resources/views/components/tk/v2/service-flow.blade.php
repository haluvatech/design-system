@props(['steps'])
<div class="tk-v2-service-flow" role="group" aria-label="Alur dari kanal ke tim layanan dan evaluasi">
    <div class="tk-v2-service-flow__node"><div class="tk-v2-service-flow__channels">@foreach (['whatsapp', 'instagram', 'messenger', 'telegram', 'email', 'chat'] as $channel)<x-tk.channel-icon :channel="$channel" size="20" />@endforeach</div><strong>Kanal organisasi</strong><span>Akun terhubung & koneksi diuji</span></div>
    <span class="tk-v2-service-flow__arrow" aria-hidden="true"><x-tk.icon name="arrow-right" size="22" /></span>
    <div class="tk-v2-service-flow__node tk-v2-service-flow__node--primary"><x-tk.icon name="inbox" size="26" /><strong>Satu Inbox</strong><span>Pesan baru & konteks kontak</span></div>
    <span class="tk-v2-service-flow__arrow" aria-hidden="true"><x-tk.icon name="arrow-right" size="22" /></span>
    <div class="tk-v2-service-flow__node"><x-tk.icon name="users" size="26" /><strong>Tim & tindak lanjut</strong><span>Agen, antrean, tiket & SLA</span></div>
    <span class="tk-v2-service-flow__arrow" aria-hidden="true"><x-tk.icon name="arrow-right" size="22" /></span>
    <div class="tk-v2-service-flow__node"><x-tk.icon name="chart-bar" size="26" /><strong>Evaluasi layanan</strong><span>Respons, penyelesaian & CSAT</span></div>
</div>
<ol class="tk-v2-setup tk-v2-setup--journey">
    @foreach ($steps as $step)
        <li><span class="tk-v2-setup__number">{{ '0'.$loop->iteration }}</span><h3>{{ $step['title'] }}</h3><p class="tk-v2-public-copy">{{ $step['description'] }}</p></li>
    @endforeach
</ol>
