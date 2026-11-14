@props(['workspace' => false])
@if ($workspace && ($customFavicon = \App\Support\WorkspaceSettings::faviconUrl()))
    <link rel="icon" href="{{ $customFavicon }}">
@else
    <link rel="icon" href="{{ asset('brand/haluva-symbol.svg') }}" type="image/svg+xml">
    <link rel="alternate icon" href="{{ asset('favicon.ico') }}" type="image/x-icon">
    <link rel="apple-touch-icon" href="{{ asset('icons/apple-touch-icon.png') }}" sizes="180x180">
@endif
