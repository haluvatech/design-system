<a {{ $attributes->class('tk-v2-shellbar__workspace') }} href="{{ route('app.home') }}" wire:navigate aria-label="{{ \App\Support\WorkspaceSettings::name() }}">
    @if($logoUrl = \App\Support\WorkspaceSettings::logoUrl())
        <img src="{{ $logoUrl }}" alt="Logo workspace" class="tk-v2-shellbar__logo">
        <span>{{ \App\Support\WorkspaceSettings::name() }}</span>
    @else
        <x-tk.brand-symbol :size="26" />
        <span class="tk-v2-shellbar__wordmark"><strong>Haluva</strong><small>Omnichannel</small></span>
    @endif
</a>
