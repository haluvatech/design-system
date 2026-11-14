@props(['plans', 'trialDays', 'defaultBilling' => 'monthly'])
@php
    if (! in_array($defaultBilling, ['monthly', 'yearly'], true)) throw new InvalidArgumentException('Invalid default pricing billing period.');
    $discount = (int) config('subscription.annual_discount_percent', 0);
    $annual = $discount > 0 && $discount < 100 && $plans->contains(fn ($plan) => ! $plan->contact_sales);
    $billing = $annual ? $defaultBilling : 'monthly';
@endphp
<div {{ $attributes->class('tk-v2-pricing-plans') }} data-pricing-plans data-billing="{{ $billing }}">
    @if ($annual)
        <div class="tk-v2-pricing-plans__billing" data-billing-controls hidden>
            <div class="tk-v2-pricing-plans__switch" role="group" aria-label="Periode tagihan">
                <button type="button" data-billing-option="monthly" aria-pressed="{{ $billing === 'monthly' ? 'true' : 'false' }}">Bulanan</button>
                <button type="button" data-billing-option="yearly" aria-pressed="{{ $billing === 'yearly' ? 'true' : 'false' }}">Tahunan <span class="tk-v2-pricing-plans__saving">Hemat {{ $discount }}%</span></button>
            </div>
        </div>
        <p class="tk-v2-pricing-plans__billing-note" data-billing-content="yearly" @if ($billing !== 'yearly') hidden @endif>Harga setara per bulan. Tagihan tahunan diproses melalui penawaran.</p>
    @endif
    <div class="tk-v2-pricing-plans__grid">
        @foreach ($plans as $plan)
            <x-tk.v2.marketing-plan :plan="$plan" :trial-days="$trialDays" :featured="$plan->key === 'pro'" :billing="$billing" :annual-discount="$annual ? $discount : 0" />
        @endforeach
    </div>
    <p class="tk-v2-pricing-plans__footnote" data-billing-status role="status" aria-live="polite" aria-atomic="true">{{ $billing === 'yearly' ? 'Menampilkan harga tahunan.' : 'Menampilkan harga bulanan.' }}</p>
</div>
