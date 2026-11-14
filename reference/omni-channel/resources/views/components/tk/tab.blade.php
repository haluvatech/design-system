{{--
    Wadah tab .tk-tabs (#98) — isi dengan <x-tk.tab-item>.
    garisBawah: gaya tab bergaris bawah (panel kanan inbox) alih-alih pil.
    <x-tk.tab>
        <x-tk.tab-item :aktif="$tab === 'a'" wire:click="$set('tab', 'a')">A</x-tk.tab-item>
    </x-tk.tab>
--}}
@props(['garisBawah' => false])
<div {{ $attributes->class(['tk-tabs', 'tk-tabs--underline' => $garisBawah]) }} role="tablist">
    {{ $slot }}
</div>
