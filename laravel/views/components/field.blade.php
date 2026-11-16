@props(['label', 'id', 'hint' => null, 'error' => null, 'leading' => null, 'trailing' => null])
<div class="haluva-field">
    <x-haluva::text as="label" variant="label" :for="$id">{{ $label }}</x-haluva::text>
    @if($leading !== null || $trailing !== null)
        <div class="haluva-control-group">
            @if($leading !== null)<span class="haluva-control-affix">{{ $leading }}</span>@endif
            {{ $slot }}
            @if($trailing !== null)<span class="haluva-control-affix">{{ $trailing }}</span>@endif
        </div>
    @else
        {{ $slot }}
    @endif
    @if($hint)<x-haluva::text :id="$id.'-hint'" variant="caption" muted>{{ $hint }}</x-haluva::text>@endif
    @if($error)<x-haluva::text :id="$id.'-error'" variant="caption" class="haluva-field__error">{{ $error }}</x-haluva::text>@endif
</div>
