<?php

namespace Haluvatech\DesignSystem;

use Illuminate\Support\Facades\Blade;
use Illuminate\Support\ServiceProvider;

class DesignSystemServiceProvider extends ServiceProvider
{
    public function boot(): void
    {
        Blade::anonymousComponentPath(__DIR__ . '/../views/components', 'haluva');

        $this->publishes([
            __DIR__ . '/../../styles' => public_path('vendor/haluvatech-design-system'),
        ], 'haluvatech-design-system-assets');
    }
}

