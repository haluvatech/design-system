@props(['label', 'busy' => false])
@php
    if (! filled($label) || ! is_bool($busy)) {
        throw new InvalidArgumentException('Data Grid requires a non-empty label and boolean busy state.');
    }
    $hasOrdering = isset($ordering) && $ordering->hasActualContent();
    $hasSelection = isset($selection) && $selection->hasActualContent();
    $hasTabs = isset($tabs) && $tabs->hasActualContent();
    $hasSearch = isset($search) && $search->hasActualContent();
    $hasFilters = isset($filters) && $filters->hasActualContent();
    $hasActions = isset($actions) && $actions->hasActualContent();
@endphp
<section {{ $attributes->class(['tk-v2-data-grid', 'tk-v2-data-grid--selected' => $hasSelection]) }} aria-label="{{ $label }}" aria-busy="{{ $busy ? 'true' : 'false' }}">
    <header class="tk-v2-data-grid__header">
        @if ($hasTabs)
            <div class="tk-v2-data-grid__tabs">{{ $tabs }}</div>
        @else
            <span class="tk-v2-data-grid__label">{{ $label }}</span>
        @endif
        @if ($hasOrdering || $hasSearch || $hasFilters || $hasActions)
        <x-tk.v2.data-grid-toolbar>
            @if ($hasOrdering)
                <x-tk.v2.data-grid-control label="Urutkan data" icon="chevron-up-down">{{ $ordering }}</x-tk.v2.data-grid-control>
            @endif
            @if ($hasFilters)
                <x-tk.v2.data-grid-control label="Filter data" icon="funnel"><x-tk.v2.data-grid-filters>{{ $filters }}</x-tk.v2.data-grid-filters></x-tk.v2.data-grid-control>
            @endif
            @if ($hasSearch)
                <x-tk.v2.data-grid-control label="Cari data" icon="magnifying-glass"><div class="tk-v2-data-grid__search">{{ $search }}</div></x-tk.v2.data-grid-control>
            @endif
            @if ($hasActions)
                <div class="tk-v2-data-grid__actions">{{ $actions }}</div>
            @endif
        </x-tk.v2.data-grid-toolbar>
        @endif
    </header>
    @if (isset($activeFilters) && $activeFilters->hasActualContent())
        <div class="tk-v2-data-grid__active-filters">{{ $activeFilters }}</div>
    @endif
    @if ($hasSelection)
        <div class="tk-v2-data-grid__selection">{{ $selection }}</div>
    @endif
    @if (isset($summary) && $summary->hasActualContent())
        <div class="tk-v2-data-grid__summary">{{ $summary }}</div>
    @endif
    {{ $slot }}
    @if (isset($footer) && $footer->hasActualContent())
        <div class="tk-v2-data-grid__footer">{{ $footer }}</div>
    @endif
</section>
