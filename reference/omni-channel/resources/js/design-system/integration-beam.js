// Choreography adapted from Affect UI Integration Beam (SVG paths stay fixed).
// Each illustration owns one RAF only while visible; no layout reads per frame.
export function createV2IntegrationBeam() {
    let frame = null;
    let observer = null;
    let media = null;
    let visibilityListener = null;
    let motionListener = null;
    let lines = [];
    let pulses = [];
    let gradients = [];
    let lengths = [];
    let arrivals = [];
    let center = null;
    let flashes = [];
    let flashed = new Set();
    let started = null;
    let previousCycle = -1;
    let destroyed = false;
    const travel = 1700;
    const stagger = 260;
    const cycle = travel * 2 + stagger * 2 + 1900;

    return {
        paused: false,
        reduced: false,
        visible: false,
        documentVisible: true,
        ready: false,
        running: false,

        init() {
            media = window.matchMedia('(prefers-reduced-motion: reduce)');
            this.reduced = media.matches;
            this.documentVisible = !document.hidden;
            motionListener = (event) => { this.reduced = event.matches; this.sync(); };
            visibilityListener = () => { this.documentVisible = !document.hidden; this.sync(); };
            media.addEventListener('change', motionListener);
            document.addEventListener('visibilitychange', visibilityListener);
            this.$nextTick(() => {
                if (destroyed) return;
                lines = [...this.$el.querySelectorAll('[data-beam-line]')];
                pulses = [...this.$el.querySelectorAll('[data-beam-pulse]')];
                gradients = [...this.$el.querySelectorAll('[data-beam-gradient]')];
                arrivals = [...this.$el.querySelectorAll('[data-beam-arrival]')];
                center = this.$el.querySelector('[data-beam-center]');
                lengths = lines.map((line) => line.getTotalLength());
                this.ready = true;
                observer = new IntersectionObserver(([entry]) => {
                    this.visible = entry.isIntersecting && this.$el.getClientRects().length > 0;
                    this.sync();
                }, { threshold: 0.08 });
                observer.observe(this.$el);
            });
        },

        toggle() {
            if (this.reduced) return;
            this.paused = !this.paused;
            this.sync();
        },

        sync() {
            const shouldRun = this.ready && !destroyed && !this.paused && !this.reduced
                && this.visible && this.documentVisible;
            if (shouldRun === this.running) return;
            this.running = shouldRun;
            if (shouldRun) {
                started = null;
                previousCycle = -1;
                frame = requestAnimationFrame((now) => this.paint(now));
            } else {
                if (frame !== null) cancelAnimationFrame(frame);
                frame = null;
                flashes.forEach((animation) => animation.cancel());
                flashes = [];
                pulses.forEach((pulse) => pulse.setAttribute('opacity', '0'));
            }
        },

        paint(now) {
            frame = null;
            if (!this.running || destroyed) return;
            started ??= now;
            const elapsed = now - started;
            const currentCycle = Math.floor(elapsed / cycle);
            const phase = elapsed % cycle;
            if (currentCycle !== previousCycle) {
                previousCycle = currentCycle;
                flashed.clear();
                flashes = flashes.filter((animation) => animation.playState === 'running');
            }
            pulses.forEach((pulse, index) => {
                const offset = index < 3 ? index * stagger : travel + (index - 3) * stagger;
                const progress = (phase - offset) / travel;
                if (progress < 0 || progress > 1) {
                    pulse.setAttribute('opacity', '0');
                    return;
                }
                const length = lengths[index];
                const segment = Math.min(70, length * 0.42);
                const eased = -(Math.cos(Math.PI * progress) - 1) / 2;
                const head = eased * (length + segment);
                pulse.querySelectorAll('path').forEach((path) => {
                    path.setAttribute('stroke-dasharray', `${segment} ${length + segment}`);
                    path.setAttribute('stroke-dashoffset', String(segment - head));
                });
                const tail = lines[index].getPointAtLength(Math.max(0, Math.min(length, head - segment)));
                const tip = lines[index].getPointAtLength(Math.max(0, Math.min(length, head)));
                const gradient = gradients[index];
                gradient.setAttribute('x1', String(tail.x));
                gradient.setAttribute('y1', String(tail.y));
                gradient.setAttribute('x2', String(tip.x + (tip.x === tail.x && tip.y === tail.y ? 0.01 : 0)));
                gradient.setAttribute('y2', String(tip.y));
                pulse.setAttribute('opacity', '1');
                if (head >= length && !flashed.has(index)) {
                    flashed.add(index);
                    const target = index < 3 ? center : arrivals[index];
                    if (target) flashes.push(target.animate([
                        { opacity: 0 }, { opacity: 0.5, offset: 0.3 }, { opacity: 0 },
                    ], { duration: 850, easing: 'ease-out' }));
                }
            });
            frame = requestAnimationFrame((next) => this.paint(next));
        },

        destroy() {
            destroyed = true;
            this.sync();
            observer?.disconnect();
            media?.removeEventListener('change', motionListener);
            document.removeEventListener('visibilitychange', visibilityListener);
        },
    };
}

export function registerV2IntegrationBeam(Alpine) {
    Alpine.data('tkV2IntegrationBeam', createV2IntegrationBeam);
}
