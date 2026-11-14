{{-- Entry khusus halaman yang sudah dimigrasikan; tidak memuat app-shell.css. --}}
<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="csrf-token" content="{{ csrf_token() }}">
    <meta name="referrer" content="no-referrer">
    <meta name="theme-color" content="{{ \App\Support\WorkspaceTheme::metaColor() }}">
    <x-tk.favicon :workspace="true" />
    <title>{{ filled($title ?? null) ? $title.' — '.config('app.name') : config('app.name') }}</title>
    @vite(['resources/css/design-system/v2.css', 'resources/js/app-shell.js'])
    @livewireStyles
    {{ \App\Support\WorkspaceTheme::styleTag() }}
</head>
<body class="tk-v2 tk-v2-page">
    {{ $slot }}
    <x-tk.v2.toast />
    @stack('scripts')
    @livewireScriptConfig
</body>
</html>
