{{-- Composition adapted from Affect UI Lead Sourcing; channel artwork is shared with the product. --}}
@props(['label' => null])
@php
    $uid = 'lead-sourcing-'.\Illuminate\Support\Str::uuid();
    $productName = \App\Support\WorkspaceSettings::name();
    $productLogo = \App\Support\WorkspaceSettings::logoUrl();
    $echoes = [
        ['key' => 'tl', 'x' => 67, 'y' => 27, 'cx' => 117, 'cy' => 77],
        ['key' => 'tr', 'x' => 203, 'y' => 27, 'cx' => 203, 'cy' => 77],
        ['key' => 'bl', 'x' => 67, 'y' => 163, 'cx' => 117, 'cy' => 163],
        ['key' => 'br', 'x' => 203, 'y' => 163, 'cx' => 203, 'cy' => 163],
    ];
@endphp
<div {{ $attributes->class(['tk-v2-lead-sourcing']) }} x-data="tkV2LeadSourcing" wire:ignore
     role="group" aria-label="{{ $label ?? 'Ilustrasi email dan WhatsApp terhubung melalui '.$productName.'. Ilustrasi contoh, bukan status koneksi akun.' }}"
     data-motion="paused" x-bind:data-motion="reduced ? 'reduced' : (running ? 'running' : 'paused')">
    <svg class="tk-v2-lead-sourcing__scene" viewBox="0 0 320 240" fill="none" aria-hidden="true" focusable="false">
        <defs>
            <linearGradient id="{{ $uid }}-shine" gradientUnits="userSpaceOnUse" x1="-80" y1="120" x2="0" y2="120">
                <stop offset="0" class="tk-v2-lead-sourcing__shine-tail" />
                <stop offset="0.45" class="tk-v2-lead-sourcing__shine-body" />
                <stop offset="0.8" class="tk-v2-lead-sourcing__shine-tip" />
                <stop offset="1" class="tk-v2-lead-sourcing__shine-tail" />
            </linearGradient>
            <clipPath id="{{ $uid }}-line-clip"><rect x="25" y="117" width="270" height="6" /></clipPath>
            <linearGradient id="{{ $uid }}-ends" x1="25" y1="120" x2="295" y2="120" gradientUnits="userSpaceOnUse">
                <stop offset="0" stop-color="black" /><stop offset=".2" stop-color="white" />
                <stop offset=".8" stop-color="white" /><stop offset="1" stop-color="black" />
            </linearGradient>
            <mask id="{{ $uid }}-ends-mask" maskUnits="userSpaceOnUse" x="20" y="115" width="280" height="10"><rect x="20" y="115" width="280" height="10" fill="url(#{{ $uid }}-ends)" /></mask>
            @foreach ($echoes as $echo)
                <radialGradient id="{{ $uid }}-fade-{{ $echo['key'] }}" gradientUnits="userSpaceOnUse" cx="{{ $echo['cx'] }}" cy="{{ $echo['cy'] }}" r="78">
                    <stop offset=".38" stop-color="white" /><stop offset="1" stop-color="black" />
                </radialGradient>
                <mask id="{{ $uid }}-mask-{{ $echo['key'] }}" maskUnits="userSpaceOnUse" x="{{ $echo['x'] - 16 }}" y="{{ $echo['y'] - 16 }}" width="82" height="88">
                    <rect x="{{ $echo['x'] - 16 }}" y="{{ $echo['y'] - 16 }}" width="82" height="88" fill="url(#{{ $uid }}-fade-{{ $echo['key'] }})" />
                </mask>
            @endforeach
        </defs>
        <g mask="url(#{{ $uid }}-ends-mask)">
            <path d="M25 120 H295" class="tk-v2-lead-sourcing__line" />
            <g clip-path="url(#{{ $uid }}-line-clip)">
                <path d="M-80 120 H0" stroke="url(#{{ $uid }}-shine)" class="tk-v2-lead-sourcing__shine" />
            </g>
        </g>
        @foreach ($echoes as $echo)
            <g mask="url(#{{ $uid }}-mask-{{ $echo['key'] }})">
                <rect x="{{ $echo['x'] }}" y="{{ $echo['y'] }}" width="50" height="50" rx="10" class="tk-v2-lead-sourcing__tile" />
            </g>
        @endforeach
        <g class="tk-v2-lead-sourcing__channel" data-channel="email">
            <rect x="45" y="95" width="50" height="50" rx="10" class="tk-v2-lead-sourcing__tile" />
            <x-tk.channel-icon channel="email" size="25" x="57.5" y="107.5" />
        </g>
        <g class="tk-v2-lead-sourcing__channel" data-channel="whatsapp">
            <rect x="225" y="95" width="50" height="50" rx="10" class="tk-v2-lead-sourcing__tile" />
            <x-tk.channel-icon channel="whatsapp" size="25" x="237.5" y="107.5" />
        </g>
        <g>
            <ellipse cx="160" cy="155" rx="27" ry="6" class="tk-v2-lead-sourcing__halo" />
            <rect x="128" y="88" width="64" height="64" rx="14" class="tk-v2-lead-sourcing__tile tk-v2-lead-sourcing__hub" />
            <image href="{{ $productLogo ?? asset('brand/haluva-symbol.svg') }}" x="140" y="100" width="40" height="40" preserveAspectRatio="xMidYMid meet" />
        </g>
    </svg>
    <div class="tk-v2-lead-sourcing__controls" x-cloak>
        <x-tk.v2.button variant="ghost" size="sm" x-on:click="toggle()" x-bind:disabled="reduced"
            x-bind:aria-pressed="paused ? 'true' : 'false'" x-bind:aria-label="reduced ? 'Animasi nonaktif sesuai preferensi perangkat' : (paused ? 'Putar animasi ilustrasi' : 'Jeda animasi ilustrasi')">
            <span class="tk-v2-lead-sourcing__control-content">
                <span x-show="!paused && !reduced" aria-hidden="true"><x-tk.icon name="pause" size="14" /></span>
                <span x-show="paused || reduced" aria-hidden="true"><x-tk.icon name="play" size="14" /></span>
                <span x-text="reduced ? 'Animasi nonaktif' : (paused ? 'Putar animasi' : 'Jeda animasi')">Jeda animasi</span>
            </span>
        </x-tk.v2.button>
    </div>
</div>
