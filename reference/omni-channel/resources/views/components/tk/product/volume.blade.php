@props(['values', 'peak', 'label'])
@php($max = max(1, ...array_values($values)))
<div class="tk-v2 tk-v2-volume" role="img" aria-label="{{ $label }}">
    @foreach ($values as $hour => $value)
        <span class="tk-v2-volume__bar" @if ($hour === $peak) aria-current="true" @endif
              style="height: {{ round($value / $max * 100) }}%"
              title="Pukul {{ sprintf('%02d', $hour) }}.00 — {{ $value }} percakapan"></span>
    @endforeach
</div>
