{{--
    Satu tombol tab di dalam <x-tk.v2.tab> (#98).
--}}
@props(['aktif' => false])
<button type="button" role="tab"
        aria-selected="{{ $aktif ? 'true' : 'false' }}" tabindex="{{ $aktif ? '0' : '-1' }}"
        {{ $attributes->class(['tk-v2-admin-tabs__item']) }}>{{ $slot }}</button>
