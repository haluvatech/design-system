// Blade/Alpine adaptation of the supplied Affect UI Frost Cloud illustration.
// Only pointer coordinates and field focus are observed; credentials are never read.
export function createV2AuthCloud() {
    let observer, media, scope, eyes;
    let frame = null;
    let destroyed = false;
    let target = { x: 0, y: 0 };
    let onMove, onFocus, onLeave, onVisibility, onMotion;

    return {
        paused: false, reduced: false, visible: false, documentVisible: true,
        running: false, privateField: false,

        init() {
            media = window.matchMedia('(prefers-reduced-motion: reduce)');
            this.reduced = media.matches;
            this.documentVisible = !document.hidden;
            scope = this.$el.closest('[data-auth-cloud-scope], .tk-v2-auth') ?? this.$el;
            eyes = this.$el.querySelector('[data-cloud-eyes]');
            onMove = (event) => {
                if (!this.running || this.privateField || event.pointerType === 'touch') return;
                const rect = this.$el.getBoundingClientRect();
                if (!rect.width || !rect.height) return;
                target = {
                    x: Math.max(-1, Math.min(1, (event.clientX - rect.left - rect.width / 2) / (rect.width / 2))),
                    y: Math.max(-1, Math.min(1, (event.clientY - rect.top - rect.height / 2) / (rect.height / 2))),
                };
                if (frame === null) frame = requestAnimationFrame(() => {
                    frame = null;
                    if (this.running && !this.privateField && !destroyed) {
                        eyes?.setAttribute('transform', `translate(${target.x * 12} ${target.y * 7})`);
                    }
                });
            };
            onFocus = (event) => {
                const field = event.type === 'focusout' ? event.relatedTarget : event.target;
                // The stable wrapper also covers a password revealed using its toggle.
                this.privateField = Boolean(field && scope.contains(field)
                    && field.closest?.('.tk-v2-field__control')?.querySelector('.tk-v2-input--password'));
                if (this.privateField) this.center();
            };
            onLeave = () => this.center();
            onVisibility = () => { this.documentVisible = !document.hidden; this.sync(); };
            onMotion = (event) => { this.reduced = event.matches; this.sync(); };
            document.addEventListener('pointermove', onMove, { passive: true });
            document.addEventListener('pointerleave', onLeave);
            document.addEventListener('visibilitychange', onVisibility);
            scope.addEventListener('focusin', onFocus);
            scope.addEventListener('focusout', onFocus);
            media.addEventListener('change', onMotion);
            onFocus({ target: document.activeElement });
            observer = new IntersectionObserver(([entry]) => {
                this.visible = entry.isIntersecting && this.$el.getClientRects().length > 0;
                this.sync();
            }, { threshold: 0.1 });
            observer.observe(this.$el);
        },

        center() {
            if (frame !== null) cancelAnimationFrame(frame);
            frame = null;
            eyes?.setAttribute('transform', 'translate(0 0)');
        },
        sync() {
            this.running = !destroyed && this.visible && this.documentVisible && !this.paused && !this.reduced;
            if (!this.running) this.center();
        },
        toggle() { this.paused = !this.paused; this.sync(); },
        destroy() {
            destroyed = true;
            this.sync();
            observer?.disconnect();
            media?.removeEventListener('change', onMotion);
            document.removeEventListener('pointermove', onMove);
            document.removeEventListener('pointerleave', onLeave);
            document.removeEventListener('visibilitychange', onVisibility);
            scope?.removeEventListener('focusin', onFocus);
            scope?.removeEventListener('focusout', onFocus);
        },
    };
}

export function registerV2AuthCloud(Alpine) {
    Alpine.data('tkV2AuthCloud', createV2AuthCloud);
}
