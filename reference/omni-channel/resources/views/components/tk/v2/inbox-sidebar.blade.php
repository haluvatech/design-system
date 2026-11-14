@props(['title' => 'Inbox'])
<nav {{ $attributes->class('tk-v2-inbox-col tk-v2-inbox-inbox-nav') }} aria-label="Navigasi inbox">
    <div class="tk-v2-inbox-inbox-nav__atas"><h2 class="tk-v2-inbox-inbox-nav__judul">{{ $title }}</h2>
        <x-tk.v2.button variant="ghost" size="md" icon="panel-left-close" aria-label="Sembunyikan navigasi" x-on:click="$store.nav.toggle()" />
    </div>
    {{ $slot }}
</nav>
