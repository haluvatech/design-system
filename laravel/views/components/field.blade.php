@props(['label', 'id', 'hint' => null, 'error' => null])
<div class="haluva-field">
    <x-haluva::text as="label" variant="label" :for="$id">{{ $label }}</x-haluva::text>
    {{ $slot }}
    @if($hint)<x-haluva::text :id="$id.'-hint'" variant="caption" muted>{{ $hint }}</x-haluva::text>@endif
    @if($error)<x-haluva::text :id="$id.'-error'" variant="caption" class="haluva-field__error">{{ $error }}</x-haluva::text>@endif
</div>
