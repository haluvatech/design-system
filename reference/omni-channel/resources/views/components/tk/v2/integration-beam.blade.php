@props(['label' => null])
@php
    $uid = 'integration-beam-'.\Illuminate\Support\Str::uuid();
    $productName = \App\Support\WorkspaceSettings::name();
    $productLogo = \App\Support\WorkspaceSettings::logoUrl();
    $beams = [
        'M 88 76 C 172 76 176 180 238 180',
        'M 88 180 C 150 180 182 180 238 180',
        'M 88 284 C 172 284 176 180 238 180',
        'M 322 180 C 384 180 388 76 472 76',
        'M 322 180 C 378 180 410 180 472 180',
        'M 322 180 C 384 180 388 284 472 284',
    ];
    // Brand paths: Simple Icons (CC0), https://github.com/simple-icons/simple-icons.
    // Email/live chat reuse the Heroicons geometry already used by x-tk.icon.
    $channels = [
        ['key' => 'whatsapp', 'name' => 'WhatsApp', 'x' => 56, 'y' => 44],
        ['key' => 'instagram', 'name' => 'Instagram', 'x' => 56, 'y' => 148],
        ['key' => 'messenger', 'name' => 'Messenger', 'x' => 56, 'y' => 252],
        ['key' => 'telegram', 'name' => 'Telegram', 'x' => 440, 'y' => 44],
        ['key' => 'email', 'name' => 'Email', 'x' => 440, 'y' => 148],
        ['key' => 'chat', 'name' => 'Live chat', 'x' => 440, 'y' => 252],
    ];
@endphp
<div {{ $attributes->class(['tk-v2-beam']) }} x-data="tkV2IntegrationBeam" wire:ignore
     role="group" aria-label="{{ $label ?? 'Ilustrasi kanal WhatsApp, Instagram, Messenger, Telegram, email, dan live chat dalam satu pusat layanan '.$productName }}"
     x-bind:data-motion="reduced ? 'reduced' : (running ? 'running' : 'paused')">
    <svg class="tk-v2-beam__scene" viewBox="0 0 560 360" fill="none" aria-hidden="true" focusable="false">
        <defs>
            <pattern id="{{ $uid }}-grid" width="20" height="20" patternUnits="userSpaceOnUse">
                <circle class="tk-v2-beam__grid-dot" cx="1" cy="1" r="0.65" />
            </pattern>
            <radialGradient id="{{ $uid }}-fade">
                <stop offset="0.2" stop-color="white" />
                <stop offset="1" stop-color="black" />
            </radialGradient>
            <mask id="{{ $uid }}-mask"><rect width="560" height="360" fill="url(#{{ $uid }}-fade)" /></mask>
            <filter id="{{ $uid }}-blur" x="-30" y="-30" width="620" height="420" filterUnits="userSpaceOnUse">
                <feGaussianBlur stdDeviation="3" />
            </filter>
            @foreach ($beams as $beam)
                <linearGradient id="{{ $uid }}-pulse-{{ $loop->index }}" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="1" y2="0" data-beam-gradient>
                    <stop offset="0" class="tk-v2-beam__tail" />
                    <stop offset="0.65" class="tk-v2-beam__body" />
                    <stop offset="1" class="tk-v2-beam__tip" />
                </linearGradient>
            @endforeach
        </defs>
        <rect width="560" height="360" fill="url(#{{ $uid }}-grid)" mask="url(#{{ $uid }}-mask)" />
        @foreach ($beams as $beam)
            <path d="{{ $beam }}" class="tk-v2-beam__line" data-beam-line />
            <g class="tk-v2-beam__pulse" data-beam-pulse opacity="0">
                <path d="{{ $beam }}" class="tk-v2-beam__glow" stroke="url(#{{ $uid }}-pulse-{{ $loop->index }})" filter="url(#{{ $uid }}-blur)" />
                <path d="{{ $beam }}" class="tk-v2-beam__core" stroke="url(#{{ $uid }}-pulse-{{ $loop->index }})" />
            </g>
        @endforeach
        @foreach ($channels as $channel)
            <g transform="translate({{ $channel['x'] }} {{ $channel['y'] }})" class="tk-v2-beam__channel" data-channel="{{ $channel['key'] }}">
                <rect width="64" height="64" rx="19" class="tk-v2-beam__tile" />
                <rect width="64" height="64" rx="19" class="tk-v2-beam__arrival" data-beam-arrival />
                <x-tk.channel-icon :channel="$channel['key']" :stroke-width="1.65" size="28" x="18" y="18" class="tk-v2-beam__logo" />
                <title>{{ $channel['name'] }}</title>
            </g>
        @endforeach
        <g transform="translate(238 138)" class="tk-v2-beam__hub">
            <rect x="-6" y="-6" width="96" height="96" rx="31" class="tk-v2-beam__hub-halo" />
            <rect width="84" height="84" rx="25" class="tk-v2-beam__hub-tile" />
            <rect width="84" height="84" rx="25" class="tk-v2-beam__arrival" data-beam-center />
            <image href="{{ $productLogo ?? asset('brand/haluva-symbol.svg') }}" x="16" y="16" width="52" height="52" preserveAspectRatio="xMidYMid meet" />
        </g>
    </svg>
    <div class="tk-v2-beam__controls" x-cloak>
        <x-tk.v2.button variant="ghost" size="sm" x-on:click="toggle()" x-bind:disabled="reduced"
            x-bind:aria-pressed="paused ? 'true' : 'false'" x-bind:aria-label="reduced ? 'Animasi nonaktif sesuai preferensi perangkat' : (paused ? 'Putar animasi ilustrasi' : 'Jeda animasi ilustrasi')">
            <span class="tk-v2-beam__control-content">
                <span x-show="!paused && !reduced" aria-hidden="true"><x-tk.icon name="pause" size="14" /></span>
                <span x-show="paused || reduced" aria-hidden="true"><x-tk.icon name="play" size="14" /></span>
                <span x-text="reduced ? 'Animasi nonaktif' : (paused ? 'Putar animasi' : 'Jeda animasi')">Jeda animasi</span>
            </span>
        </x-tk.v2.button>
    </div>
</div>
