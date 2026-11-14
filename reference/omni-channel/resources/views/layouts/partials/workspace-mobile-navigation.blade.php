<aside class="tk-v2 tk-v2-mobile-navigation" x-show="navBuka" x-cloak
       x-data="tkMobileNavigation('{{ $tkSeksi ? 'settings' : (request()->routeIs('app.inbox') ? 'inbox' : 'main') }}')"
       x-trap.inert.noscroll="navBuka" role="dialog" aria-modal="true" aria-label="Menu navigasi lengkap"
       x-on:click="if ($event.target.closest('a')) navBuka = false">
    <div class="tk-v2-mobile-navigation__heading">
        <x-tk.v2.workspace-brand />
        <x-tk.v2.button icon="x-mark" variant="ghost" aria-label="Tutup menu navigasi" x-on:click="navBuka = false" />
    </div>
    <div class="tk-v2-mobile-navigation__level" x-show="section !== 'main'" x-cloak>
        <button type="button" class="tk-v2-button" data-variant="ghost" data-size="lg" x-ref="back" x-on:click="show('main')"><x-tk.icon name="arrow-left" size="16" /><span>Kembali ke menu utama</span></button>
        <h2>@if(count($mobileSettingsGroups))<span x-show="section === 'settings'">Pengaturan</span>@endif<span x-show="section === 'inbox'">Inbox</span></h2>
    </div>
    <div class="tk-v2-mobile-navigation__body" x-ref="body">
        @if(count($mobileSettingsGroups))
            <nav x-show="section === 'settings'" x-cloak aria-label="Submenu Pengaturan">
                @foreach($mobileSettingsGroups as $group)
                    <p class="tk-v2-context__label">{{ $group['label'] }}</p>
                    @foreach($group['items'] as $item)
                        <a href="{{ route($item['route'], $item['params']) }}" wire:navigate @if(\App\Support\AppNavigation::isActive($item)) aria-current="page" @endif><x-tk.icon :name="$item['icon']" size="16" />{{ $item['label'] }}</a>
                    @endforeach
                @endforeach
            </nav>
        @endif
        <nav x-show="section === 'inbox'" x-cloak aria-label="Kategori Inbox">
            @foreach(\App\Livewire\Inbox::SEGMENTS as $key => $label)
                @php($inboxQuery = request()->routeIs('app.inbox') ? request()->except(['open', 'tampilan']) : [])
                <a href="{{ route('app.inbox', array_merge($inboxQuery, ['tab' => $key])) }}" wire:navigate
                   @if(request()->routeIs('app.inbox') && request('tab', 'queue') === $key && !request('tampilan')) aria-current="page" @endif>{{ $label }}</a>
            @endforeach
            @if(request()->routeIs('app.inbox'))
                <x-tk.v2.button variant="ghost" x-on:click="navBuka = false; $dispatch('tk-inbox-mobile-views')">Tampilan kustom</x-tk.v2.button>
            @endif
        </nav>
        <nav class="tk-v2-mobile-navigation__links" x-show="section === 'main'" aria-label="Tujuan utama">
            <a href="{{ route('app.dashboard') }}" wire:navigate @if(request()->routeIs('app.dashboard')) aria-current="page" @endif><x-tk.icon name="home" size="18" />Dashboard</a>
            @foreach($shellGroups as $group)
                @foreach($group['items'] as $item)
                    @continue($item['route'] === 'app.dashboard')
                    @if($item['icon'] === 'cog-6-tooth')
                        <button type="button" class="tk-v2-mobile-navigation__entry" x-ref="settingsEntry" x-on:click="show('settings')"><x-tk.icon :name="$item['icon']" size="18" /><span>{{ $item['label'] }}</span><x-tk.icon name="chevron-right" size="16" /></button>
                    @elseif($item['route'] === 'app.inbox')
                        <button type="button" class="tk-v2-mobile-navigation__entry" x-ref="inboxEntry" x-on:click="show('inbox')"><x-tk.icon :name="$item['icon']" size="18" /><span>{{ $item['label'] }}</span><x-tk.icon name="chevron-right" size="16" /></button>
                    @else
                        <a href="{{ route($item['route'], $item['params']) }}" wire:navigate @if(\App\Support\AppNavigation::isActive($item)) aria-current="page" @endif><x-tk.icon :name="$item['icon']" size="18" />{{ $item['label'] }}</a>
                    @endif
                @endforeach
            @endforeach
        </nav>
    </div>
    <div class="tk-v2-mobile-navigation__account"><x-tk.v2.profile-menu :can-switch-workspace="$canSwitchWorkspace" /></div>
</aside>
