@props(['kind' => 'empty', 'title', 'description' => null])
@php
    if (! in_array($kind, ['empty', 'no-results', 'loading', 'error'], true) || ! filled($title)) {
        throw new InvalidArgumentException('Data Grid state requires a supported kind and title.');
    }
@endphp
<div {{ $attributes->class(['tk-v2-data-grid-state']) }} @if ($kind === 'loading') role="status" @elseif ($kind === 'error') role="alert" @endif>
    <x-tk.icon :name="match($kind) { 'error' => 'exclamation-triangle', 'loading' => 'arrow-path', 'no-results' => 'magnifying-glass', default => 'inbox' }" size="24" />
    <strong>{{ $title }}</strong>
    @if ($description)<p>{{ $description }}</p>
    @endif
    {{ $slot }}
</div>
