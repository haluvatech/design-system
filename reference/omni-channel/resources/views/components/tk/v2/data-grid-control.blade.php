@props(['label', 'icon', 'compact' => true, 'variant' => 'ghost'])
@php
    if (! filled($label) || ! filled($icon) || ! is_bool($compact)) {
        throw new InvalidArgumentException('Data Grid disclosure requires a label and icon.');
    }
@endphp
<div {{ $attributes->class(['tk-v2-data-grid-control']) }}
     x-data="{ open: false, left: 16, top: 16, maxHeight: 400,
         place() {
             const rect = $refs.trigger.getBoundingClientRect();
             const width = Math.min(336, window.innerWidth - 32);
             const below = window.innerHeight - rect.bottom - 24;
             const above = rect.top - 24;
             this.left = Math.max(16, Math.min(rect.right - width, window.innerWidth - width - 16));
             const useBelow = below >= Math.min(240, above);
             this.maxHeight = Math.max(40, useBelow ? below : above);
             this.top = useBelow ? rect.bottom + 8 : Math.max(16, rect.top - Math.min($refs.panel.scrollHeight, above) - 8);
         },
         toggle() {
             this.open = !this.open;
             if (this.open) {
                 $dispatch('tk-data-grid-control-open', { id: $id('grid-control') });
                 $nextTick(() => { this.place(); ($refs.panel.querySelector('input:not([disabled]),select:not([disabled]),textarea:not([disabled])') ?? $refs.panel.querySelector('button:not([disabled]),a[href]'))?.focus(); });
             }
         },
         close(returnFocus = false) { this.open = false; if (returnFocus) $refs.trigger.querySelector('button')?.focus(); }
     }"
     x-id="['grid-control']"
     x-on:click.outside="close()"
     x-on:focusout="if (!$el.contains($event.relatedTarget)) close()"
     x-on:keydown.escape.stop.prevent="if (open) close(true)"
     x-on:resize.window="if (open) place()"
     x-on:scroll.window.capture="if (open) place()"
     x-on:tk-data-grid-control-open.window="if ($event.detail.id !== $id('grid-control')) close()"
     x-on:tk-modal-open.window="if (open) close(true)">
    <span x-ref="trigger">
    <x-tk.v2.button :variant="$variant" size="lg" :icon="$icon" :aria-label="$label" :title="$label"
        x-on:click="toggle()" x-bind:aria-expanded="open ? 'true' : 'false'"
        x-bind:aria-controls="$id('grid-control')" aria-expanded="false">@unless ($compact){{ $label }}@endunless</x-tk.v2.button>
    </span>
    <div class="tk-v2-data-grid-control__panel" x-ref="panel" x-cloak x-show="open"
         x-bind:id="$id('grid-control')" role="region" aria-label="{{ $label }}"
         x-bind:style="{ left: left + 'px', top: top + 'px', maxHeight: maxHeight + 'px' }">
        <div class="tk-v2-data-grid-control__heading"><strong>{{ $label }}</strong><x-tk.v2.button variant="ghost" icon="x-mark" aria-label="Tutup panel" x-on:click="close(true)" /></div>
        {{ $slot }}
    </div>
</div>
