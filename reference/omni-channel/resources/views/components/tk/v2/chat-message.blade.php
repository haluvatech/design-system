@props(['outgoing' => false, 'failed' => false, 'sender' => 'Pelanggan', 'time' => '', 'datetime' => null, 'status' => null])
<article {{ $attributes->class(['tk-v2-chat-message', 'tk-v2-chat-message--outgoing' => $outgoing, 'tk-v2-chat-message--failed' => $failed]) }} aria-label="Pesan dari {{ $sender }}">
    <div class="tk-v2-chat-message__row">
        @unless($outgoing)<span class="tk-v2-chat-message__avatar" aria-hidden="true">{{ mb_substr($sender, 0, 1) }}</span>@endunless
        <div class="tk-v2-chat-message__content"><span class="tk-v2-chat-message__sender">{{ $sender }}</span><div class="tk-v2-chat-message__bubble">{{ $slot }}</div>
            <div class="tk-v2-chat-message__meta"><time @if($datetime) datetime="{{ $datetime }}" @endif>{{ $time }}</time>
                @if($outgoing && $status)
                    <span class="tk-v2-chat-message__receipt" aria-label="{{ match($status) { 'read' => 'Dibaca', 'delivered' => 'Terkirim ke perangkat', 'failed' => 'Gagal terkirim', 'pending', 'sending' => 'Mengirim', default => 'Terkirim' } }}">
                        <x-tk.icon :name="$status === 'failed' ? 'exclamation-circle' : (in_array($status, ['pending', 'sending']) ? 'clock' : 'check')" size="12" />
                        {{ match($status) { 'read' => 'Dibaca', 'delivered' => 'Terkirim ke perangkat', 'failed' => 'Gagal terkirim', 'pending', 'sending' => 'Mengirim…', default => 'Terkirim' } }}
                        <span class="tk-v2-inbox-visually-hidden">{{ $status }}</span>
                    </span>
                @endif
            </div>
        </div>
    </div>
    {{ $failure ?? '' }}
</article>
