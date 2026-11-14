@props(['label' => null])
@php
    $productName = \App\Support\WorkspaceSettings::name();
    $productLogo = \App\Support\WorkspaceSettings::logoUrl() ?? asset('brand/haluva-symbol.svg');
    $channels = [
        ['whatsapp', 'WhatsApp', 58, 62], ['instagram', 'Instagram', 58, 150], ['messenger', 'Messenger', 58, 238],
        ['telegram', 'Telegram', 422, 62], ['email', 'Email', 422, 150], ['chat', 'Live chat', 422, 238],
    ];
    $paths = [
        'M82 62 H114 Q124 62 124 72 V123 Q124 133 134 133 H164',
        'M82 150 H164',
        'M82 238 H114 Q124 238 124 228 V177 Q124 167 134 167 H164',
        'M398 62 H366 Q356 62 356 72 V123 Q356 133 346 133 H316',
        'M398 150 H316',
        'M398 238 H366 Q356 238 356 228 V177 Q356 167 346 167 H316',
    ];
    $slides = [
        ['Semua kanal. Satu ruang kerja.', 'Satukan percakapan dari WhatsApp, media sosial, email, dan live chat di '.$productName.'.', 'Terhubung dalam satu platform', 'Kanal menyatu'],
        ['Lihat layanan dengan lebih jelas.', 'Pantau percakapan, waktu respons, dan kinerja tim tanpa kehilangan gambaran besarnya.', 'Konteks yang membantu tim melangkah', 'Laporan kinerja'],
        ['Setiap pesan punya tindak lanjut.', 'Bagikan percakapan ke agen yang tepat. Ikuti perkembangannya hingga layanan selesai.', 'Dari pesan masuk sampai selesai', 'Alur layanan'],
    ];
