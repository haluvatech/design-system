@props(['placeholder' => 'Cari…', 'label' => 'Pencarian global'])
<button type="button" {{ $attributes->class('tk-v2-search__pemicu')->merge(['aria-label' => $label]) }}>
    <x-tk.icon name="magnifying-glass" size="16" />
    <span class="tk-v2-search__pemicu-teks">{{ $placeholder }}</span>
    <span class="tk-v2-search__shortcut" aria-hidden="true"><kbd class="tk-v2-search__kbd" x-text="/Mac|iPhone|iPad/.test(navigator.platform) ? '⌘' : 'Ctrl'">Ctrl</kbd><kbd class="tk-v2-search__kbd">K</kbd></span>
</button>
