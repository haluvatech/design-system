{{-- Presentation only. The application owns its button, permissions and actions. --}}
@props(['name', 'preview', 'time', 'channel', 'pinned' => false, 'unread' => 0])
@php
    $channelKey = match ($channel['mark'] ?? '') {
        'WA' => 'whatsapp', 'IG' => 'instagram', 'FB' => 'messenger',
        'TG' => 'telegram', '@' => 'email', 'TT' => 'tiktok', 'TH' => 'threads', 'X' => 'x', default => 'chat',
    };
@endphp
<span class="tk-v2-conversation-avatar" role="img" aria-label="{{ $name }} · {{ $channel['label'] ?? $channelKey }}">
    <span class="tk-v2-inbox-avatar tk-v2-inbox-convo__kanal" aria-hidden="true" style="--tk-mark: {{ $channel['color'] }}">{{ mb_strtoupper(mb_substr($name, 0, 1)) }}</span>
    <span class="tk-v2-conversation-avatar__source" data-channel="{{ $channelKey }}" style="background: {{ $channel['color'] }}" aria-hidden="true"><x-tk.channel-icon :channel="$channelKey" size="12" solid /></span>
</span>
<span class="tk-v2-inbox-convo__body">
    <span class="tk-v2-inbox-convo__row">
        <span class="tk-v2-inbox-convo__name">{{ $name }}</span>
        @if ($pinned)
            <x-tk.icon name="bookmark" size="12" class="tk-v2-inbox-convo__pin" aria-hidden="true" />
            <span class="tk-v2-inbox-visually-hidden">Disematkan</span>
        @endif
        <span class="tk-v2-inbox-convo__time">{{ $time }}</span>
    </span>
    <span class="tk-v2-inbox-convo__row">
        <span class="tk-v2-inbox-convo__preview">{{ \Illuminate\Support\Str::limit($preview, 80) }}</span>
        @if ($unread > 0)
            <span class="tk-v2-inbox-convo__unread">{{ $unread > 99 ? '99+' : $unread }}<span class="tk-v2-inbox-visually-hidden">pesan belum dibaca</span></span>
        @endif
    </span>
    <span class="tk-v2-inbox-convo__status">{{ $status ?? '' }}</span>
    {{ $labels ?? '' }}
</span>
