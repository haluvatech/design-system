@props(['title', 'description'])
<div class="tk-v2-admin-otm__isi">
    <p class="tk-v2-admin-otm__judul">{{ $title }}</p>
    <p class="tk-v2-admin-otm__desc">{{ $description }}</p>
    {{ $slot }}
</div>
