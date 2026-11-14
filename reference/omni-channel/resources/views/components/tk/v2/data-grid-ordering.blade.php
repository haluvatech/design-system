@props(['fields', 'current', 'direction' => 'asc', 'disabled' => false])
@php
    if (! is_bool($disabled) || ! is_array($fields) || $fields === [] || ! is_string($current) || ! array_key_exists($current, $fields) || ! in_array($direction, ['asc', 'desc'], true)) {
        throw new InvalidArgumentException('Data Grid ordering requires supported fields, a current field and asc/desc direction.');
    }
    foreach ($fields as $field => $fieldLabel) {
        if (! is_string($field) || ! preg_match('/^[a-zA-Z_][a-zA-Z0-9_]*$/', $field) || ! is_string($fieldLabel) || ! filled($fieldLabel)) {
            throw new InvalidArgumentException('Data Grid ordering fields require safe identifiers and non-empty labels.');
        }
    }
@endphp
<div {{ $attributes->class(['tk-v2-data-grid-ordering']) }} role="group" aria-label="Kolom pengurutan">
    @foreach ($fields as $field => $fieldLabel)
        @php($active = $current === $field)
        <button type="button" class="tk-v2-data-grid-ordering__option"
                @disabled($disabled)
                @if (! $disabled) wire:click="sortBy('{{ $field }}')" @endif
                aria-pressed="{{ $active ? 'true' : 'false' }}"
                aria-label="Urutkan menurut {{ $fieldLabel }}{{ $active ? ', saat ini '.($direction === 'asc' ? 'menaik; pilih untuk menurun' : 'menurun; pilih untuk menaik') : '' }}">
            <span>{{ $fieldLabel }}</span>
            @if ($active)
                <span>{{ $direction === 'asc' ? 'Menaik' : 'Menurun' }}</span>
                <x-tk.icon name="arrow-up" size="14" :class="$direction === 'desc' ? 'tk-v2-data-grid-ordering__direction--desc' : null" />
            @else
                <x-tk.icon name="chevron-up-down" size="14" />
            @endif
        </button>
    @endforeach
    <p class="tk-v2-data-grid-ordering__hint">Pilih kolom aktif untuk membalik urutan.</p>
</div>
