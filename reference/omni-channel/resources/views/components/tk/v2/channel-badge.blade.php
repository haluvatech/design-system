@props(['channel', 'label' => null])
@php
    $labels = ['whatsapp' => 'WhatsApp Business', 'instagram' => 'Instagram', 'messenger' => 'Messenger', 'telegram' => 'Telegram', 'email' => 'Email', 'chat' => 'Live chat'];
    if ($label !== null && trim($label) === '') throw new InvalidArgumentException('Channel badge requires visible text.');
    if (! isset($labels[$channel])) throw new InvalidArgumentException('Unsupported channel badge.');
@endphp
<span {{ $attributes->class('tk-v2-channel-badge') }} data-channel="{{ $channel }}">
    <x-tk.channel-icon :channel="$channel" size="18" />
    <span>{{ $label ?? $labels[$channel] }}</span>
</span>
