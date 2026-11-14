@props(['eyebrow', 'title', 'description' => null, 'id' => null])
<div {{ $attributes->class('tk-v2-section-intro') }}>
    <p class="tk-v2-eyebrow">{{ $eyebrow }}</p>
    <h2 @if ($id) id="{{ $id }}" @endif>{{ $title }}</h2>
    @if ($description)<p class="tk-v2-public-copy">{{ $description }}</p>@endif
</div>
