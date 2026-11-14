/** Provider sizes: flexible needs 300px; compact fits narrow auth forms without scaling. */
export function createV2Turnstile(sitekey, action, environment = globalThis) {
    let observer;
    let ready;
    let destroyed = false;
    let generation = 0;

    return {
        widget: null,
        size: null,

        init() {
            ready = () => this.mountWidget();
            environment.addEventListener('tk-v2-turnstile-ready', ready);
            this.$nextTick(() => {
                if (destroyed) return;
                if (environment.ResizeObserver) {
                    observer = new environment.ResizeObserver(() => this.mountWidget());
                    observer.observe(this.$el);
                }
                this.mountWidget();
            });
        },

        mountWidget() {
            if (destroyed || !environment.turnstile) return;
            const width = this.$el.getBoundingClientRect().width;
            if (width <= 0) return;
            const size = width < 300 ? 'compact' : 'flexible';
            if (this.widget !== null && this.size === size) return;
            const current = ++generation;
            if (this.widget !== null) {
                this.$wire.set('turnstileToken', '', false);
                environment.turnstile.remove(this.widget);
            }
            this.size = size;
            this.widget = environment.turnstile.render(this.$refs.widget, {
                sitekey, action, language: 'id', size,
                callback: (token) => {
                    if (!destroyed && current === generation) this.$wire.set('turnstileToken', token, false);
                },
                'expired-callback': () => {
                    if (!destroyed && current === generation) this.resetWidget();
                },
                'error-callback': () => {
                    if (!destroyed && current === generation) this.$wire.set('turnstileToken', '', false);
                },
            });
        },

        resetWidget() {
            this.$wire.set('turnstileToken', '', false);
            if (environment.turnstile && this.widget !== null) environment.turnstile.reset(this.widget);
        },

        destroy() {
            destroyed = true;
            generation++;
            observer?.disconnect();
            environment.removeEventListener('tk-v2-turnstile-ready', ready);
            if (environment.turnstile && this.widget !== null) environment.turnstile.remove(this.widget);
        },
    };
}

export function registerV2Turnstile(Alpine) {
    Alpine.data('tkV2Turnstile', (sitekey, action) => createV2Turnstile(sitekey, action));
}
