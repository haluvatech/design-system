@props([
    'name' => 'otp',
    'label' => 'Kode verifikasi',
    'length' => 6,
    'separator' => false,
    'numeric' => true,
    'value' => '',
    'status' => 'idle',
    'errorMessage' => 'Kode tidak cocok. Silakan coba lagi.',
    'clearOnError' => true,
    'successLabel' => 'Terverifikasi',
    'disabled' => false,
    'autofocus' => false,
    'align' => 'start',
    'resend' => false,
    'resendIn' => 30,
    'resendRemaining' => null,
    'required' => false,
])
@php
    $id = $attributes->get('id', 'v2-otp-'.Illuminate\Support\Str::uuid());
    foreach (['numeric', 'clearOnError', 'disabled', 'autofocus', 'resend', 'required'] as $booleanProp) {
        if (! is_bool($$booleanProp)) {
            throw new InvalidArgumentException('V2 OTP boolean properties must be boolean values.');
        }
    }
    if (! is_numeric($length) || (int) $length != $length || $length < 2 || $length > 8) {
        throw new InvalidArgumentException('V2 OTP length must be an integer between 2 and 8.');
    }
    $length = (int) $length;
    if (! in_array($status, ['idle', 'verifying', 'error', 'success'], true)) {
        throw new InvalidArgumentException('Unsupported v2 OTP status.');
    }
    if (! in_array($align, ['start', 'center'], true) || ! filled($label) || ! filled($name) || ! filled($id)) {
        throw new InvalidArgumentException('V2 OTP requires a label, name, id and supported alignment.');
    }
    if (! is_bool($separator) && (! is_int($separator) || $separator < 1 || $separator >= $length)) {
        throw new InvalidArgumentException('V2 OTP separator must be boolean or a position inside the code.');
    }
    if (! is_numeric($resendIn) || $resendIn < 0 || (int) $resendIn != $resendIn) {
        throw new InvalidArgumentException('V2 OTP resend delay must be a non-negative integer.');
    }
    if ($resendRemaining !== null && (! is_int($resendRemaining) || $resendRemaining < 0 || $resendRemaining > $resendIn)) {
        throw new InvalidArgumentException('V2 OTP remaining cooldown must be between zero and resendIn.');
    }
    foreach ($attributes->getAttributes() as $key => $attributeValue) {
        if (in_array($key, ['x-data', 'x-init', 'x-model', 'x-modelable', 'data-status', 'data-error', 'data-disabled'], true) || str_starts_with($key, 'wire:model')) {
            throw new InvalidArgumentException('V2 OTP owns its input state; use otp-change and otp-status events for integration.');
        }
    }
    $separatorAt = $separator === true ? (int) floor($length / 2) : ($separator ?: 0);
    $config = compact('length', 'numeric', 'value', 'status', 'errorMessage', 'clearOnError', 'successLabel', 'disabled', 'autofocus', 'resend', 'resendIn', 'resendRemaining');
