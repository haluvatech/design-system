@props(['label' => 'Aksi baris', 'responsive' => false])
<div {{ $attributes->class('tk-v2-row-action-menu') }} x-data="tkRowActionMenu(@js($responsive))" x-id="['row-actions']"
     x-on:click.outside="close()"
     x-on:focusout="if (!$el.contains($event.relatedTarget)) close()"
     x-on:keydown.escape="if (open) { $event.stopPropagation(); $event.preventDefault(); close(true); }"
     x-on:keydown.arrow-down="if (isPopup) { $event.preventDefault(); move(1); }" x-on:keydown.arrow-up="if (isPopup) { $event.preventDefault(); move(-1); }"
     x-on:resize.window="if (open) place()" x-on:scroll.window.capture="if (open) place()"
     x-on:tk-row-action-menu-open.window="if ($event.detail.id !== $id('row-actions')) close()"
     x-on:tk-modal-open.window="close()" x-on:livewire:navigating.document="close()">
    <button type="button" class="tk-v2-row-action tk-v2-row-action-menu__trigger" data-tone="neutral"
            x-show="isPopup" x-ref="trigger" aria-label="{{ $label }}" aria-expanded="false" x-bind:aria-expanded="open"
            x-bind:aria-controls="$id('row-actions')" x-on:click="toggle()">
        <span class="tk-v2-row-action-menu__caption">Aksi</span><x-tk.icon class="tk-v2-row-action-menu__chevron" name="chevron-down" size="16" /><x-tk.icon class="tk-v2-row-action-menu__ellipsis" name="ellipsis-horizontal" size="16" />
    </button>
    <div class="tk-v2-row-action-menu__panel" x-ref="panel" x-show="open || !isPopup" x-cloak x-bind:data-inline="!isPopup"
         role="group" aria-label="{{ $label }}" x-bind:id="$id('row-actions')"
         x-bind:style="isPopup ? { left: left + 'px', top: top + 'px', maxHeight: maxHeight + 'px' } : {}"
         x-on:click="if (isPopup && $event.target.closest('button,a')) close(true)">
        {{ $slot }}
    </div>
</div>