@endphp
<aside {{ $attributes->class(['tk-v2-auth__cover', 'tk-v2-auth__cover--showcase']) }} x-data="tkV2AuthShowcase" wire:ignore
    aria-roledescription="karosel" aria-label="{{ $label ?? 'Sorotan '.$productName }}"
    x-bind:data-motion="reduced ? 'reduced' : (running ? 'running' : 'paused')"
    x-on:focusin="$event.target.matches(':focus-visible') ? hold() : release()" x-on:focusout="if (!$el.contains($event.relatedTarget)) release()">
    <div class="tk-v2-showcase">
        <div class="tk-v2-showcase__slides">
        @foreach ($slides as $index => [$title, $description, $caption, $shortLabel])
            <section class="tk-v2-showcase__slide" data-slide data-index="{{ $index }}" data-state="{{ $index === 0 ? 'active' : 'idle' }}"
                x-bind:data-state="active === {{ $index }} ? 'active' : 'idle'" x-bind:aria-hidden="active !== {{ $index }}"
                aria-roledescription="slide" aria-label="{{ $index + 1 }} dari 3: {{ $shortLabel }}">
                <div class="tk-v2-showcase__scene" data-enter aria-hidden="true">
                @if ($index === 0)
                    <svg class="tk-v2-showcase__network" viewBox="0 0 480 300" fill="none" focusable="false">
                        @foreach ($paths as $path)
                            <path d="{{ $path }}" class="tk-v2-showcase__wire" />
                            <g class="tk-v2-showcase__signal" data-signal>
                                <path d="{{ $path }}" pathLength="1" class="tk-v2-showcase__signal-glow" />
                                <path d="{{ $path }}" pathLength="1" />
                            </g>
                        @endforeach
                        @foreach ([14, 286] as $y)
                            <circle cx="58" cy="{{ $y }}" r="19" class="tk-v2-showcase__ghost" />
                            <circle cx="422" cy="{{ $y }}" r="19" class="tk-v2-showcase__ghost" />
                        @endforeach
                        @foreach ($channels as [$channel, $channelName, $x, $y])
                            <g data-node data-channel="{{ $channel }}">
                                <circle cx="{{ $x }}" cy="{{ $y }}" r="28" class="tk-v2-showcase__node-ring" data-node-ring />
                                <circle cx="{{ $x }}" cy="{{ $y }}" r="23" class="tk-v2-showcase__node" />
                                <x-tk.channel-icon :channel="$channel" size="22" :x="$x - 11" :y="$y - 11" class="tk-v2-showcase__channel-icon" />
                                <title>{{ $channelName }}</title>
                            </g>
                        @endforeach
                        <g class="tk-v2-showcase__hub" data-hub>
                            <rect x="158" y="105" width="164" height="90" rx="24" class="tk-v2-showcase__hub-halo" />
                            <rect x="164" y="111" width="152" height="78" rx="18" class="tk-v2-showcase__hub-card" />
                            <image href="{{ $productLogo }}" x="181" y="132" width="36" height="36" preserveAspectRatio="xMidYMid meet" />
                            <foreignObject x="226" y="129" width="78" height="45">
                                <div xmlns="http://www.w3.org/1999/xhtml" class="tk-v2-showcase__hub-wordmark">
                                    @if (\App\Support\WorkspaceSettings::logoUrl())
                                        <strong>{{ $productName }}</strong>
                                    @else
                                        <strong>Haluva</strong><span>Omnichannel</span>
                                    @endif
                                </div>
                            </foreignObject>
                        </g>
                    </svg>
                @elseif ($index === 1)
                    <div class="tk-v2-showcase__window">
                        <div class="tk-v2-showcase__window-rail"><img src="{{ $productLogo }}" alt="" /><x-tk.icon name="home" size="14" /><x-tk.icon name="chat-bubble-left-right" size="14" /><x-tk.icon name="chart-bar" size="14" /></div>
                        <div class="tk-v2-showcase__window-body">
                            <div class="tk-v2-showcase__window-head"><strong>Ringkasan layanan</strong><span>Minggu ini <x-tk.icon name="chevron-down" size="10" /></span></div>
                            <div class="tk-v2-showcase__kpis"><div><small>Percakapan</small><strong>1.284</strong></div><div><small>Respons pertama</small><strong>4 mnt</strong></div><div><small>Selesai</small><strong>95%</strong></div></div>
                            <div class="tk-v2-showcase__chart-title">Volume percakapan <span>7 hari terakhir</span></div>
                            <div class="tk-v2-showcase__chart">@foreach ([38, 55, 42, 68, 50, 78, 62] as $height)<span data-bar style="height: {{ $height }}%"></span>@endforeach</div>
                            <div class="tk-v2-showcase__chart-days">@foreach (['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'] as $day)<span>{{ $day }}</span>@endforeach</div>
                            <div class="tk-v2-showcase__window-note"><span></span>Semua kanal dalam satu ringkasan</div>
                        </div>
                    </div>
                @else
                    <div class="tk-v2-showcase__execution" data-flow-state="0">
                        <div class="tk-v2-showcase__orb" data-orb><img src="{{ $productLogo }}" alt="" /></div>
                        <div class="tk-v2-showcase__journey">
                            <div class="tk-v2-showcase__track"><span data-progress></span><i data-packet></i></div>
                            <div class="tk-v2-showcase__flow">
                                @foreach ([['chat-bubble-left-right', 'Pesan masuk'], ['users', 'Ditugaskan'], ['sparkles', 'Diproses'], ['check-circle', 'Selesai']] as [$icon, $stepLabel])
                                    <div class="tk-v2-showcase__step" data-step><span class="tk-v2-showcase__step-icon"><x-tk.icon :name="$icon" size="19" /><span class="tk-v2-showcase__step-check"><x-tk.icon name="check" size="12" /></span></span><span>{{ $stepLabel }}</span></div>
                                @endforeach
                            </div>
                        </div>
                        <div class="tk-v2-showcase__status" aria-hidden="true">
                            @foreach (['Pesan baru diterima', 'Diteruskan ke petugas', 'Petugas menangani pesan', 'Percakapan selesai'] as $status)
                                <span data-flow-caption>{{ $status }}</span>
                            @endforeach
                        </div>
                    </div>
                @endif
                </div>
                <div class="tk-v2-showcase__copy" data-enter>
                    <span class="tk-v2-showcase__mark" aria-hidden="true">&ldquo;</span>
                    <h2>{{ $title }}</h2>
                    <p>{{ $description }}</p>
                </div>
                <div class="tk-v2-showcase__signature" data-enter>
                    <img src="{{ $productLogo }}" alt="" />
                    <strong>{{ $productName }}</strong>
                    <span>{{ $caption }}</span>
                </div>
            </section>
        @endforeach
        </div>
        <div class="tk-v2-showcase__footer">
            <span class="tk-v2-showcase__example">Ilustrasi produk · data contoh</span>
            <div class="tk-v2-showcase__dots" role="group" aria-label="Pilih sorotan produk">
                <span class="tk-v2-showcase__indicator" aria-hidden="true" x-bind:style="`transform: translateX(${active * 24}px)`"><span class="tk-v2-showcase__indicator-fill" data-slide-progress></span></span>
                @foreach ($slides as $index => $slide)
                    <button type="button" class="tk-v2-showcase__dot" x-bind:aria-current="active === {{ $index }} ? 'true' : null"
                        x-on:click="goTo({{ $index }})" aria-label="Tampilkan slide {{ $index + 1 }}: {{ $slide[3] }}"></button>
                @endforeach
            </div>
            <button type="button" class="tk-v2-showcase__pause" x-on:click="toggle()" x-bind:disabled="reduced || !motionAvailable"
                x-bind:aria-pressed="paused ? 'true' : 'false'" x-bind:aria-label="!motionAvailable ? 'Ilustrasi statis' : (reduced ? 'Animasi nonaktif sesuai preferensi perangkat' : (paused ? 'Putar animasi sorotan' : 'Jeda animasi sorotan'))">
                <span x-show="!paused && !reduced"><x-tk.icon name="pause" size="14" /></span><span x-show="paused || reduced" x-cloak><x-tk.icon name="play" size="14" /></span>
            </button>
        </div>
    </div>
</aside>
