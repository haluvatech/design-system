@props(['danger' => false])
<div {{ $attributes->class(['tk-v2-notice', 'tk-v2-notice--danger' => $danger]) }} role="alert">
    <x-tk.icon name="exclamation-circle" size="18" />
    <div>{{ $slot }}</div>
</div>
