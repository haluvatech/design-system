@props(['label' => 'Tabel data', 'tableAttributes' => new \Illuminate\View\ComponentAttributeBag, 'paginasi' => null, 'pageSize' => null, 'pageSizeModel' => null, 'pageSizeOptions' => [10, 25, 50, 100], 'paginationDisabled' => false])
<div {{ $attributes->class(['tk-v2-admin-tabel-wadah', 'tk-v2-data-grid-table']) }}>
    <div class="tk-v2-admin-tabel-gulir tk-v2-data-grid-table__scroll" tabindex="0" role="region" aria-label="{{ $label }}">
        <table {{ $tableAttributes->class(['tk-v2-admin-tabel'])->merge(['aria-label' => $label]) }}>
            @isset($kepala)
                <thead><tr>{{ $kepala }}</tr></thead>
            @endisset
            @isset($bodies)
                {{ $bodies }}
            @else
                <tbody>{{ $slot }}</tbody>
            @endisset
        </table>
    </div>
    @if ($paginasi)
        <div class="tk-v2-admin-tabel__kaki tk-v2-data-grid__footer"><x-tk.v2.data-grid-pagination :paginator="$paginasi" :page-size="$pageSize" :page-size-model="$pageSizeModel" :page-size-options="$pageSizeOptions" :disabled="$paginationDisabled" /></div>
    @endif
</div>