@endphp
<div id="{{ $id }}"
     {{ $attributes->except('id')->class('tk-v2-otp-input') }}
     x-data="tkV2Otp(@js($config))"
     x-on:otp-status.stop="setStatus($event.detail.status, $event.detail.message)"
     x-on:otp-reset.stop="reset()"
     x-bind:data-status="status"
     x-bind:data-error="showError ? '' : null"
     x-bind:data-disabled="disabled ? '' : null"
     data-status="{{ $status }}" data-align="{{ $align }}"
     @if ($disabled) data-disabled @endif>
    <div class="tk-v2-otp-input__field">
        <div x-ref="slots" class="tk-v2-otp-input__slots" x-bind:data-clearing="clearing ? '' : null"
             style="--n: {{ $length }}; --sep-w: {{ $separatorAt ? 'calc(var(--tk-v2-otp-gap) + 8px)' : '0px' }}">
            @for ($index = 0; $index < $length; $index++)
                @if ($separatorAt && $index === $separatorAt)<span class="tk-v2-otp-input__sep" aria-hidden="true"></span>@endif
                <span class="tk-v2-otp-input__box" data-otp-box aria-hidden="true"
                      x-bind:data-filled="code[{{ $index }}] ? '' : null" style="--i: {{ $index }}">
                    <template x-for="digit in cellDigits({{ $index }})" x-bind:key="digit.key">
                        <span class="tk-v2-otp-input__char" x-text="digit.value" x-bind:style="{ animationDelay: (delays[{{ $index }}] || 0) + 'ms' }"></span>
                    </template>
                </span>
            @endfor
            <span x-ref="ring" class="tk-v2-otp-input__ring" x-bind:data-show="showRing ? '' : null" aria-hidden="true">
                <span class="tk-v2-otp-input__caret" x-bind:data-show="focused && !code[active] && !readOnly ? '' : null"></span>
            </span>
            <span x-ref="pill" class="tk-v2-otp-input__pill" aria-hidden="true">
                <span x-ref="pillInner" class="tk-v2-otp-input__pill-inner">
                    <svg viewBox="0 0 24 24" class="tk-v2-otp-input__check" aria-hidden="true"><path d="M5.5 12.5l4 4L18.5 8" pathLength="1" /></svg>
                    {{ $successLabel }}
                </span>
            </span>
            <input x-ref="input" id="{{ $id }}-input" name="{{ $name }}" class="tk-v2-otp-input__input" type="text"
                   inputmode="{{ $numeric ? 'numeric' : 'text' }}" @if ($numeric) pattern="[0-9]*" @endif
                   autocomplete="one-time-code" autocapitalize="{{ $numeric ? 'off' : 'characters' }}" autocorrect="off"
                   spellcheck="false" enterkeyhint="done" aria-label="{{ $label }}, {{ $length }} {{ $numeric ? 'digit' : 'karakter' }}"
                   x-bind:value="code" x-bind:aria-invalid="showError ? 'true' : null"
                   x-bind:aria-describedby="showError ? @js($id.'-message') : null"
                   x-bind:aria-busy="status === 'verifying' ? 'true' : null"
                   x-bind:disabled="disabled" x-bind:readonly="busy || locked" @disabled($disabled) @required($required)
                   x-on:input="onInput($event)" x-on:paste="onPaste($event)" x-on:keydown="onKeyDown($event)"
                   x-on:focus="focused = true; scheduleLayout()" x-on:blur="focused = false"
                   x-on:pointerup="pick($event.clientX)" x-on:select="syncSelection()">
        </div>
    </div>
    <div class="tk-v2-otp-input__msg" x-bind:data-show="showError ? '' : null" x-bind:aria-hidden="!showError">
        <div class="tk-v2-otp-input__msg-inner">
            <p id="{{ $id }}-message" class="tk-v2-otp-input__msg-text">
                <svg viewBox="0 0 24 24" class="tk-v2-otp-input__alert" aria-hidden="true"><path d="M12 8v4.5M12 16h.01M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z" /></svg>
                <span x-text="errorMessage">{{ $errorMessage }}</span>
            </p>
        </div>
    </div>
    @if ($resend)
        <div class="tk-v2-otp-input__resend" x-bind:data-hidden="status === 'success' ? '' : null">
            <span class="tk-v2-otp-input__resend-q">Belum menerima kode?</span>
            <template x-if="left > 0">
                <span class="tk-v2-otp-input__swap tk-v2-otp-input__wait">Kirim ulang dalam <span class="tk-v2-otp-input__time" x-text="clock"></span></span>
            </template>
            <template x-if="left === 0">
                <button type="button" class="tk-v2-otp-input__swap tk-v2-otp-input__resend-btn" x-on:click="resend()" x-bind:disabled="readOnly">Kirim ulang kode</button>
            </template>
        </div>
    @endif
    <span class="tk-v2-otp-input__live" aria-live="polite" aria-atomic="true" x-text="announce"></span>
</div>
