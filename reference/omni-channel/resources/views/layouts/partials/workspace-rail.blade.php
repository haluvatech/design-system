<div class="tk-v2-rail-slot">
<nav class="tk-v2 tk-v2-rail" aria-label="Navigasi utama" x-data="tkNavigationRail"
     :data-expanded="expanded" x-on:pointerdown.window="pointerDown()" x-on:pointermove.window="pointerMove($event)" x-on:resize.window="if (window.innerWidth < 1280) close()" x-on:keydown.window="keyDown($event)" x-on:pointerenter="enter($event)" x-on:pointerleave="leave()"
     x-on:focusin="focusIn($event)" x-on:focusout="focusOut($event)"
     x-on:keydown.escape="dismiss($event)" x-on:click.outside="close()"
     x-on:livewire:navigating.document="close()">
    <div class="tk-v2-rail__workspace"><x-tk.v2.workspace-brand /></div>
    <button type="button" class="tk-v2-rail__item tk-v2-rail__toggle" x-ref="toggle"
            x-on:click="toggle()" :aria-expanded="expanded" aria-controls="workspace-primary-links"
            :aria-label="expanded ? 'Ringkas menu utama' : 'Buka menu utama'">
        <x-tk.icon name="bars-3" size="19" />
        <span class="tk-v2-rail__label" x-text="expanded ? 'Ringkas menu' : 'Menu utama'">Menu utama</span>
    </button>
    <a class="tk-v2-rail__item" href="{{ route('app.dashboard') }}" wire:navigate data-shell-nav
       @if(request()->routeIs('app.dashboard')) aria-current="page" @endif
       aria-label="Dashboard">
        <x-tk.icon name="home" size="19" />
        <span class="tk-v2-rail__label">Dashboard</span>
    </a>
    <div class="tk-v2-rail__items" id="workspace-primary-links">
        @foreach($shellGroups as $group)
            <div class="tk-v2-rail__group" @if($group['label']) role="group" aria-label="{{ $group['label'] }}" @endif>
                @foreach($group['items'] as $item)
                    @continue($item['route'] === 'app.dashboard')
                    @php($count = $item['badge'] === 'unreplied-mine' ? app(\App\Services\Ticket\InboxQueries::class)->unrepliedMineCount(auth()->user()) : 0)
                    <a class="tk-v2-rail__item" href="{{ route($item['route'], $item['params']) }}" wire:navigate data-shell-nav
                       @if($item['also'] !== []) data-nav-also='@json($item['also'])' @endif
                       @if(\App\Support\AppNavigation::isActive($item)) aria-current="page" @endif
                       aria-label="{{ $item['label'] }}{{ $count ? ' ('.$count.' belum dibalas)' : '' }}">
                        <x-tk.icon :name="$item['icon']" size="19" />
                        <span class="tk-v2-rail__label">{{ $item['label'] }}</span>
                        @if($count)<span class="tk-v2-rail__badge" aria-hidden="true">{{ $count > 99 ? '99+' : $count }}</span>@endif
                    </a>
                @endforeach
            </div>
        @endforeach
    </div>
    @if (auth()->user()->isAdmin())
        {{-- C1 — buka lagi layar sambutan admin (App\Livewire\App\Welcome). --}}
        <button type="button" class="tk-v2-rail__item" x-on:click="$dispatch('tk-modal-open', { name: 'sambutan-admin' })" aria-label="Panduan memulai" title="Panduan memulai"><x-tk.icon name="sparkles" size="19" /><span class="tk-v2-rail__label">Panduan memulai</span></button>
    @endif
    <a class="tk-v2-rail__item" href="{{ route('help.index') }}" target="_blank" rel="noopener" aria-label="Bantuan" title="Bantuan"><x-tk.icon name="question-mark-circle" size="19" /><span class="tk-v2-rail__label">Bantuan</span></a>
    <x-tk.v2.profile-menu :can-switch-workspace="$canSwitchWorkspace" />
</nav>
</div>
