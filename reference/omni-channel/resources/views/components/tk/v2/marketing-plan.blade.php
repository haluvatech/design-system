@props(['plan', 'trialDays', 'featured' => false, 'billing' => 'monthly', 'annualDiscount' => 0])
@php
    if (! in_array($billing, ['monthly', 'yearly'], true)) throw new InvalidArgumentException('Invalid pricing billing period.');
    $annual = $annualDiscount > 0 && $annualDiscount < 100 && ! $plan->contact_sales;
    $trial = (bool) config('signup.enabled') && ! $plan->contact_sales;
    $monthlyHref = $trial ? route('signup', ['paket' => $plan->key]) : route('quote', ['paket' => $plan->key]);
    $quoteHref = route('quote', ['paket' => $plan->key]);
    $yearlyHref = $trial ? route('signup', ['paket' => $plan->key, 'siklus' => 'tahunan']) : $quoteHref;
    $rp = fn (int $amount) => 'Rp'.number_format($amount, 0, ',', '.');
    $annualTotal = intdiv($plan->price_monthly * 12 * (100 - $annualDiscount), 100);
    $tax = config('subscription.pkp') ? 'belum termasuk PPN' : 'harga final, tanpa PPN';
    $channels = ['whatsapp' => 'WhatsApp Business', 'instagram' => 'Instagram', 'messenger' => 'Messenger', 'telegram' => 'Telegram', 'email' => 'Email', 'chat' => 'Live chat'];
@endphp
<article {{ $attributes->class(['tk-v2-pricing-plan', 'tk-v2-pricing-plan--featured' => $featured]) }}>
    <div class="tk-v2-pricing-plan__heading">
        <h3>{{ $plan->name }}</h3>
        @if ($featured)<span class="tk-v2-pricing-plan__badge">Untuk tim bertumbuh</span>@endif
    </div>
    <div class="tk-v2-pricing-plan__cost">
        @if ($plan->contact_sales)
            <p class="tk-v2-pricing-plan__caption">Mulai dari</p>
            <p class="tk-v2-pricing-plan__price">{{ $rp($plan->price_monthly) }}<span>/bulan</span></p>
            <p class="tk-v2-pricing-plan__caption">Penawaran sesuai kebutuhan organisasi</p>
        @else
            <div @if ($annual) data-billing-content="monthly" @endif @if ($annual && $billing === 'yearly') hidden @endif>
                <p class="tk-v2-pricing-plan__price">{{ $rp($plan->price_monthly) }}<span>/bulan</span></p>
                <p class="tk-v2-pricing-plan__caption">Ditagihkan bulanan · {{ $tax }}</p>
            </div>
            @if ($annual)
                <div data-billing-content="yearly" @if ($billing !== 'yearly') hidden @endif>
                    <p class="tk-v2-pricing-plan__price">{{ $rp(intdiv($annualTotal, 12)) }}<span>/bulan</span></p>
                    <p class="tk-v2-pricing-plan__caption">{{ $rp($annualTotal) }}/tahun · {{ $tax }}</p>
                </div>
            @endif
        @endif
    </div>
    <dl class="tk-v2-pricing-plan__limits">
        <div><dt><x-tk.icon name="users" size="16" />Agen</dt><dd>{{ $plan->max_agents === null ? 'Tanpa batas' : number_format($plan->max_agents, 0, ',', '.') }}</dd></div>
        <div><dt><x-tk.icon name="link" size="16" />Kanal tersambung</dt><dd>{{ $plan->max_channels === null ? 'Semua kanal' : number_format($plan->max_channels, 0, ',', '.') }}</dd></div>
        @if ($plan->max_conversations !== null)<div><dt><x-tk.icon name="chat-bubble-left-right" size="16" />Percakapan per bulan</dt><dd>{{ number_format($plan->max_conversations, 0, ',', '.') }}</dd></div>@endif
        <div><dt><x-tk.icon name="chat-bubble-left-right" size="16" />Biaya per percakapan</dt><dd>{{ $plan->overage_per_conversation > 0 ? $rp($plan->overage_per_conversation) : 'Tidak ada' }}</dd></div>
    </dl>
    <div class="tk-v2-pricing-plan__actions">
        <div @if ($annual) data-billing-content="monthly" @endif @if ($annual && $billing === 'yearly') hidden @endif>
            <x-tk.v2.action-link :href="$monthlyHref" variant="primary">{{ $trial ? 'Coba gratis '.$trialDays.' hari' : 'Minta penawaran' }}</x-tk.v2.action-link>
        </div>
        @if ($annual)
            <div data-billing-content="yearly" @if ($billing !== 'yearly') hidden @endif>
                <x-tk.v2.action-link :href="$yearlyHref" variant="primary">{{ $trial ? 'Coba gratis '.$trialDays.' hari' : 'Minta penawaran tahunan' }}</x-tk.v2.action-link>
            </div>
        @endif
    </div>
    <details class="tk-v2-pricing-plan__details" open>
        <summary><span class="tk-v2-pricing-plan__show">Lihat rincian</span><span class="tk-v2-pricing-plan__hide">Sembunyikan rincian</span><x-tk.icon name="chevron-down" size="14" /></summary>
        <div class="tk-v2-pricing-plan__detail-body">
            <div class="tk-v2-pricing-plan__integration-heading"><h4>Kanal yang didukung</h4><span>Sesuai kuota paket</span></div>
            <ul class="tk-v2-pricing-plan__channels" aria-label="Pilihan integrasi kanal">
                @foreach ($channels as $channel => $label)
                    <li><span role="img" aria-label="{{ $label }}" title="{{ $label }}" class="tk-v2-pricing-plan__channel" data-channel="{{ $channel }}"><x-tk.channel-icon :channel="$channel" size="18" /></span></li>
                @endforeach
            </ul>
            <ul class="tk-v2-pricing-plan__features">
                <li><x-tk.icon name="check" size="15" /><span>Satu workspace organisasi</span></li>
                <li><x-tk.icon name="check" size="15" /><span>Inbox dan penanganan tiket</span></li>
                <li><x-tk.icon name="check" size="15" /><span>Penugasan dan riwayat layanan</span></li>
                <li><x-tk.icon name="check" size="15" /><span>Analitik layanan</span></li>
                <li @class(['tk-v2-pricing-plan__addon' => $plan->max_custom_domains === 0])><x-tk.icon :name="$plan->max_custom_domains === 0 ? 'minus' : 'check'" size="15" /><span>{{ $plan->max_custom_domains === null ? 'Domain khusus tanpa batas' : ($plan->max_custom_domains > 0 ? $plan->max_custom_domains.' domain khusus' : 'Domain khusus tidak termasuk') }}</span></li>
            </ul>
            @if ($plan->additional_agent_price > 0)<p class="tk-v2-pricing-plan__caption">Tambahan agen {{ $rp($plan->additional_agent_price) }}/agen/bulan melalui penawaran (tanpa diskon tahunan).</p>@endif
            @if ($plan->description)<p class="tk-v2-pricing-plan__description">{{ $plan->description }}</p>@endif
        </div>
    </details>
</article>
