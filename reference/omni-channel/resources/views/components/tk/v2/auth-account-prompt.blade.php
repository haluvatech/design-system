<p {{ $attributes->class('tk-v2-auth__account') }}>
    @if (config('signup.enabled'))
        Belum punya akun? <a class="tk-v2-inline-link" href="{{ route('signup') }}">Daftar</a>
    @else
        Belum punya akun? <a class="tk-v2-inline-link" href="{{ route('help.index') }}">Hubungi administrator</a>
    @endif
</p>
