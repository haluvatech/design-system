@props(['label', 'name', 'hint' => null, 'error' => null, 'rows' => 3])
@php
    $id = $attributes->get('id', 'haluva-'.\Illuminate\Support\Str::uuid());
    $error = $error ?? (isset($errors) ? $errors->first($name) : null);
    $description = implode(' ', array_filter([
        $attributes->get('aria-describedby'), $hint ? $id.'-hint' : null, $error ? $id.'-error' : null,
    ]));
@endphp
<x-haluva::field :label="$label" :id="$id" :hint="$hint" :error="$error">
    <textarea rows="{{ $rows }}" id="{{ $id }}" name="{{ $name }}"
        {{ $attributes->except(['id', 'aria-describedby', 'aria-invalid'])->class('haluva-control') }}
        @if($description) aria-describedby="{{ $description }}" @endif
        @if($error || $attributes->get('aria-invalid') === 'true' || $attributes->get('aria-invalid') === true) aria-invalid="true" @endif
    >{{ (string) $slot }}</textarea>
</x-haluva::field>
