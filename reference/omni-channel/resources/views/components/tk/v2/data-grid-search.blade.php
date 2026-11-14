@props(['label' => 'Cari data', 'name' => 'search'])
<div class="tk-v2-data-grid-search">
    <x-tk.v2.input :label="$label" :name="$name" type="search" icon="magnifying-glass" {{ $attributes }} />
</div>
