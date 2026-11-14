{{-- Operational action adapter: preserves existing Livewire slots and semantic intent. --}}
@props(['variant' => null, 'size' => null, 'block' => false, 'ikon' => false, 'type' => 'button'])
@php
    $intent = match ($variant) { 'primary' => 'primary', 'ghost' => 'ghost', 'danger', 'destructive' => 'destructive', default => 'secondary' };
    $controlSize = $size === 'sm' ? 'sm' : 'lg';
    if ($ikon && ! filled($attributes->get('aria-label'))) throw new InvalidArgumentException('Icon actions require aria-label.');
@endphp
<button type="{{ $type }}" data-variant="{{ $intent }}" data-size="{{ $controlSize }}"
    {{ $attributes->class(['tk-v2-button', 'tk-v2-admin-btn', 'tk-v2-button--block' => $block, 'tk-v2-button--icon' => $ikon]) }}>{{ $slot }}</button>
