@props(['name' => null])
@php($productName = $name ?? config('marketing.product_name'))
<a class="tk-v2-public-brand" href="{{ route('landing') }}" aria-label="{{ $productName }} — beranda">
    <span class="tk-v2-public-brand__mark"><x-tk.v2.product-logo /></span>
    <span class="tk-v2-public-brand__name">
        @if ($productName === 'Haluva Omnichannel')
            <span>Haluva</span><small>Omnichannel</small>
        @else
            <span>{{ $productName }}</span>
        @endif
    </span>
</a>
