// Native button semantics, with a capture guard before Alpine/Livewire handlers.
export function registerV2Button(Alpine) {
    Alpine.data('tkV2Button', (initialLoading = false) => ({
        busy: initialLoading,
        observer: null,
        form: null,
        onClick: null,
        onSubmit: null,

        init() {
            const button = this.$el;
            const blocked = () => this.busy || button.hasAttribute('data-loading') || button.disabled;
            const stop = (event) => {
                event.preventDefault();
                event.stopImmediatePropagation();
            };

            this.onClick = (event) => {
                if (blocked()) stop(event);
            };
            this.onSubmit = (event) => {
                if (button.type !== 'submit') return;
                if (event.submitter && event.submitter !== button) return;
                if (button.disabled && event.submitter !== button) return;
                if (blocked()) {
                    stop(event);
                    return;
                }

                // Livewire 3 automatically disables every submit button inside
                // a form. Skip only this synchronous traversal so busy buttons
                // keep keyboard focus, as in Affect Clean. Remove before the
                // request/morph; server-rendered labels still update normally.
                if (button.hasAttribute('wire:target') && !button.hasAttribute('wire:ignore')) {
                    button.setAttribute('wire:ignore', '');
                    setTimeout(() => button.removeAttribute('wire:ignore'), 0);
                }
            };
            button.addEventListener('click', this.onClick, { capture: true });
            this.form = button.form;
            this.form?.addEventListener('submit', this.onSubmit, { capture: true });
            this.observer = new MutationObserver(() => {
                this.busy = button.hasAttribute('data-loading');
            });
            this.observer.observe(button, { attributes: true, attributeFilter: ['data-loading'] });
        },

        destroy() {
            this.observer?.disconnect();
            this.$el.removeEventListener('click', this.onClick, { capture: true });
            this.form?.removeEventListener('submit', this.onSubmit, { capture: true });
        },
    }));
}
