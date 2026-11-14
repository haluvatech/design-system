// A presentation adapter: verification, sessions and redirect destinations stay
// entirely on the server. Only a server-confirmed redirect can show success.
export function registerV2OtpBridge(Alpine, Livewire) {
    const adapters = new Set();
    const notify = (adapter, status, message) => {
        const otp = adapter.element.querySelector('.tk-v2-otp-input');
        if (otp?.isConnected) otp.dispatchEvent(new CustomEvent('otp-status', { detail: { status, message } }));
    };

    Alpine.data('tkV2OtpBridge', (property = 'code', action = 'verifyCode') => ({
        adapter: null,
        form: null,
        onSubmit: null,

        init() {
            this.adapter = { componentId: this.$wire.$id, element: this.$el, property, action, pending: false };
            adapters.add(this.adapter);
            this.form = this.$el.closest('form');
            this.onSubmit = (event) => {
                if (this.adapter.pending) {
                    event.preventDefault();
                    event.stopImmediatePropagation();
                    return;
                }
                this.sync(this.$el.querySelector('.tk-v2-otp-input__input')?.value ?? '');
                this.adapter.pending = true;
                notify(this.adapter, 'verifying');
            };
            this.form?.addEventListener('submit', this.onSubmit, { capture: true });
        },

        sync(value) { this.$wire.set(property, value, false); },
        complete() { if (!this.adapter.pending) this.form?.requestSubmit(); },

        destroy() {
            adapters.delete(this.adapter);
            this.form?.removeEventListener('submit', this.onSubmit, { capture: true });
        },
    }));

    Livewire.hook('commit', ({ component, commit, fail }) => {
        const active = [...adapters].filter((a) => a.componentId === component.id && commit.calls.some((call) => call.method === a.action));
        active.forEach((a) => { a.pending = true; notify(a, 'verifying'); });
        fail(() => active.forEach((a) => {
            a.pending = false;
            notify(a, 'error', 'Kode belum dapat diperiksa. Silakan coba lagi.');
        }));
    });

    // Livewire 3 awaits this hook before processing its own redirect effects.
    // Do not change/synthesize URLs or mutate the authentication response.
    Livewire.hook('payload.intercept', async ({ components }) => {
        let confirmedSuccess = false;
        components.forEach(({ snapshot: encoded, effects }) => {
            const snapshot = JSON.parse(encoded);
            [...adapters].filter((a) => a.pending && a.componentId === snapshot.memo.id).forEach((a) => {
                const error = snapshot.memo.errors?.[a.property];
                if (error) {
                    a.pending = false;
                    notify(a, 'error', Array.isArray(error) ? error[0] : error);
                } else if (effects.redirect) {
                    notify(a, 'success');
                    confirmedSuccess = true;
                } else {
                    a.pending = false;
                    notify(a, 'idle');
                }
            });
        });
        if (confirmedSuccess && !globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
            await new Promise((resolve) => setTimeout(resolve, 1000));
        }
    });
}
