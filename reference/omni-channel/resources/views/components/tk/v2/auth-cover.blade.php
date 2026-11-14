@props([
    'id' => 'auth-cover-title',
    'title' => 'Semua percakapan, satu tempat.',
    'description' => 'Kelola WhatsApp, media sosial, email, dan live chat dalam satu ruang kerja.',
])
<aside {{ $attributes->class(['tk-v2-auth__cover']) }} aria-labelledby="{{ $id }}">
    <div class="tk-v2-auth__cover-content">
        {{ $slot }}
        <div class="tk-v2-auth__cover-copy">
            <h2 class="tk-v2-auth__cover-title" id="{{ $id }}">{{ $title }}</h2>
            <p class="tk-v2-auth__cover-description">{{ $description }}</p>
        </div>
    </div>
</aside>
