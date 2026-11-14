{{--
    Wadah tab .tk-v2-admin-tabs (#98) — isi dengan <x-tk.v2.tab-item>.
    Segmented tabs shared across pages; garisBawah is a deprecated compatibility prop.
    <x-tk.v2.tab>
        <x-tk.v2.tab-item :aktif="$tab === 'a'" wire:click="$set('tab', 'a')">A</x-tk.v2.tab-item>
    </x-tk.v2.tab>
--}}
@props(['garisBawah' => false])
<div {{ $attributes->class(['tk-v2-admin-tabs']) }} role="tablist" x-data x-init="$nextTick(() => {
    const tabs = [...$el.querySelectorAll('[role=tab]:not([disabled])')];
    const active = tabs.find(tab => tab.getAttribute('aria-selected') === 'true') ?? tabs[0];
    tabs.forEach(tab => tab.tabIndex = tab === active ? 0 : -1);
})" x-on:keydown="
    if (['ArrowLeft','ArrowRight','Home','End'].includes($event.key)) {
        const tabs = [...$el.querySelectorAll('[role=tab]:not([disabled])')];
        const current = tabs.indexOf(document.activeElement);
        const next = $event.key === 'Home' ? 0 : $event.key === 'End' ? tabs.length - 1 : (current + ($event.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length;
        if (tabs[next]) { $event.preventDefault(); tabs[next].focus(); tabs[next].click(); }
    }">
    {{ $slot }}
</div>
