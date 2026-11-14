@props(['icon', 'tone' => 'neutral', 'href' => null, 'type' => 'button', 'disabled' => false])
@php
    if (! filled($icon) || ! in_array($tone, ['neutral', 'info', 'success', 'warning', 'danger'], true)) {
        throw new InvalidArgumentException('Row actions require an icon and a supported semantic tone.');
    }
    if (trim(strip_tags((string) $slot)) === '') {
        throw new InvalidArgumentException('Row actions require a visible label.');
    }
    if (! is_bool($disabled) || ! in_array($type, ['button', 'submit', 'reset'], true)) {
        throw new InvalidArgumentException('Invalid row action type or disabled state.');
    }
    if ($href !== null && $disabled) {
        throw new InvalidArgumentException('Render unavailable navigation as text rather than a disabled row link.');
    }
    $actionLabel = trim(preg_replace('/\s+/u', ' ', strip_tags((string) $slot)));
@endphp
@if ($href !== null)
    <a href="{{ $href }}" data-tone="{{ $tone }}" {{ $attributes->merge(['aria-label' => $actionLabel, 'title' => $actionLabel])->class('tk-v2-row-action') }}>
        <x-tk.icon :name="$icon" size="16" /><span class="tk-v2-row-action__label">{{ $slot }}</span>
    </a>
@else
    <button type="{{ $type }}" data-tone="{{ $tone }}" @disabled($disabled) {{ $attributes->merge(['aria-label' => $actionLabel, 'title' => $actionLabel])->class('tk-v2-row-action') }}>
        <x-tk.icon :name="$icon" size="16" /><span class="tk-v2-row-action__label">{{ $slot }}</span>
    </button>
@endif
