@props(['label'])
<details {{ $attributes->class('tk-v2-disclosure') }} x-data
         x-on:keydown.escape.prevent.stop="$el.open = false; $el.querySelector('summary').focus()"
         x-on:click.outside="$el.open = false">
    <summary class="tk-v2-disclosure__trigger">{{ $label }}</summary>
    <div class="tk-v2-disclosure__content">{{ $slot }}</div>
</details>
