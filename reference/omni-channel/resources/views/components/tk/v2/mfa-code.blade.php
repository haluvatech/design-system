{{-- TOTP adapter for the reusable OTP field. No delivery/resend service is involved. --}}
@props(['name' => 'code', 'value' => '', 'action' => 'verifyCode'])
<div class="tk-v2-field tk-v2-field--center" x-data="tkV2OtpBridge(@js($name), @js($action))"
     x-on:otp-change.stop="sync($event.detail.value)" x-on:otp-complete.stop="complete()">
    <x-tk.v2.otp-input :id="'v2-'.$name" :name="$name" label="Kode verifikasi" :value="$value"
                       separator align="center" autofocus wire:ignore />
    <p class="tk-v2-field__hint">Masukkan 6 digit dari aplikasi autentikator. Kode diperiksa otomatis setelah lengkap.</p>
</div>
