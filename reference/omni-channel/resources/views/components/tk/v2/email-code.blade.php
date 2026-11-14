@props(['value' => '', 'resendIn' => 60])
<div class="tk-v2-field tk-v2-field--center" x-data="tkV2OtpBridge('code', 'verifyCode')"
     x-on:otp-change.stop="sync($event.detail.value)" x-on:otp-complete.stop="complete()"
     x-on:otp-resend.stop="$wire.resendCode()"
     x-on:signup-code-resent.window="$el.querySelector('.tk-v2-otp-input').dispatchEvent(new CustomEvent('otp-reset'))">
    <x-tk.v2.otp-input id="v2-signup-code" name="code" label="Kode verifikasi email" :value="$value"
                       :resend-in="60" :resend-remaining="$resendIn" :resend="true" separator align="center" autofocus wire:ignore />
    <p class="tk-v2-field__hint">Masukkan 6 digit dari email. Kode diperiksa otomatis setelah lengkap.</p>
</div>
