{{--
    Layout tamu shell /app (#98): kartu di tengah kanvas navy instansi.
    Dipakai halaman login dan tantangan MFA lewat #[Layout('layouts.tamu')].
--}}
<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="csrf-token" content="{{ csrf_token() }}">
    <meta name="theme-color" content="{{ \App\Support\WorkspaceTheme::metaColor() }}">
    {{-- #131 — lihat layouts/app.blade.php: favicon dari WorkspaceSettings bila ada. --}}
    <x-tk.favicon :workspace="true" />
    <title>{{ filled($title ?? null) ? $title.' — '.config('app.name') : config('app.name') }}</title>
    @vite(['resources/css/design-system/workspace.css', 'resources/js/app-shell.js'])
    @livewireStyles
    {{-- #36 — lihat layouts/app.blade.php: tema & CSS kustom workspace bila tenant dikenali. --}}
    {{ \App\Support\WorkspaceTheme::styleTag() }}
</head>
<body class="tk-v2 tk-v2-page">
    <main class="tk-v2-admin-tamu">
        {{ $slot }}
    </main>

    <x-tk.v2.toast application />

    @stack('scripts')
    @livewireScriptConfig
</body>
</html>
