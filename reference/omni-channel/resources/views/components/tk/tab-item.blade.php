{{--
    Satu tombol tab di dalam <x-tk.tab> (#98).
--}}
@props(['aktif' => false])
<button type="button" role="tab"
        aria-selected="{{ $aktif ? 'true' : 'false' }}"
        {{ $attributes->class(['tk-tabs__item']) }}>{{ $slot }}</button>
