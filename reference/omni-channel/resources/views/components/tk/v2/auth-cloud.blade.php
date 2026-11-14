@props(['mode' => 'recovery'])
@php
    if (! in_array($mode, ['recovery', 'password', 'mail', 'success', 'otp'], true)) {
        throw new InvalidArgumentException('Invalid auth cloud mode.');
    }
    $uid = 'cloud-'.\Illuminate\Support\Str::uuid();
@endphp
{{-- Geometry and frosted layers adapted from the user-supplied Affect UI Frost Cloud. --}}
<div {{ $attributes->class('tk-v2-cloud') }} data-mode="{{ $mode }}" x-data="tkV2AuthCloud"
     x-bind:data-running="running" x-bind:data-private="privateField">
    <div class="tk-v2-cloud__scene" aria-hidden="true">
        <svg class="tk-v2-cloud__svg" viewBox="0 0 240 240" focusable="false">
            <defs>
                <filter id="{{ $uid }}-goo" x="0" y="0" width="240" height="240" filterUnits="userSpaceOnUse">
                    <feGaussianBlur stdDeviation="3.5" />
                    <feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 28 -12" />
                </filter>
                <filter id="{{ $uid }}-soft" x="0" y="0" width="240" height="240" filterUnits="userSpaceOnUse"><feGaussianBlur stdDeviation="9" /></filter>
                <linearGradient id="{{ $uid }}-frost" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" class="tk-v2-cloud__white" /><stop offset="1" class="tk-v2-cloud__frost" />
                </linearGradient>
                <linearGradient id="{{ $uid }}-eyes" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" class="tk-v2-cloud__eye-top" /><stop offset="1" class="tk-v2-cloud__eye-bottom" />
                </linearGradient>
                <g id="{{ $uid }}-shape" filter="url(#{{ $uid }}-goo)">
                    <circle cx="115" cy="93" r="43" /><circle cx="163" cy="111" r="39" />
                    <circle cx="156" cy="155" r="31" /><circle cx="107" cy="155" r="35" />
                    <circle cx="72" cy="126" r="34" /><rect x="80" y="100" width="80" height="65" />
                </g>
            </defs>
            <ellipse class="tk-v2-cloud__shadow" cx="120" cy="211" rx="52" ry="7" filter="url(#{{ $uid }}-soft)" />
            <g class="tk-v2-cloud__body">
                <use href="#{{ $uid }}-shape" class="tk-v2-cloud__halo" filter="url(#{{ $uid }}-soft)" />
                <use href="#{{ $uid }}-shape" fill="url(#{{ $uid }}-frost)" />
                <ellipse cx="108" cy="78" rx="30" ry="12" class="tk-v2-cloud__shine" filter="url(#{{ $uid }}-soft)" />
                <g data-cloud-eyes>
                    <g class="tk-v2-cloud__eyes" fill="url(#{{ $uid }}-eyes)">
                        <rect x="96.5" y="106" width="18" height="31" rx="9" />
                        <rect x="127.5" y="106" width="18" height="31" rx="9" />
                    </g>
                </g>
            </g>
        </svg>
        <span class="tk-v2-cloud__badge">
            @if ($mode === 'recovery')<span>?</span>
            @elseif ($mode === 'mail')<x-tk.icon name="envelope" size="28" />
            @elseif ($mode === 'success')<x-tk.icon name="check-circle" size="28" />
            @elseif ($mode === 'otp')<x-tk.icon name="shield-check" size="28" />
            @else<x-tk.icon name="lock-closed" size="28" />
            @endif
        </span>
    </div>
    <x-tk.v2.button variant="ghost" x-on:click="toggle()" x-bind:aria-pressed="paused" x-bind:disabled="reduced" aria-label="Jeda animasi ilustrasi">
        <span x-text="paused ? 'Lanjutkan animasi' : 'Jeda animasi'">Jeda animasi</span>
    </x-tk.v2.button>
</div>
