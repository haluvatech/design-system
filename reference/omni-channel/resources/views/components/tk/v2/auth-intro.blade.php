@props(['title', 'id' => 'login-title', 'level' => 'h1'])
@php
    if (! in_array($level, ['h1', 'h2'], true)) {
        throw new InvalidArgumentException('An auth intro heading must be h1 or h2.');
    }
@endphp
<header {{ $attributes->class('tk-v2-auth__intro') }}>
    <{{ $level }} class="tk-v2-auth__title" id="{{ $id }}" tabindex="-1">{{ $title }}</{{ $level }}>
    @if ($slot->isNotEmpty())<p class="tk-v2-auth__description">{{ $slot }}</p>@endif
</header>
