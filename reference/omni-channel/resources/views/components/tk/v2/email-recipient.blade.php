@props(['email', 'label' => 'Email tujuan', 'copyable' => true])
@php
    if (! is_string($email) || trim($email) === '' || ! is_string($label) || trim($label) === '' || ! is_bool($copyable)) {
        throw new InvalidArgumentException('An email recipient requires an address, label and boolean copyable.');
    }
@endphp
<div {{ $attributes->class('tk-v2-email-recipient') }} role="group" aria-label="{{ $label }}"
     x-data="tkV2EmailRecipient(@js($email))">
    <div class="tk-v2-email-recipient__heading">
        <x-tk.icon name="envelope" size="16" />
        <span>{{ $label }}</span>
    </div>
    <div class="tk-v2-email-recipient__row">
        <strong class="tk-v2-email-recipient__address" dir="ltr">{{ $email }}</strong>
        @if ($copyable)
            <x-tk.v2.button variant="secondary" size="lg" icon="document-duplicate"
                            aria-label="Salin alamat email" x-on:click="copy()"
                            x-bind:disabled="copying" x-bind:data-loading="copying ? '' : null">Salin</x-tk.v2.button>
        @endif
    </div>
    <p class="tk-v2-email-recipient__feedback" role="status" aria-live="polite" aria-atomic="true"
       x-show="message" x-cloak x-text="message"></p>
</div>
