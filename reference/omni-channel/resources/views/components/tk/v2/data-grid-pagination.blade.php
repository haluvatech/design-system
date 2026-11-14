@props(['paginator', 'pageSize' => null, 'pageSizeModel' => null, 'pageSizeOptions' => [10, 25, 50, 100], 'disabled' => false])
@php
    if (! is_bool($disabled)) {
        throw new InvalidArgumentException('Pagination disabled state must be boolean.');
    }
    if (! is_array($pageSizeOptions) || ! array_is_list($pageSizeOptions) || $pageSizeOptions === []
        || count($pageSizeOptions) !== count(array_unique($pageSizeOptions))
        || array_filter($pageSizeOptions, fn ($size) => ! is_int($size) || $size < 1 || $size > 1000) !== []) {
        throw new InvalidArgumentException('Page size options must be unique positive integers up to 1000.');
    }
    $lengthAware = $paginator instanceof \Illuminate\Contracts\Pagination\LengthAwarePaginator;
    $cursorBased = $paginator instanceof \Illuminate\Contracts\Pagination\CursorPaginator;
    if (! $lengthAware && ! $cursorBased && ! $paginator instanceof \Illuminate\Contracts\Pagination\Paginator) {
        throw new InvalidArgumentException('Data Grid pagination requires a native paginator.');
    }
    if (($pageSize === null) !== ($pageSizeModel === null)
        || ($pageSizeModel !== null && (! is_string($pageSizeModel) || ! preg_match('/^[a-zA-Z_][a-zA-Z0-9_]*$/', $pageSizeModel)))
        || ($pageSize !== null && ! in_array(filter_var($pageSize, FILTER_VALIDATE_INT), $pageSizeOptions, true))) {
        throw new InvalidArgumentException('Page size requires an allowed size and a safe Livewire model identifier.');
    }
    $pageName = $cursorBased ? $paginator->getCursorName() : $paginator->getPageName();
    if (! preg_match('/^[a-zA-Z_][a-zA-Z0-9_]*$/', $pageName)) {
        throw new InvalidArgumentException('Pagination requires a safe page identifier.');
    }
    $previousAction = $cursorBased
        ? "setPage('".($paginator->previousCursor()?->encode() ?? '')."', '".$pageName."')"
        : "previousPage('".$pageName."')";
    $nextAction = $cursorBased
        ? "setPage('".($paginator->nextCursor()?->encode() ?? '')."', '".$pageName."')"
        : "nextPage('".$pageName."')";
    $pages = [];
    if ($lengthAware) {
        $last = $paginator->lastPage();
        $current = $paginator->currentPage();
        $pages = $last <= 5 ? range(1, $last) : array_values(array_unique(array_filter([1, $current - 1, $current, $current + 1, $last], fn ($page) => $page >= 1 && $page <= $last)));
        sort($pages);
    }
@endphp
<div {{ $attributes->class(['tk-v2-data-grid-pagination']) }}>
    <span class="tk-v2-data-grid-pagination__summary">
        @if ($lengthAware)
            Menampilkan {{ $paginator->firstItem() ?? 0 }}–{{ $paginator->lastItem() ?? 0 }} dari {{ number_format($paginator->total(), 0, ',', '.') }} data
        @elseif ($cursorBased)
            Menampilkan {{ $paginator->count() }} data
        @else
            Menampilkan {{ $paginator->firstItem() ?? 0 }}–{{ $paginator->lastItem() ?? 0 }} data
        @endif
    </span>
    @if ($pageSizeModel !== null)
        <label class="tk-v2-data-grid-pagination__size">
            <span>Baris per halaman</span>
            <x-tk.v2.native-select :wire:model.live="$disabled ? null : $pageSizeModel" :disabled="$disabled" aria-label="Baris per halaman">
                @foreach ($pageSizeOptions as $size)
                    <option value="{{ $size }}" @selected((int) $pageSize === $size)>{{ $size }}</option>
                @endforeach
            </x-tk.v2.native-select>
        </label>
    @endif
    @if ($lengthAware || $paginator->hasPages())
        <nav class="tk-v2-data-grid-pagination__pages" aria-label="Navigasi halaman">
            <x-tk.v2.button variant="ghost" icon="chevron-left" aria-label="Halaman sebelumnya" :disabled="$disabled || $paginator->onFirstPage()"
                :wire:click="$disabled ? null : $previousAction" :wire:loading.attr="$disabled ? null : 'disabled'" />
            @foreach ($pages as $index => $page)
                @php($pageAction = "gotoPage(".$page.", '".$pageName."')")
                @if ($index > 0 && $page > $pages[$index - 1] + 1)
                    <span class="tk-v2-data-grid-pagination__ellipsis" aria-hidden="true">…</span>
                @endif
                <x-tk.v2.button :variant="$page === $paginator->currentPage() ? 'secondary' : 'ghost'"
                    class="tk-v2-data-grid-pagination__page" :aria-label="'Halaman '.$page"
                    :aria-current="$page === $paginator->currentPage() ? 'page' : null"
                    :disabled="$disabled" :wire:click="$disabled ? null : $pageAction" :wire:loading.attr="$disabled ? null : 'disabled'">{{ $page }}</x-tk.v2.button>
            @endforeach
            <x-tk.v2.button variant="ghost" icon="chevron-right" aria-label="Halaman berikutnya" :disabled="$disabled || ! $paginator->hasMorePages()"
                :wire:click="$disabled ? null : $nextAction" :wire:loading.attr="$disabled ? null : 'disabled'" />
        </nav>
    @endif
</div>
