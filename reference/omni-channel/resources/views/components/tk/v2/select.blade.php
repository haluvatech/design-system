@props(['label', 'name', 'hint' => null, 'error' => null])
@php
    $id = $attributes->get('id', 'v2-'.$name);
    $error = $error ?? $errors->first($name);
    $required = (bool) $attributes->get('required', false);
    $disabled = (bool) $attributes->get('disabled', false);
    $invalid = (bool) $error || in_array($attributes->get('aria-invalid'), [true, 'true'], true);
    if (! filled($label) || ! filled($name) || ! filled($id)) {
        throw new InvalidArgumentException('V2 select requires label, name and id.');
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
    <x-tk.v2.native-select :id="$id" :name="$name"
        :aria-invalid="$invalid ? 'true' : null" :aria-describedby="$describedBy ?: null"
        {{ $attributes->except(['id', 'aria-describedby', 'aria-invalid']) }}>{{ $slot }}</x-tk.v2.native-select>
    @if ($hint)<p class="tk-v2-field__hint" id="{{ $id }}-hint">{{ $hint }}</p>@endif
    @if ($error)<p class="tk-v2-field__error" id="{{ $id }}-error">{{ $error }}</p>@endif
</div>
