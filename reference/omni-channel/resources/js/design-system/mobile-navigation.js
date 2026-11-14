/** One visible level per drawer; route/permission data remains server-owned. */
export const mobileNavigation = (initial = 'main') => ({
    section: initial,
    init() {
        this.$watch('navBuka', (open) => {
            this.section = initial;
            if (open) this.$nextTick(() => {
                this.$refs.body.scrollTop = 0;
                if (initial !== 'main') this.$refs.back.focus();
            });
            else this.$nextTick(() => this.$el.closest('.tk-v2-shell')?.querySelector('[data-shell-menu-toggle]')?.focus());
        });
    },
    show(section) {
        if (!['main', 'settings', 'inbox'].includes(section)) return;
        const previous = this.section;
        this.section = section;
        this.$nextTick(() => {
            this.$refs.body.scrollTop = 0;
            if (section !== 'main') this.$refs.back.focus();
            else this.$refs[previous === 'settings' ? 'settingsEntry' : 'inboxEntry']?.focus();
        });
    },
});

export const registerMobileNavigation = (Alpine) => Alpine.data('tkMobileNavigation', mobileNavigation);
