@props(['unreadCount' => 0, 'titleId' => 'notification-center-title'])
<section {{ $attributes->class('tk-v2-notifications') }} role="dialog" aria-modal="false" aria-labelledby="{{ $titleId }}">
    <header class="tk-v2-notifications__header">
        <div><h2 id="{{ $titleId }}">Notifikasi <span class="tk-v2-notifications__count">{{ $unreadCount }}</span></h2>
            <p aria-live="polite">{{ $unreadCount ? $unreadCount.' pembaruan belum dibaca' : 'Semua pembaruan sudah dibaca' }}</p></div>
        {{ $close ?? '' }}
    </header>
    <div class="tk-v2-notifications__toolbar">{{ $controls ?? '' }}</div>
    <div class="tk-v2-notifications__list" aria-label="Daftar notifikasi" aria-busy="false" wire:loading.attr="aria-busy">{{ $slot }}</div>
    <footer class="tk-v2-notifications__footer">{{ $footer ?? '' }}</footer>
</section>
