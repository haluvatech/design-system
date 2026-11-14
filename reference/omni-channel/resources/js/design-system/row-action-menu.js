/** Keep row disclosures inside the viewport, including the last table row. */
export function rowActionPlacement(rect, viewport, panelHeight) {
    const inset = 16;
    const gap = 6;
    const width = Math.min(224, viewport.width - inset * 2);
    const anchorTop = Math.max(inset, Math.min(viewport.height - inset, rect.top));
    const anchorBottom = Math.max(inset, Math.min(viewport.height - inset, rect.bottom));
    const below = Math.max(0, viewport.height - anchorBottom - inset - gap);
    const above = Math.max(0, anchorTop - inset - gap);
    const useBelow = below >= Math.min(panelHeight, above);
    const maxHeight = Math.max(32, useBelow ? below : above);
    return {
        left: Math.max(inset, Math.min(rect.right - width, viewport.width - width - inset)),
        top: useBelow ? anchorBottom + gap : Math.max(inset, anchorTop - gap - Math.min(panelHeight, maxHeight)),
        maxHeight,
    };
}

export const rowActionMenu = (responsive = false) => ({
    responsive, compact: true, media: null, onMediaChange: null,
    get isPopup() { return !this.responsive || this.compact; },
    init() {
        if (!this.responsive) return;
        this.media = window.matchMedia('(max-width: 600px)');
        this.compact = this.media.matches;
        this.onMediaChange = (event) => {
            const hadFocus = this.$el.contains(document.activeElement);
            this.compact = event.matches;
            this.close();
            if (hadFocus) this.$nextTick(() => {
                (this.isPopup ? this.$refs.trigger : this.items()[0])?.focus();
            });
        };
        this.media.addEventListener('change', this.onMediaChange);
    },
    destroy() { this.media?.removeEventListener('change', this.onMediaChange); },
    open: false, left: 16, top: 16, maxHeight: 400,
    items() {
        return [...this.$refs.panel.querySelectorAll('button:not([disabled]),a[href]')];
    },
    place() {
        Object.assign(this, rowActionPlacement(this.$refs.trigger.getBoundingClientRect(),
            { width: window.innerWidth, height: window.innerHeight }, this.$refs.panel.scrollHeight));
    },
    toggle() {
        if (this.open) this.close();
        else this.show();
    },
    show(last = false) {
        this.open = true;
        this.$dispatch('tk-row-action-menu-open', { id: this.$id('row-actions') });
        this.$nextTick(() => {
            this.place();
            const items = this.items();
            (last ? items.at(-1) : items[0])?.focus();
        });
    },
    close(returnFocus = false) {
        this.open = false;
        if (returnFocus) this.$refs.trigger.focus();
    },
    move(direction) {
        if (!this.open) return this.show(direction < 0);
        const items = this.items();
        if (!items.length) return;
        const index = items.indexOf(document.activeElement);
        items[(index + direction + items.length) % items.length]?.focus();
    },
});

export const registerRowActionMenu = (Alpine) => Alpine.data('tkRowActionMenu', rowActionMenu);
