@props(['preview' => false, 'illustration' => 'integrations', 'reverse' => false])
@php
    $coverCopy = match ($illustration) {
        'recovery' => ['Lupa kata sandi? Kita bantu.', 'Pulihkan akses akun Anda, lalu kembali terhubung dengan tim.'],
        'mail' => ['Periksa email, lanjutkan dengan tenang.', 'Tautan pemulihan membantu Anda kembali ke akun dengan aman.'],
        'password' => ['Akses Anda, tetap terjaga.', 'Masukkan kata sandi dengan tenang. Kami menutup mata sejenak.'],
        'success' => ['Siap terhubung kembali.', 'Kata sandi baru, langkah baru. Lanjutkan layanan bersama tim Anda.'],
        'otp' => ['Satu langkah lagi, tetap aman.', 'Verifikasi identitas Anda untuk melanjutkan akses akun.'],
        'leads' => ['Awal yang baik, untuk layanan yang terhubung.', 'Siapkan akun dan organisasi Anda, lalu satukan percakapan tim dalam satu tempat.'],
        'integrations' => null,
        default => throw new InvalidArgumentException('Invalid auth shell illustration.'),
    };
    $usesCloud = in_array($illustration, ['recovery', 'mail', 'password', 'success', 'otp'], true);
@endphp
<div data-workspace-brand="{{ \App\Support\WorkspaceTheme::color('brand') ? 'custom' : 'default' }}" {{ $attributes->class(['tk-v2', 'tk-v2-auth', 'tk-v2-auth--preview' => $preview, 'tk-v2-auth--showcase' => $illustration === 'integrations', 'tk-v2-auth--reverse' => $reverse]) }}>
    <header class="tk-v2-auth__header">
        @if (isset($back))
            {{ $back }}
        @else
            <a class="tk-v2-back" href="{{ config('marketing.enabled') ? route('landing') : route('help.index') }}">
                <x-tk.icon name="arrow-left" size="16" /> Kembali
            </a>
        @endif
        <div class="tk-v2-brand">
            @if (\App\Support\WorkspaceSettings::logoUrl())
                <img src="{{ \App\Support\WorkspaceSettings::logoUrl() }}" alt="{{ \App\Support\WorkspaceSettings::name() }}" class="tk-v2-brand__logo">
            @else
                <x-tk.brand-symbol class="tk-v2-brand__logo" />
                <span class="tk-v2-brand__name">{{ \App\Support\WorkspaceSettings::name() }}</span>
            @endif
        </div>
    </header>
    <{{ $preview ? 'div' : 'main' }} class="tk-v2-auth__main">
        <section class="tk-v2-auth__content" aria-labelledby="{{ $preview ? 'v2-preview-title' : 'login-title' }}">
            {{ $slot }}
        </section>
    </{{ $preview ? 'div' : 'main' }}>
    @if ($illustration === 'integrations')
        {{-- Cover login: slider sorotan produk (kanal menyatu, laporan, eksekusi). --}}
        <x-tk.v2.auth-showcase wire:key="auth-showcase" />
    @else
        <x-tk.v2.auth-cover :id="$preview ? 'v2-preview-cover-title' : 'auth-cover-title'"
            :title="$coverCopy[0]"
            :description="$coverCopy[1]"
            :class="$usesCloud ? 'tk-v2-auth__cover--cloud' : ''">
            @if ($usesCloud)
                <x-tk.v2.auth-cloud :mode="$illustration" wire:key="auth-cloud-{{ $illustration }}" />
            @else
                <x-tk.v2.lead-sourcing wire:key="auth-lead-sourcing" />
            @endif
        </x-tk.v2.auth-cover>
    @endif
    <footer class="tk-v2-auth__footer">
        <span>{{ \App\Support\WorkspaceSettings::copyrightLine() }}</span>
        <a class="tk-v2-link" href="{{ route('help.index') }}">Butuh bantuan? <x-tk.icon name="arrow-top-right-on-square" size="14" /></a>
    </footer>
</div>
