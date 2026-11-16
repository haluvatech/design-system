@props(['label', 'name', 'hint' => null, 'error' => null])
@php
    $id = $attributes->get('id', 'haluva-'.\Illuminate\Support\Str::uuid());
    $error = $error ?? (isset($errors) ? $errors->first($name) : null);
    $description = implode(' ', array_filter([
        $attributes->get('aria-describedby'), $hint ? $id.'-hint' : null, $error ? $id.'-error' : null,
    ]));
@endphp
<x-haluva::field :label="$label" :id="$id" :hint="$hint" :error="$error" :leading="$leading ?? null" :trailing="$trailing ?? null">
    <div class="haluva-select">
        <select  id="{{ $id }}" name="{{ $name }}"
            {{ $attributes->except(['id', 'aria-describedby', 'aria-invalid'])->class('haluva-control') }}
            @if($description) aria-describedby="{{ $description }}" @endif
            @if($error || $attributes->get('aria-invalid') === 'true' || $attributes->get('aria-invalid') === true) aria-invalid="true" @endif
        >{{ $slot }}</select>
    </div>
</x-haluva::field>
