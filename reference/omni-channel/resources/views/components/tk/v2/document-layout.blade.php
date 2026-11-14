@props(['label' => 'Di halaman ini'])
<div {{ $attributes->class('tk-v2-container tk-v2-document') }}>
    <aside class="tk-v2-document__aside">
        <details class="tk-v2-document__navigation" data-document-nav open>
            <summary>{{ $label }}<x-tk.icon name="chevron-down" size="16" /></summary>
            <nav aria-label="{{ $label }}">{{ $navigation }}</nav>
            @isset($support)<div class="tk-v2-document__support">{{ $support }}</div>@endisset
        </details>
    </aside>
    <article class="tk-v2-prose">{{ $slot }}</article>
</div>
