{{-- Menu profil operator platform — bentuk sama dengan x-tk.v2.profile-menu milik /app. --}}
@php($operatorBar = auth('platform')->user())
<x-tk.v2.menu class="tk-v2-profile-menu" x-on:tk-navigation-collapse.window="buka = false">
    <x-slot:pemicu>
        <button type="button" class="tk-v2-rail__item" aria-label="Menu profil" :aria-expanded="buka">
            <span class="tk-v2-rail__avatar-slot"><span class="tk-v2-avatar">{{ mb_substr($operatorBar->name, 0, 1) }}</span></span>
            <span class="tk-v2-rail__account"><strong>{{ $operatorBar->name }}</strong><small>Superadmin</small></span>
            <span class="tk-v2-rail__account-chevron" :class="{ 'tk-v2-rail__account-chevron--open': buka }"><x-tk.icon name="chevron-up" size="16" /></span>
        </button>
    </x-slot:pemicu>

    <div class="tk-v2-menu__heading">
        <strong>{{ $operatorBar->name }}</strong>
        <div class="tk-v2-field__hint">{{ $operatorBar->email }}</div>
        <span class="tk-v2-status">Superadmin</span>
    </div>

    <a class="tk-v2-menu__item" href="{{ route('platform.security') }}" wire:navigate>
        <x-tk.icon name="lock-closed" size="16" />
        Keamanan akun
    </a>

    <form method="POST" action="{{ route('platform.logout') }}">
        @csrf
        <button type="submit" class="tk-v2-menu__item tk-v2-menu__item--danger">
            <x-tk.icon name="arrow-right-start-on-rectangle" size="16" />
            Keluar
        </button>
    </form>
</x-tk.v2.menu>
