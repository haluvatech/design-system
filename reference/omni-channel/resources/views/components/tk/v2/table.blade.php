{{-- Compatibility adapter: attributes remain on the wrapper; paginator stays outside the scroll region. --}}
@props(['paginasi' => null, 'pageSize' => null, 'pageSizeModel' => null, 'pageSizeOptions' => [10, 25, 50, 100], 'paginationDisabled' => false])
<x-tk.v2.data-grid-table :label="$attributes->get('aria-label', 'Tabel data')" :paginasi="$paginasi" :page-size="$pageSize" :page-size-model="$pageSizeModel" :page-size-options="$pageSizeOptions" :pagination-disabled="$paginationDisabled" {{ $attributes->except('aria-label') }}>
    @isset($kepala)
        <x-slot:kepala>{{ $kepala }}</x-slot:kepala>
    @endisset
    @isset($bodies)
        <x-slot:bodies>{{ $bodies }}</x-slot:bodies>
    @endisset
    {{ $slot }}
</x-tk.v2.data-grid-table>
