@props(['action' => 'signup', 'preview' => false])
@if ($preview)
    <p class="tk-v2-field__hint">Widget verifikasi keamanan tampil bila Turnstile dikonfigurasi. Contoh katalog tidak menjalankan tantangan.</p>
@elseif (\App\Support\Turnstile::enabled())
    {{-- @assets juga dimuat saat widget pertama kali muncul melalui update Livewire. --}}
    @assets
        <script>
            window.tkV2TurnstileReady = () => window.dispatchEvent(new Event('tk-v2-turnstile-ready'));
        </script>
        <script src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit&onload=tkV2TurnstileReady" async defer></script>
    @endassets
    <div wire:ignore x-data="tkV2Turnstile(@js(\App\Support\Turnstile::siteKey()), @js($action))"
         x-on:turnstile-reset.window="resetWidget()">
        <div class="cf-turnstile" x-ref="widget"></div>
    </div>
    @error('turnstileToken')<p class="tk-v2-field__error" role="alert">{{ $message }}</p>@enderror
@endif
