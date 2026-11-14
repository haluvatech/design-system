@props(['label' => 'Semua kanal. Satu Inbox.'])
<figure {{ $attributes->class('tk-v2-convergence') }} data-channel-convergence data-phase="unified" data-light-state="complete" data-paused="true">
    <div class="tk-v2-convergence__scene" aria-hidden="true" inert>
        <div class="tk-v2-convergence__source">
            <span class="tk-v2-public-label">Banyak aplikasi</span>
            <div class="tk-v2-convergence__wheel">
                @foreach (['whatsapp' => 'WhatsApp', 'instagram' => 'Instagram', 'telegram' => 'Telegram', 'messenger' => 'Messenger', 'email' => 'Email', 'chat' => 'Live chat'] as $channel => $name)
                    <div class="tk-v2-convergence__app" data-wheel-row data-active="{{ $loop->index === 2 ? 'true' : 'false' }}" data-channel="{{ $channel }}" style="--row-offset: {{ $loop->index - 2 }}"><x-tk.channel-icon :channel="$channel" size="20" /><span>{{ $name }}</span></div>
                @endforeach
            </div>
        </div>
        <div class="tk-v2-convergence__bridge"><x-tk.v2.light-trail /></div>
        <div class="tk-v2-convergence__destination">
            <span class="tk-v2-public-label">Satu platform</span>
            <div class="tk-v2-convergence__inbox"><x-tk.v2.light-trail shape="border" />
                <div class="tk-v2-convergence__header"><span class="tk-v2-public-brand__mark"><x-tk.v2.product-logo /></span><div><strong>{{ config('marketing.product_name') }}</strong><span>Inbox tim layanan</span></div><x-tk.icon name="inbox" size="18" /></div>
                @foreach ([['whatsapp', 'Nadia Putri', 'Bagaimana status permohonan saya?', '09.41'], ['instagram', 'Raka Pratama', 'Saya ingin bertanya tentang layanan.', '09.38'], ['telegram', 'Sari Utami', 'Terima kasih atas informasinya.', '09.35']] as [$channel, $name, $message, $time])
                    <div class="tk-v2-convergence__message"><span class="tk-v2-convergence__channel" data-channel="{{ $channel }}"><x-tk.channel-icon :channel="$channel" size="18" /></span><div><strong>{{ $name }}</strong><span>{{ $message }}</span></div><time>{{ $time }}</time></div>
                @endforeach

            </div>
        </div>
        <svg class="tk-v2-convergence__cursor" viewBox="0 0 28 32" width="28" height="32" fill="none"><path d="M4 2L23 18L14 19L10 28L4 2Z" fill="currentColor" stroke="var(--tk-v2-canvas)" stroke-width="2" stroke-linejoin="round" /></svg>
        <span class="tk-v2-convergence__click"></span>
    </div>
    <figcaption class="tk-v2-convergence__caption"><div><strong>{{ $label }}</strong><p class="tk-v2-public-small">Ilustrasi · data contoh</p></div><button class="tk-v2-button" data-variant="ghost" data-size="md" type="button" data-convergence-toggle aria-pressed="false" aria-label="Jeda ilustrasi perpindahan aplikasi" hidden><span data-convergence-label>Jeda</span></button></figcaption>
</figure>
