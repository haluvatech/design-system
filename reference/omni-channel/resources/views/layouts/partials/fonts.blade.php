{{-- Public documents remain readable with system fonts when no assets are built. --}}
@if (is_file(public_path('hot')) || is_file(public_path('build/manifest.json')))
    @vite('resources/css/fonts.css')
@endif
