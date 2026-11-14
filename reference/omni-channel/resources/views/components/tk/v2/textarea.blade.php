@props(['label', 'name', 'hint' => null, 'error' => null, 'rows' => 3])
@php
    $id = $attributes->get('id', 'v2-'.$name);
    $error = $error ?? $errors->first($name);
    $required = (bool) $attributes->get('required', false);
    $disabled = (bool) $attributes->get('disabled', false);
    $invalid = (bool) $error || in_array($attributes->get('aria-invalid'), [true, 'true'], true);
    if (! filled($label) || ! filled($name) || ! filled($id) || ! is_numeric($rows) || (int) $rows != $rows || $rows < 2 || $rows > 20) {
        throw new InvalidArgumentException('V2 textarea requires label, name, id and 2–20 rows.');
    }
    $describedBy = trim(implode(' ', array_filter([
        $attributes->get('aria-describedby'), $required ? null : $id.'-requirement',
        $hint ? $id.'-hint' : null, $error ? $id.'-error' : null,
    ])));
@endphp
<div class="tk-v2-field" @if ($invalid) data-invalid @endif @if ($disabled) data-disabled @endif>
    <div class="tk-v2-field__label">
        <label for="{{ $id }}">{{ $label }}</label><span class="tk-v2-field__requirement" id="{{ $id }}-requirement">{{ $required ? '(wajib)' : '(opsional)' }}</span>
    </div>
    <textarea id="{{ $id }}" name="{{ $name }}" rows="{{ $rows }}"
              {{ $attributes->except(['id', 'aria-describedby', 'aria-invalid'])->class(['tk-v2-input', 'tk-v2-textarea']) }}
              @if ($invalid) aria-invalid="true" @endif @if ($describedBy) aria-describedby="{{ $describedBy }}" @endif>{{ $slot }}</textarea>
    @if ($hint)<p class="tk-v2-field__hint" id="{{ $id }}-hint">{{ $hint }}</p>@endif
    @if ($error)<p class="tk-v2-field__error" id="{{ $id }}-error">{{ $error }}</p>@endif
</div>
