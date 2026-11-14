@props(['modules' => [], 'tautan' => true])
{{-- "Dipakai di: Inbox · Konten · …" — lencana modul (Module) sebuah kanal/metode,
     dari ChannelCapabilities. Lencana menaut ke halaman modulnya bila rutenya ada
     (matikan `tautan` bila komponen ini berada di dalam tautan/tombol lain). --}}
@if ($modules !== [])
    <p {{ $attributes->class('tk-v2-admin-form__petunjuk') }} data-dipakai-di style="display: flex; flex-wrap: wrap; gap: 4px; align-items: center">
        <span>Dipakai di:</span>
        @foreach ($modules as $modul)
            @if ($tautan && ($url = $modul->url()))
                <a href="{{ $url }}" wire:navigate data-modul="{{ $modul->value }}"><x-tk.v2.badge variant="neutral">{{ $modul->label() }}</x-tk.v2.badge></a>
            @else
                <x-tk.v2.badge variant="neutral" data-modul="{{ $modul->value }}">{{ $modul->label() }}</x-tk.v2.badge>
            @endif
        @endforeach
    </p>
@endif
