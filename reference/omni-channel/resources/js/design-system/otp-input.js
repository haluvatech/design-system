// Affect UI Clean interaction adapted to Alpine. One native input preserves
// keyboard selection, password managers, paste and platform OTP autofill.
export function normalizeOtp(value, length = 6, numeric = true) {
    const clean = String(value ?? '').replace(numeric ? /[^0-9]/g : /[^a-z0-9]/gi, '');
    return (numeric ? clean : clean.toUpperCase()).slice(0, length);
}

export function createV2Otp(config = {}) {
    const length = Math.max(2, Math.min(8, Number(config.length) || 6));
    return {
        length,
        numeric: config.numeric !== false,
        code: normalizeOtp(config.value, length, config.numeric !== false),
        status: config.status ?? 'idle',
        disabled: Boolean(config.disabled),
        errorMessage: config.errorMessage || 'Kode tidak cocok. Silakan coba lagi.',
        successLabel: config.successLabel || 'Terverifikasi',
        clearOnError: config.clearOnError !== false,
        resendEnabled: Boolean(config.resend),
        resendIn: Math.max(0, Number(config.resendIn) || 0),
        left: Math.max(0, Number(config.resendRemaining ?? config.resendIn) || 0),
        idx: 0,
        focused: false,
        errorShown: false,
        clearing: false,
        locked: false,
        announce: '',
        stamps: [],
        delays: [],
        counter: 0,
        timers: new Set(),
        errorTimers: new Set(),
        frame: null,
        observer: null,
        shake: null,
        destroyed: false,

        get active() { return Math.max(0, Math.min(this.idx, this.code.length, this.length - 1)); },
        get busy() { return this.status === 'verifying' || this.status === 'success'; },
        get readOnly() { return this.busy || this.locked || this.disabled; },
        get showError() { return this.status === 'error' && this.errorShown; },
        get showRing() { return !this.busy && !this.disabled && (this.focused || (this.code.length > 0 && this.code.length < this.length)); },
        get clock() { return `${Math.floor(this.left / 60)}:${String(this.left % 60).padStart(2, '0')}`; },

        init() {
            this.idx = Math.min(this.code.length, this.length - 1);
            this.$watch('status', (status) => this.applyStatus(status));
            this.$watch('code', () => this.scheduleLayout());
            this.$watch('idx', () => this.scheduleLayout());
            this.$watch('disabled', () => this.scheduleLayout());
            this.applyStatus(this.status);
            this.$nextTick(() => {
                if (this.destroyed) return;
                this.observer = new ResizeObserver(() => this.scheduleLayout());
                this.observer.observe(this.$refs.slots);
                this.scheduleLayout();
                if (config.autofocus && !this.disabled) this.$refs.input.focus({ preventScroll: true });
            });
            if (this.resendEnabled) this.countdown();
        },

        later(callback, delay, error = false) {
            const timer = setTimeout(() => {
                this.timers.delete(timer);
                this.errorTimers.delete(timer);
                if (!this.destroyed) callback();
            }, delay);
            this.timers.add(timer);
            if (error) this.errorTimers.add(timer);
            return timer;
        },

        clearErrorTimers() {
            this.errorTimers.forEach((timer) => { clearTimeout(timer); this.timers.delete(timer); });
            this.errorTimers.clear();
            this.shake?.cancel();
            this.shake = null;
            this.locked = false;
            this.clearing = false;
        },

        setStatus(status, message) {
            if (!['idle', 'verifying', 'error', 'success'].includes(status)) return;
            if (message) this.errorMessage = String(message);
            if (this.status === status) {
                // Two failed attempts may legitimately produce the same state.
                if (status === 'error') this.applyStatus(status);
                return;
            }
            this.status = status;
        },

        applyStatus(status) {
            this.clearErrorTimers();
            this.errorShown = status === 'error';
            if (status === 'verifying') this.announce = 'Memeriksa kode';
            if (status === 'success') this.announce = this.successLabel;
            if (status === 'idle') this.announce = '';
            if (status === 'error') {
                this.announce = this.errorMessage;
                if (!globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
                    this.shake = this.$refs.slots?.animate?.([
                        { transform: 'none' }, { transform: 'translateX(-6px)' },
                        { transform: 'translateX(5px)' }, { transform: 'translateX(-3px)' },
                        { transform: 'translateX(2px)' }, { transform: 'none' },
                    ], { duration: 420, easing: 'ease-out' });
                }
                if (this.clearOnError) {
                    this.locked = true;
                    this.later(() => { this.clearing = true; }, 700, true);
                    this.later(() => {
                        this.clearing = false;
                        this.locked = false;
                        this.commit('', 0, false);
                    }, 980, true);
                }
            }
            this.scheduleLayout();
        },

        commit(value, nextIdx, user = true) {
            const next = normalizeOtp(value, this.length, this.numeric);
            const before = this.code;
            const changed = [...next].map((character, index) => character !== before[index]);
            const first = changed.indexOf(true);
            const bulk = changed.filter(Boolean).length > 1;
            changed.forEach((didChange, index) => {
                if (!didChange) return;
                this.stamps[index] = ++this.counter;
                this.delays[index] = bulk ? (index - first) * 45 : 0;
            });
            this.code = next;
            this.idx = Math.max(0, Math.min(nextIdx, next.length, this.length - 1));
            this.$refs.input.value = next;
            if (next !== before) this.$dispatch('otp-change', { value: next });
            if (user && next.length && this.status === 'error') this.setStatus('idle');
            if (user && next !== before && next.length === this.length) this.$dispatch('otp-complete', { value: next });
            this.scheduleLayout();
        },

        setValue(value, user = false) {
            const next = normalizeOtp(value, this.length, this.numeric);
            this.commit(next, next.length, user);
        },

        reset() {
            this.setStatus('idle');
            this.clearErrorTimers();
            this.commit('', 0, false);
        },

        onInput(event) {
            const input = event.target;
            if (this.readOnly) { input.value = this.code; return; }
            const raw = input.value;
            const caret = normalizeOtp(raw.slice(0, input.selectionStart ?? raw.length), this.length, this.numeric).length;
            this.commit(raw, caret);
        },

        onPaste(event) {
            event.preventDefault();
            if (this.readOnly) return;
            const text = normalizeOtp(event.clipboardData.getData('text'), this.length, this.numeric);
            if (!text) return;
            if (text.length >= this.length) { this.commit(text, this.length - 1); return; }
            const next = (this.code.slice(0, this.active) + text + this.code.slice(this.active + text.length)).slice(0, this.length);
            this.commit(next, this.active + text.length);
        },

        onKeyDown(event) {
            if (this.readOnly) return;
            const last = Math.min(this.code.length, this.length - 1);
            const moves = { ArrowLeft: this.active - 1, ArrowRight: this.active + 1, Home: 0, End: last, ArrowUp: 0, ArrowDown: last };
            if (Object.hasOwn(moves, event.key) && !event.shiftKey && !event.metaKey && !event.ctrlKey) {
                event.preventDefault();
                this.idx = Math.max(0, Math.min(moves[event.key], last));
                this.scheduleLayout();
            }
        },

        pick(x) {
            if (this.readOnly) return;
            const boxes = [...this.$refs.slots.querySelectorAll('[data-otp-box]')];
            let index = boxes.findIndex((box) => x < box.getBoundingClientRect().right + 4);
            if (index < 0) index = this.length - 1;
            this.idx = Math.min(index, this.code.length, this.length - 1);
            this.scheduleLayout();
        },

        syncSelection() {
            const input = this.$refs.input;
            if (input !== input.ownerDocument.activeElement) return;
            const index = this.active;
            const end = index < this.code.length ? index + 1 : index;
            if (input.selectionStart !== index || input.selectionEnd !== end) input.setSelectionRange(index, end);
        },

        cellDigits(index) {
            return this.code[index] ? [{ value: this.code[index], key: `${index}-${this.stamps[index] || 0}` }] : [];
        },

        scheduleLayout() {
            this.$nextTick(() => {
                if (this.destroyed) return;
                if (this.frame !== null) cancelAnimationFrame(this.frame);
                this.frame = requestAnimationFrame(() => { this.frame = null; this.layout(); });
            });
        },

        layout() {
            const { slots, ring, pill, pillInner } = this.$refs;
            const box = slots.querySelectorAll('[data-otp-box]')[this.active];
            if (box && ring) {
                const first = !ring.dataset.ready;
                if (first) ring.style.transition = 'none';
                ring.style.width = `${box.offsetWidth}px`;
                ring.style.height = `${box.offsetHeight}px`;
                ring.style.transform = `translate(${box.offsetLeft}px, ${box.offsetTop}px)`;
                if (first) { ring.dataset.ready = '1'; void ring.offsetWidth; ring.style.transition = ''; }
            }
            if (pill && pillInner) pill.style.width = `${this.status === 'success' ? pillInner.offsetWidth : slots.offsetWidth}px`;
            this.syncSelection();
        },

        countdown() {
            if (this.left <= 0) return;
            this.later(() => {
                this.left = Math.max(0, this.left - 1);
                if (this.left === 0) this.announce = 'Kode dapat dikirim ulang sekarang';
                else this.countdown();
            }, 1000);
        },

        resend() {
            if (!this.resendEnabled || this.disabled || this.readOnly || this.left > 0) return;
            this.left = this.resendIn;
            this.announce = 'Mengirim ulang kode';
            this.$dispatch('otp-resend');
            this.countdown();
        },

        destroy() {
            this.destroyed = true;
            this.timers.forEach(clearTimeout);
            this.timers.clear();
            this.errorTimers.clear();
            this.shake?.cancel();
            this.observer?.disconnect();
            if (this.frame !== null) cancelAnimationFrame(this.frame);
        },
    };
}

export function registerV2Otp(Alpine) {
    Alpine.data('tkV2Otp', (config = {}) => createV2Otp(config));
}
