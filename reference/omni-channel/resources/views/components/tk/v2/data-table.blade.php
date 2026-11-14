{{-- Dashboard adapter: attributes continue to belong to the native table. --}}
<x-tk.v2.data-grid-table :label="$attributes->get('aria-label', 'Tabel data')" :table-attributes="$attributes" class="tk-v2-data-table">
    @isset($kepala)
        <x-slot:kepala>{{ $kepala }}</x-slot:kepala>
    @endisset
    @isset($bodies)
        <x-slot:bodies>{{ $bodies }}</x-slot:bodies>
    @endisset
    {{ $slot }}
</x-tk.v2.data-grid-table>
