@props(['id', 'steps', 'label' => 'Cerita alur omnichannel, gulir untuk mengikuti tahapan'])
@php
    if (count($steps) === 0) throw new InvalidArgumentException('A scroll story needs at least one step.');
@endphp
<div {{ $attributes->class(['tk-v2-scroll-story']) }} data-scroll-story role="region" aria-label="{{ $label }}">
    <div class="tk-v2-scroll-story__layout">
        <div class="tk-v2-scroll-story__copy">
            <p class="tk-v2-scroll-story__hint"><x-tk.icon name="chevron-down" size="16" />Gulir halaman untuk mengikuti alurnya</p>
            <ol class="tk-v2-scroll-story__list">
                @foreach ($steps as $step)
                    <li class="tk-v2-scroll-story__step" id="{{ $id }}-step-{{ $loop->index }}" data-story-step="{{ $loop->index }}" @if ($loop->first) aria-current="step" @endif>
                        <span class="tk-v2-eyebrow">{{ str_pad($loop->iteration, 2, '0', STR_PAD_LEFT) }} / {{ str_pad(count($steps), 2, '0', STR_PAD_LEFT) }} · {{ $step['title'] }}</span>
                        <h3>{{ $step['headline'] }}</h3>
                        <p class="tk-v2-public-copy">{{ $step['description'] }}</p>
                        <p class="tk-v2-scroll-story__outcome">{{ $step['outcome'] }}</p>
                        <div class="tk-v2-scroll-story__mobile-preview">
                            <p class="tk-v2-scroll-story__bar">Pratinjau · {{ $step['title'] }}<span class="tk-v2-public-tag">Data contoh</span></p>
                            @if ($step['previewStep'] === null)
                                {{ ${'mobileVisual'.$loop->index} ?? '' }}
                            @else
                                <iframe class="tk-v2-scroll-story__frame" data-mobile-story-frame data-preview-src="{{ route('marketing.showcase', ['mode' => 'tour', 'step' => $step['previewStep']]) }}" title="{{ $step['title'] }} · pratinjau dengan data contoh" sandbox="allow-same-origin" tabindex="-1" inert></iframe>
                                <p class="tk-v2-public-small tk-v2-scroll-story__feedback" data-mobile-story-feedback>Contoh tampilan produk untuk tahap ini.</p>
                            @endif
                        </div>
                    </li>
                @endforeach
            </ol>
        </div>
        <div class="tk-v2-scroll-story__preview">
            <div class="tk-v2-scroll-story__bar"><span class="tk-v2-public-dot"></span>{{ config('marketing.product_name') }}<span class="tk-v2-public-tag">Data contoh</span></div>
            <div class="tk-v2-scroll-story__tabs" role="tablist" aria-label="Pilih tahap alur omnichannel" data-story-tabs hidden style="grid-template-columns: repeat({{ count($steps) }}, minmax(0, 1fr))">
                @foreach ($steps as $step)
                    <button type="button" role="tab" class="tk-v2-scroll-story__tab" id="{{ $id }}-tab-{{ $loop->index }}" aria-label="Tahap {{ $loop->iteration }}: {{ $step['title'] }}" aria-controls="{{ $id }}-panel" aria-selected="{{ $loop->first ? 'true' : 'false' }}" tabindex="{{ $loop->first ? '0' : '-1' }}" data-story-tab="{{ $loop->index }}" data-title="{{ $step['title'] }}" data-preview-url="{{ $step['previewStep'] === null ? '' : route('marketing.showcase', ['mode' => 'tour', 'step' => $step['previewStep']]) }}"><span>{{ str_pad($loop->iteration, 2, '0', STR_PAD_LEFT) }}</span>{{ $step['label'] }}</button>
                @endforeach
            </div>
            <div class="tk-v2-scroll-story__panel" id="{{ $id }}-panel" role="tabpanel" aria-labelledby="{{ $id }}-tab-0" tabindex="0" data-story-panel>
                {{ $visuals ?? '' }}
                <iframe class="tk-v2-scroll-story__frame" data-story-frame title="Pratinjau produk dengan data contoh, tanpa akses data organisasi" sandbox="allow-same-origin" tabindex="-1" inert hidden></iframe>
                <p class="tk-v2-scroll-story__feedback tk-v2-public-small" data-story-feedback hidden>Pratinjau belum dapat dimuat. Pilih tahap lain untuk mencoba kembali atau minta demo bersama tim kami.</p>
            </div>
            <p class="tk-v2-scroll-story__status" data-story-status aria-live="polite" aria-atomic="true">Tahap 1 dari {{ count($steps) }} · {{ $steps[0]['title'] }}</p>
        </div>
    </div>
</div>
