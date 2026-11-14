@props(['label', 'name', 'type' => 'text', 'hint' => null, 'error' => null, 'icon' => null])
@php
    $id = $attributes->get('id', 'v2-'.$name);
    $error = $error ?? $errors->first($name);
    $password = $type === 'password';
    $disabled = (bool) $attributes->get('disabled', false);
    $required = (bool) $attributes->get('required', false);
    $invalid = (bool) $error || in_array($attributes->get('aria-invalid'), [true, 'true'], true);
    $descriptionIds = preg_split('/\s+/', trim((string) $attributes->get('aria-describedby', ''))) ?: [];
    if (! $required) $descriptionIds[] = $id.'-requirement';
    if ($hint) $descriptionIds[] = $id.'-hint';
    if ($error) $descriptionIds[] = $id.'-error';
    $describedBy = implode(' ', array_unique(array_filter($descriptionIds)));
    if (! filled($label) || ! filled($name) || ! filled($id)) {
        throw new InvalidArgumentException('V2 inputs require a label, name and non-empty id.');
    }
    if (! in_array($type, ['text', 'email', 'password', 'search', 'tel', 'url', 'number', 'date', 'datetime-local', 'month', 'week', 'time', 'file'], true)) {
        throw new InvalidArgumentException('Unsupported v2 input type; use the matching native control component.');
    }
@endphp
<div class="tk-v2-field" @if ($invalid) data-invalid @endif @if ($disabled) data-disabled @endif
     @if ($attributes->has('autofocus')) x-init="$nextTick(() => $el.querySelector('input:not(:disabled)')?.focus())" @endif>
    <div class="tk-v2-field__heading">
        <div class="tk-v2-field__label">
            <label for="{{ $id }}">{{ $label }}</label><span class="tk-v2-field__requirement" id="{{ $id }}-requirement">{{ $required ? '(wajib)' : '(opsional)' }}</span>
        </div>
        @if (isset($labelAction)){{ $labelAction }}@endif
    </div>
    <div class="tk-v2-field__control" @if ($password) x-data="{ visible: false }" @endif>
        @if ($icon)<x-tk.icon :name="$icon" size="16" class="tk-v2-field__icon" />@endif
        <input id="{{ $id }}" name="{{ $name }}" type="{{ $type }}"
               {{ $attributes->except(['id', 'aria-describedby', 'aria-invalid'])->class([
                   'tk-v2-input', 'tk-v2-input--password' => $password, 'tk-v2-input--icon' => (bool) $icon,
               ]) }}
               @if ($password) x-bind:type="visible ? 'text' : 'password'" @endif
               @if ($invalid) aria-invalid="true" @endif
               @if ($describedBy) aria-describedby="{{ $describedBy }}" @endif>
        @if ($password)
            <button type="button" class="tk-v2-field__toggle" @disabled($disabled)
                    aria-controls="{{ $id }}"
                    x-on:click="visible = !visible" x-bind:aria-pressed="visible"
                    x-bind:aria-label="visible ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'"
                    aria-label="Tampilkan kata sandi">
                <x-tk.icon name="eye" size="16" x-show="!visible" />
                <x-tk.icon name="eye-slash" size="16" x-show="visible" x-cloak />
            </button>
        @endif
    </div>
    @if ($hint)<p class="tk-v2-field__hint" id="{{ $id }}-hint">{{ $hint }}</p>@endif
    @if ($error)<p class="tk-v2-field__error" id="{{ $id }}-error">{{ $error }}</p>@endif
</div>
