// CSS owns the single shine animation. Alpine only manages its lifecycle;
// there is no polling, provider access, or per-frame JavaScript work.
export function createV2LeadSourcing() {
    let observer, media, onVisibility, onMotion;
    let destroyed = false;

    return {
        paused: false,
        reduced: false,
        visible: false,
        documentVisible: true,
        running: false,

        init() {
            media = window.matchMedia('(prefers-reduced-motion: reduce)');
            this.reduced = media.matches;
            this.documentVisible = !document.hidden;
            onMotion = (event) => { this.reduced = event.matches; this.sync(); };
            onVisibility = () => { this.documentVisible = !document.hidden; this.sync(); };
            media.addEventListener('change', onMotion);
            document.addEventListener('visibilitychange', onVisibility);
            observer = new IntersectionObserver(([entry]) => {
                this.visible = entry.isIntersecting && this.$el.getClientRects().length > 0;
                this.sync();
            }, { threshold: 0.08 });
            observer.observe(this.$el);
        },

        sync() {
            this.running = !destroyed && this.visible && this.documentVisible && !this.paused && !this.reduced;
        },

        toggle() {
            if (this.reduced) return;
            this.paused = !this.paused;
            this.sync();
        },

        destroy() {
            destroyed = true;
            this.sync();
            observer?.disconnect();
            media?.removeEventListener('change', onMotion);
            document.removeEventListener('visibilitychange', onVisibility);
        },
    };
}

export function registerV2LeadSourcing(Alpine) {
    Alpine.data('tkV2LeadSourcing', createV2LeadSourcing);
}
