@props(['title', 'body' => '', 'time' => '', 'timeTitle' => null, 'icon' => 'bell', 'read' => false, 'href' => null])
<article {{ $attributes->except(['wire:click.prevent', 'wire:loading.attr', 'wire:target'])->class(['tk-v2-notification', 'tk-v2-notification--unread' => ! $read]) }}>
@if($href)
    <a href="{{ $href }}" class="tk-v2-notification__summary" {{ $attributes->only(['wire:click.prevent', 'wire:loading.attr', 'wire:target']) }}>
@else
<details>
    <summary class="tk-v2-notification__summary">
@endif
        <span class="tk-v2-notification__icon" data-tone="{{ match($icon) { 'exclamation-triangle' => 'warning', 'check-circle' => 'success', default => 'neutral' } }}"><x-tk.icon :name="$icon" size="20" /></span>
        <span class="tk-v2-notification__text"><span class="tk-v2-notification__title"><span class="tk-v2-notification__label">{{ $title }}</span></span>
            @if($body !== '')<span class="tk-v2-notification__preview">{{ $body }}</span>@endif
            <span class="tk-v2-notification__state">@unless($read)<span class="tk-v2-notification__dot" aria-hidden="true"></span>@endunless{{ $read ? 'Sudah dibaca' : 'Belum dibaca' }}</span>
        </span>
        <span class="tk-v2-notification__time" title="{{ $timeTitle ?? $time }}">{{ $time }}</span>
@if($href)
    </a>
@else
    </summary>
    <div class="tk-v2-notification__details">
        @if($body !== '')<p>{{ $body }}</p>@endif
    </div>
</details>
@endif
    @if(trim((string) $slot) !== '')<div class="tk-v2-notification__actions">{{ $slot }}</div>@endif
</article>
