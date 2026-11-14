@props(['steps', 'current' => 1])
@php
    if (! is_array($steps) || count($steps) < 2 || $current < 1 || $current > count($steps)) {
        throw new InvalidArgumentException('V2 progress requires at least two steps and a valid current position.');
    }
@endphp
<nav aria-label="Tahap pendaftaran" {{ $attributes->class('tk-v2-progress') }}>
    <p class="tk-v2-field__hint">Langkah {{ $current }} dari {{ count($steps) }}</p>
    <ol class="tk-v2-progress__steps">
        @foreach ($steps as $label)
            <li class="tk-v2-progress__step" data-state="{{ $loop->iteration < $current ? 'complete' : ($loop->iteration === $current ? 'current' : 'pending') }}"
                @if ($loop->iteration === (int) $current) aria-current="step" @endif>
                <span>{{ $loop->iteration }}.</span> {{ $label }}
            </li>
        @endforeach
    </ol>
</nav>
