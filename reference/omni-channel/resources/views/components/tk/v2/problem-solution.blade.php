@props(['number', 'title', 'impact', 'solution' => null])
<article class="tk-v2-problem">
    <div class="tk-v2-problem__pain"><span class="tk-v2-problem__number">{{ $number }}</span><div><h3>{{ $title }}</h3><p class="tk-v2-public-copy">{{ $impact }}</p></div></div>
    @if ($solution)<div class="tk-v2-problem__answer"><span class="tk-v2-problem__marker"><x-tk.icon name="arrow-right" size="18" /></span><div><p class="tk-v2-public-copy">{{ $solution }}</p></div></div>@endif
</article>
