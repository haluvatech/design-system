<span class="tk-v2-select-control">
    <select {{ $attributes->class(['tk-v2-input', 'tk-v2-select']) }}>{{ $slot }}</select>
    @unless($attributes->has('multiple'))
        <x-tk.icon name="chevron-down" size="14" class="tk-v2-select-control__chevron" aria-hidden="true" />
    @endunless
</span>
