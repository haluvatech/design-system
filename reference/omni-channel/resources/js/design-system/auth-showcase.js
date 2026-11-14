// GSAP is loaded only when this decorative login panel can be seen.
export function createV2AuthShowcase(loadGsap = () => import('gsap').then((module) => module.gsap)) {
    let gsap;
    let loading;
    let context;
    let motion;
    let intro;
    let unavailable = false;
    let clock;
    let observer;
    let media;
    let resizeMedia;
    let onMotion;
    let onResize;
    let onVisibility;
    let destroyed = false;
    let builtFor = -1;
    const clearMotion = () => { context?.revert(); context = null; motion = null; intro = null; clock = null; builtFor = -1; };

    return {
        active: 0, paused: false, reduced: false, visible: false, motionAvailable: true,
        documentVisible: true, desktop: false, held: false, running: false,
        init() {
            media = window.matchMedia('(prefers-reduced-motion: reduce)');
            resizeMedia = window.matchMedia('(min-width: 1024px)');
            this.reduced = media.matches;
            this.desktop = resizeMedia.matches;
            this.documentVisible = !document.hidden;
            onMotion = (event) => { this.reduced = event.matches; this.sync(); };
            onResize = (event) => { this.desktop = event.matches; this.sync(); };
            onVisibility = () => { this.documentVisible = !document.hidden; this.sync(); };
            media.addEventListener('change', onMotion);
            resizeMedia.addEventListener('change', onResize);
            document.addEventListener('visibilitychange', onVisibility);
            this.$nextTick(() => {
                if (destroyed) return;
                observer = new IntersectionObserver(([entry]) => {
                    this.visible = entry.isIntersecting && this.$el.getClientRects().length > 0;
                    this.sync();
                }, { threshold: .08 });
                observer.observe(this.$el);
            });
        },
        goTo(index) {
            if (destroyed || !Number.isInteger(index) || index < 0 || index > 2 || index === this.active) return;
            clearMotion();
            this.active = index;
            this.$nextTick(() => this.sync());
        },
        hold() { this.held = true; this.sync(); },
        release() { this.held = false; this.sync(); },
        toggle() { if (!this.reduced) { this.paused = !this.paused; this.sync(); } },
        sync() {
            if (destroyed) return;
            this.running = !this.paused && !this.reduced && this.visible && this.desktop && this.documentVisible && !this.held && !unavailable;
            if (this.reduced) clearMotion();
            if (!this.running) { intro?.progress(1).pause(); motion?.pause(); clock?.pause(); return; }
            if (!gsap) {
                loading ??= loadGsap().then((engine) => {
                    gsap = engine;
                    if (!destroyed) this.sync();
                }).catch(() => { unavailable = true; this.motionAvailable = false; this.paused = true; this.running = false; });
                return;
            }
            if (builtFor !== this.active) this.buildMotion();
            motion?.resume();
            clock?.resume();
        },
        buildMotion() {
            clearMotion();
            const slide = this.$el.querySelector(`[data-slide][data-index='${this.active}']`);
            if (!slide) return;
            builtFor = this.active;
            context = gsap.context(() => {
                motion = gsap.timeline({ paused: true });
                intro = gsap.timeline().fromTo(slide.querySelectorAll('[data-enter]'), { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: .75, stagger: .12, ease: 'power2.out' });
                const loop = gsap.timeline({ repeat: -1, repeatDelay: .6 });
                if (this.active === 0) {
                    const signals = slide.querySelectorAll('[data-signal]');
                    const rings = slide.querySelectorAll('[data-node-ring]');
                    [0, 4, 2, 3, 1, 5].forEach((index, order) => {
                        const at = order * .8;
                        loop.fromTo(rings[index], { opacity: 0 }, { opacity: .45, duration: .4 }, at)
                            .fromTo(signals[index], { attr: { 'stroke-dashoffset': .18 }, opacity: 0 }, { attr: { 'stroke-dashoffset': -1.05 }, opacity: 1, duration: 1.7, ease: 'none' }, at + .15)
                            .to(signals[index], { opacity: 0, duration: .2 }, at + 1.85)
                            .to(rings[index], { opacity: 0, duration: .4 }, at + 1.6)
                            .fromTo(slide.querySelector('[data-hub]'), { scale: 1 }, { scale: 1.008, yoyo: true, repeat: 1, duration: .4, ease: 'sine.inOut' }, at + 1.25);
                    });
                } else if (this.active === 1) {
                    loop.fromTo(slide.querySelectorAll('[data-bar]'), { scaleY: .2, opacity: .3 }, { scaleY: 1, opacity: 1, duration: 1.2, stagger: .08, ease: 'power2.out' })
                        .to({}, { duration: 4 });
                } else {
                    const steps = slide.querySelectorAll('[data-step]');
                    const checks = slide.querySelectorAll('.tk-v2-showcase__step-check');
                    const captions = slide.querySelectorAll('[data-flow-caption]');
                    const packet = slide.querySelector('[data-packet]');
                    const progress = slide.querySelector('[data-progress]');
                    steps.forEach((step, index) => {
                        const at = index * 1.8;
                        loop.fromTo(step, { opacity: .45, y: 0 }, { opacity: 1, y: -3, duration: .45 }, at)
                            .fromTo(checks[index], { opacity: 0, scale: .6 }, { opacity: 1, scale: 1, duration: .3 }, at + 1.1)
                            .fromTo(captions[index], { opacity: 0 }, { opacity: 1, duration: .25 }, at)
                            .to(captions[index], { opacity: 0, duration: .2 }, at + 1.6);
                        if (index > 0) {
                            loop.fromTo(packet, { left: `${(index - 1) / 3 * 100}%` }, { left: `${index / 3 * 100}%`, duration: .8, ease: 'power2.inOut' }, at - .8)
                                .fromTo(progress, { scaleX: (index - 1) / 3 }, { scaleX: index / 3, duration: .8, ease: 'power2.inOut' }, at - .8);
                        }
                    });
                    loop.to({}, { duration: .8 });

                }
                motion.add(loop, .2);
                // The fill is the rotation clock, so pausing cannot desynchronise them.
                clock = gsap.timeline({ paused: true, onComplete: () => this.goTo((this.active + 1) % 3) })
                    .fromTo(this.$el.querySelector('[data-slide-progress]'), { scaleX: 0 }, { scaleX: 1, duration: 10, ease: 'none' });
            }, this.$el);
        },
        destroy() {
            destroyed = true;
            this.running = false;
            clearMotion();
            observer?.disconnect();
            media?.removeEventListener('change', onMotion);
            resizeMedia?.removeEventListener('change', onResize);
            document.removeEventListener('visibilitychange', onVisibility);
        },
    };
}

export const registerV2AuthShowcase = (Alpine) => Alpine.data('tkV2AuthShowcase', () => createV2AuthShowcase());
