@props([
    'mediaType' => null,
    'mediaUrl' => null,
    'thumbnailUrl' => null,
    'caption' => null,
    'permalink' => null,
    'timestamp' => null,
    'platform' => null,
    'metrics' => [],
])
{{--
    Kartu postingan lintas kanal (Konten, Kreator, Analitik, Pantauan).
    Foto → gambar; video/reel → <video> dengan thumbnail sebagai poster dan
    bisa diputar; teks saja → kartu tanpa media. Tombol aksi lewat slot
    `aksi`. Bungkus beberapa kartu dengan <div class="tk-v2-post-grid">.

    mediaType mengikuti nilai Meta (IMAGE, VIDEO, REELS, CAROUSEL_ALBUM, TEXT)
    — tidak peka huruf besar/kecil; untuk carousel kirim media pertamanya.
--}}
@php
    $jenis = strtoupper((string) $mediaType);
    $video = in_array($jenis, ['VIDEO', 'REELS', 'REEL'], true);
    $poster = $thumbnailUrl ?: ($video ? null : $mediaUrl);
    $waktu = $timestamp ? \Illuminate\Support\Carbon::parse($timestamp)->timezone('Asia/Jakarta')->translatedFormat('d M Y H:i') : null;
@endphp
<article {{ $attributes->class('tk-v2-post-card') }}>
    @if ($video && $mediaUrl)
        <div class="tk-v2-post-card__media">
            <video controls preload="none" playsinline @if ($poster) poster="{{ $poster }}" @endif src="{{ $mediaUrl }}">
                <a href="{{ $mediaUrl }}" target="_blank" rel="noopener noreferrer">Putar video</a>
            </video>
        </div>
    @elseif ($poster)
        <div class="tk-v2-post-card__media">
            <img src="{{ $poster }}" alt="{{ \Illuminate\Support\Str::limit((string) $caption, 120) ?: 'Foto postingan' }}" loading="lazy">
            @if ($jenis === 'CAROUSEL_ALBUM')<span class="tk-v2-post-card__badge">Carousel</span>@endif
            @if ($video)<span class="tk-v2-post-card__badge">Video</span>@endif
        </div>
    @endif
    <div class="tk-v2-post-card__body">
        @if ($platform || $waktu)
            <p class="tk-v2-post-card__meta">{{ collect([$platform, $waktu])->filter()->implode(' · ') }}</p>
        @endif
        <p class="tk-v2-post-card__caption">{{ \Illuminate\Support\Str::limit((string) $caption, 220) ?: 'Tanpa keterangan' }}</p>
        @if ($metrics !== [])
            <dl class="tk-v2-post-card__metrics">
                @foreach ($metrics as $label => $nilai)
                    <div><dt>{{ $label }}</dt><dd>{{ is_numeric($nilai) ? number_format((float) $nilai, 0, ',', '.') : ($nilai ?? '—') }}</dd></div>
                @endforeach
            </dl>
        @endif
        @if ($permalink || isset($aksi))
            <div class="tk-v2-post-card__actions">
                @if ($permalink)
                    <a href="{{ $permalink }}" target="_blank" rel="noopener noreferrer" class="tk-v2-post-card__link">Buka postingan</a>
                @endif
                {{ $aksi ?? '' }}
            </div>
        @endif
    </div>
</article>
