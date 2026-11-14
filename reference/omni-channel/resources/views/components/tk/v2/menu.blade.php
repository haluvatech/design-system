<div {{ $attributes->class('tk-v2-menu') }} x-data="{ buka: false }" x-on:click.outside="buka = false" x-on:keydown.escape="if (buka) { $event.stopPropagation(); buka = false; $refs.trigger?.querySelector('button')?.focus(); }" x-on:focusout="if (!$el.contains($event.relatedTarget)) buka = false">
    <div x-ref="trigger" x-on:click="buka = !buka" x-bind:aria-expanded="buka">{{ $pemicu }}</div>
    <div class="tk-v2-menu__panel" x-show="buka" x-cloak>{{ $slot }}</div>
</div>
