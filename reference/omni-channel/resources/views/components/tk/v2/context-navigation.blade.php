@props(['groups', 'settings' => false])
<aside class="tk-v2 tk-v2-context" aria-label="{{ $settings ? 'Menu pengaturan' : 'Navigasi bagian' }}">
    <div class="tk-v2-context__heading"><span>{{ $settings ? 'Pengaturan' : ($groups[array_key_first($groups)]['label'] ?? 'Ruang kerja') }}</span><button type="button" class="tk-v2-button" data-size="lg" data-variant="ghost" x-on:click="$store.nav.toggle(); $nextTick(() => document.querySelector('[data-context-toggle]')?.focus())" aria-label="Sembunyikan panel bagian" title="Sembunyikan panel (Ctrl+B)"><x-tk.icon name="panel-left-close" size="16" /></button></div>
    <nav>
        @foreach($groups as $group)
            @if($settings)<p class="tk-v2-context__label">{{ $group['label'] }}</p>@endif
            @foreach($group['items'] as $item)
                <a href="{{ route($item['route'], $item['params']) }}" wire:navigate @if(\App\Support\AppNavigation::isActive($item)) aria-current="page" @endif>
                    <x-tk.icon :name="$item['icon']" size="16" /><span>{{ $item['label'] }}</span>
                </a>
            @endforeach
        @endforeach
    </nav>
</aside>
