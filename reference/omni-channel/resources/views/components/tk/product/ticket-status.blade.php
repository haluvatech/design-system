@props(['value', 'kind' => 'status'])
@php
    if (! in_array($kind, ['status', 'sla'], true)) throw new InvalidArgumentException('Invalid ticket badge kind.');
    $labels = $kind === 'sla' ? \App\Support\TicketPresentation::SLA : \App\Support\TicketPresentation::STATUS;
@endphp
<x-tk.v2.status :variant="\App\Support\TicketPresentation::variant($value, $kind)">{{ $labels[$value] ?? $value }}</x-tk.v2.status>
