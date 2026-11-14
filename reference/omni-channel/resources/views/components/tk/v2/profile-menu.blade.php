@props(['canSwitchWorkspace' => false])
@php
    $penggunaBar = auth()->user();
    $peranBar = match($penggunaBar->role) { 'admin' => 'Admin', 'supervisor' => 'Supervisor', default => 'Agen' };
    // #108 — akun pusat yang juga operator platform (bukan sesi "Masuk sebagai").
    $bukaPlatform = ! session()->has(\App\Http\Controllers\Platform\ImpersonateController::SESSION_KEY)
        && \App\Models\PlatformUser::forCentral($penggunaBar->centralAccount()) !== null;
@endphp
<x-tk.v2.menu class="tk-v2-profile-menu" x-on:tk-navigation-collapse.window="buka = false">
    <x-slot:pemicu>
        <button type="button" class="tk-v2-rail__item" aria-label="Menu profil" :aria-expanded="buka">
            <span class="tk-v2-rail__avatar-slot"><span class="tk-v2-avatar">{{ mb_substr($penggunaBar->name, 0, 1) }}</span></span>
            <span class="tk-v2-rail__account"><strong>{{ $penggunaBar->name }}</strong><small>{{ $peranBar }}</small></span>
            <span class="tk-v2-rail__account-chevron" :class="{ 'tk-v2-rail__account-chevron--open': buka }"><x-tk.icon name="chevron-up" size="16" /></span>
        </button>
    </x-slot:pemicu>

    <div class="tk-v2-menu__heading">
        <strong>{{ $penggunaBar->name }}</strong>
        <div class="tk-v2-field__hint">{{ $penggunaBar->email }}</div>
        <span class="tk-v2-status">{{ $peranBar }}</span>
    </div>

    {{-- #176 — situs bantuan publik (docs/bantuan): halaman di luar shell,
         dibuka di tab baru; sengaja tanpa wire:navigate (SPA #151 hanya untuk /app). --}}
    <a class="tk-v2-menu__item" href="{{ route('help.index') }}" target="_blank" rel="noopener">
        <x-tk.icon name="question-mark-circle" size="16" />
        Bantuan
    </a>
    {{-- #2 — akun pusat dengan lebih dari satu workspace. --}}
    @if ($canSwitchWorkspace)
        <a class="tk-v2-menu__item" href="{{ route('app.workspace') }}">
            <x-tk.icon name="rectangle-stack" size="16" />
            Ganti workspace
        </a>
    @endif
    @if ($bukaPlatform)
        <form method="POST" action="{{ route('app.platform') }}">
            @csrf
            <button type="submit" class="tk-v2-menu__item">
                <x-tk.icon name="shield-check" size="16" />
                Panel Platform
            </button>
        </form>
    @endif
    <a class="tk-v2-menu__item" href="{{ route('app.security') }}" wire:navigate>
        <x-tk.icon name="lock-closed" size="16" />
        Keamanan akun
    </a>

    <form method="POST" action="{{ route('app.logout') }}">
        @csrf
        <button type="submit" class="tk-v2-menu__item tk-v2-menu__item--danger">
            <x-tk.icon name="arrow-right-start-on-rectangle" size="16" />
            Keluar
        </button>
    </form>
</x-tk.v2.menu>
