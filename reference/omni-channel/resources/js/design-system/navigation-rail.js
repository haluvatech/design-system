// A stable compact slot with a labelled overlay. Context-sidebar state stays separate.
export const navigationRail = () => ({
    expanded: false,
    hoverEnabled: true,
    init() {
        try { this.hoverEnabled = localStorage.getItem('tk_nav_hover_expand') !== 'false'; } catch {}
    },
    setHover(value) {
        this.hoverEnabled = value;
        clearTimeout(this.timer);
        this.hovered = false;
        try { localStorage.setItem('tk_nav_hover_expand', String(value)); } catch {}
    },
    hovered: false,
    keyboardMode: false,
    timer: null,
    enter(event) {
        if (!this.hoverEnabled || event.pointerType === 'touch' || !window.matchMedia('(min-width: 1280px) and (hover: hover)').matches) return;
        this.hovered = true;
        clearTimeout(this.timer);
        this.timer = setTimeout(() => { this.expanded = true; }, 120);
    },
    leave() {
        this.hovered = false;
        clearTimeout(this.timer);
        this.timer = setTimeout(() => {
            if (!this.keyboardMode || !this.$el.contains(document.activeElement)) this.close();
        }, 250);
    },
    focusIn(event) {
        if (!this.keyboardMode) return;
        clearTimeout(this.timer);
        if (this.hoverEnabled && event.target !== this.$refs.toggle) this.expanded = true;
    },
    focusOut(event) {
        if (!this.$el.contains(event.relatedTarget) && !this.hovered) this.close();
    },
    pointerDown() {
        this.keyboardMode = false;
    },
    pointerMove(event) {
        if (event.pointerType === 'touch') return;
        const wasKeyboard = this.keyboardMode;
        this.keyboardMode = false;
        if (wasKeyboard && !this.hovered && this.expanded) this.leave();
    },
    keyDown(event) {
        if (event.key === 'Tab' || event.key.startsWith('Arrow')) this.keyboardMode = true;
    },
    toggle() {
        clearTimeout(this.timer);
        this.expanded = !this.expanded;
    },
    close() {
        clearTimeout(this.timer);
        this.expanded = false;
        this.hovered = false;
        this.$dispatch?.('tk-navigation-collapse');
    },
    dismiss(event) {
        if (!this.expanded) return;
        event.stopPropagation();
        this.close();
        this.$refs.toggle.focus();
    },
    destroy() { clearTimeout(this.timer); },
});

export const registerNavigationRail = (Alpine) => Alpine.data('tkNavigationRail', navigationRail);
