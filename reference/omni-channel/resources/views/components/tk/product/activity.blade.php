{{-- Stateless activity row, shared with the application history panel. --}}
@props(['time'])
<div class="tk-v2-inbox-timeline__item"><span class="tk-v2-inbox-timeline__time">{{ $time }}</span><span>{{ $slot }}</span></div>
