import { createElement, useEffect, useId } from 'react';
import { SelectEnhancement } from './select-enhancement.js';

export function Button({
    variant = 'primary',
    size = 'md',
    block = false,
    type = 'button',
    className,
    ...props
}) {
    const classes = ['haluva-button', block && 'haluva-button--block', className]
        .filter(Boolean)
        .join(' ');

    return createElement('button', {
        ...props,
        type,
        className: classes,
        'data-variant': variant,
        'data-size': size,
    });
}


function classes(base, extra) {
    return extra ? `${base} ${extra}` : base;
}

export function Text({ as = 'p', variant = 'body', muted = false, className, ...props }) {
    return createElement(as, { ...props, className: classes('haluva-text', className),
        'data-variant': variant, 'data-muted': muted || undefined });
}

export function Badge({ variant = 'neutral', appearance = 'soft', className, ...props }) {
    return createElement('span', {
        ...props,
        className: classes('haluva-badge', className),
        'data-variant': variant,
        'data-appearance': appearance !== 'soft' ? appearance : undefined,
    });
}

export function Card({ header, footer, children, className, ...props }) {
    return createElement('section', { ...props, className: classes('haluva-card', className) },
        header != null && createElement('header', { className: 'haluva-card__header' }, header),
        createElement('div', { className: 'haluva-card__body' }, children),
        footer != null && createElement('footer', { className: 'haluva-card__footer' }, footer));
}

function Field({ as, label, hint, error, id, className, fieldClassName, leading, trailing, ...props }) {
    const generatedId = useId();
    const controlId = id ?? generatedId;
    const describedBy = [props['aria-describedby'], hint && controlId + '-hint',
        error && controlId + '-error'].filter(Boolean).join(' ');
    const native = createElement(as, { ...props, id: controlId, className: classes('haluva-control', className),
        'aria-describedby': describedBy || undefined,
        'aria-invalid': error ? true : props['aria-invalid'] });
    const control = as === 'select' ? createElement(SelectEnhancement, null, native) : native;
    const affix = content => createElement('span', { className: 'haluva-control-affix', 'aria-hidden': true }, content);
    return createElement('div', { className: classes('haluva-field', fieldClassName) },
        label != null && label !== '' && createElement(Text, { as: 'label', variant: 'label', htmlFor: controlId }, label),
        leading != null || trailing != null
            ? createElement('div', { className: 'haluva-control-group' },
                leading != null && affix(leading), control, trailing != null && affix(trailing))
            : control,
        hint && createElement(Text, { id: controlId + '-hint', variant: 'caption', muted: true }, hint),
        error && createElement(Text, { id: controlId + '-error', variant: 'caption',
            className: 'haluva-field__error' }, error));
}

export function Input(props) { return createElement(Field, { ...props, as: 'input' }); }
export function Select(props) { return createElement(Field, { ...props, as: 'select' }); }
export function Textarea(props) { return createElement(Field, { rows: 3, ...props, as: 'textarea' }); }

export function AppShell({
    brand, actions, navigation, contextNavigation, mobileNavigation, heading, children,
    contentId = 'haluva-content', navigationLabel = 'Navigasi utama',
    contextLabel = 'Navigasi bagian', menuLabel = 'Menu', skipLabel = 'Langsung ke konten',
    variant, workArea, workAreaLabel = 'Panel kerja',
    sidebarCollapsed = false, mobileOpen = false, onMobileOpenChange, drawerHeader,
    className, ...props
}) {
    const hasMobileDrawer = onMobileOpenChange != null;

    useEffect(() => {
        if (!hasMobileDrawer || !mobileOpen) return undefined;
        const onKeyDown = (event) => {
            if (event.key === 'Escape') {
                onMobileOpenChange(false);
            }
        };
        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [hasMobileDrawer, mobileOpen, onMobileOpenChange]);

    if (variant === 'flat' || variant === 'inset') {
        const drawerNav = mobileNavigation ?? navigation;
        return createElement('div', {
            ...props,
            className: classes('haluva-app-shell', className),
            'data-variant': variant,
            'data-sidebar-collapsed': sidebarCollapsed ? 'true' : undefined,
            'data-mobile-drawer': hasMobileDrawer ? 'true' : undefined,
        },
            createElement('a', { href: '#' + contentId, className: 'haluva-shell__skip' }, skipLabel),
            createElement('div', { className: 'haluva-shell__workspace' },
                (brand != null || navigation != null) && createElement('aside', { className: 'haluva-shell__sidebar' },
                    brand != null && createElement('div', { className: 'haluva-shell__brand' }, brand),
                    navigation != null && createElement('nav', { className: 'haluva-shell__navigation',
                        'aria-label': navigationLabel }, navigation)),
                createElement('div', { className: 'haluva-shell__page' },
                    (heading != null || actions != null) && createElement('header', { className: 'haluva-shell__workspace-heading' },
                        heading, createElement('div', { className: 'haluva-shell__actions' }, actions)),
                    contextNavigation != null && createElement('nav', { className: 'haluva-shell__workspace-context',
                        'aria-label': contextLabel }, contextNavigation),
                    createElement('main', { className: 'haluva-shell__main', id: contentId, tabIndex: -1 }, children)),
                workArea != null && createElement('aside', { className: 'haluva-shell__work-area',
                    'aria-label': workAreaLabel }, workArea)),
            hasMobileDrawer && mobileOpen && createElement('div', {
                className: 'haluva-shell__drawer-backdrop',
                onClick: (event) => {
                    if (event.target === event.currentTarget) {
                        onMobileOpenChange(false);
                    }
                },
            },
                createElement('aside', {
                    className: 'haluva-shell__drawer',
                    role: 'dialog',
                    'aria-modal': 'true',
                    'aria-label': navigationLabel,
                },
                    (drawerHeader ?? brand) != null && createElement('div', { className: 'haluva-shell__brand' }, drawerHeader ?? brand),
                    drawerNav != null && createElement('nav', {
                        className: 'haluva-shell__drawer-body',
                        'aria-label': navigationLabel,
                    }, drawerNav))));
    }
    return createElement('div', { ...props, className: classes('haluva-app-shell', className) },
        createElement('a', { href: '#' + contentId, className: 'haluva-shell__skip' }, skipLabel),
        createElement('header', { className: 'haluva-shell__header' },
            createElement('div', { className: 'haluva-shell__actions' },
                mobileNavigation != null && createElement('details', { className: 'haluva-shell__mobile' },
                    createElement('summary', null, menuLabel),
                    createElement('nav', { 'aria-label': navigationLabel }, mobileNavigation)),
                brand),
            createElement('div', { className: 'haluva-shell__actions' }, actions)),
        createElement('div', { className: 'haluva-shell__body' },
            navigation != null && createElement('nav', { className: 'haluva-shell__rail',
                'aria-label': navigationLabel }, navigation),
            createElement('div', { className: 'haluva-shell__frame' },
                contextNavigation != null && createElement('nav', { className: 'haluva-shell__context',
                    'aria-label': contextLabel }, contextNavigation),
                createElement('div', { className: 'haluva-shell__page' },
                    heading != null && createElement('div', { className: 'haluva-shell__heading' }, heading),
                    createElement('main', { className: 'haluva-shell__main', id: contentId, tabIndex: -1 },
                        children)))));
}

export function NavItem({ icon, active = false, children, className, ...props }) {
    return createElement('a', { ...props, className: classes('haluva-nav-item', className),
        'aria-current': active ? 'page' : props['aria-current'] },
        icon != null && createElement('span', { className: 'haluva-nav-item__icon', 'aria-hidden': true }, icon),
        createElement('span', { className: 'haluva-nav-item__label' }, children));
}

export function NavGroup({ label, children, className, ...props }) {
    return createElement('div', { ...props, className: classes('haluva-nav-group', className) },
        label != null && createElement('div', { className: 'haluva-nav-group__label' }, label),
        children);
}

export { Checkbox } from './checkbox.js';

export function DataGrid({ label, footer, children, className, ...props }) {
    return createElement('div', { ...props, className: classes('haluva-data-grid', className) },
        createElement('div', {
            className: 'haluva-data-grid__scroll', role: 'region', 'aria-label': label, tabIndex: 0,
        }, createElement('table', { 'aria-label': label }, children)),
        footer != null && createElement('footer', { className: 'haluva-data-grid__footer' }, footer));
}

export function Switch({
    label, description, placement = 'start', className,
    'aria-describedby': describedBy, ...props
}) {
    const id = useId();
    const descriptionId = description != null ? id + '-description' : undefined;
    return createElement('label', {
        className: classes('haluva-switch', className), 'data-placement': placement,
    },
        createElement('span', { className: 'haluva-switch__control' },
            createElement('input', {
                ...props, type: 'checkbox', role: 'switch', className: 'haluva-switch__input',
                'aria-describedby': [describedBy, descriptionId].filter(Boolean).join(' ') || undefined,
            }),
            createElement('span', { className: 'haluva-switch__track', 'aria-hidden': true })),
        createElement('span', null,
            createElement('span', { className: 'haluva-switch__label' }, label),
            descriptionId && createElement('span', { className: 'haluva-switch__description', id: descriptionId }, description)));
}

export function Separator({ orientation = 'horizontal', label, decorative = true, className, ...props }) {
    const id = useId();
    const showLabel = orientation === 'horizontal' && label != null;
    return createElement('div', {
        ...props, className: classes('haluva-separator', className), 'data-orientation': orientation,
        role: decorative ? undefined : 'separator',
        'aria-orientation': decorative ? undefined : orientation,
        'aria-hidden': decorative && !showLabel ? true : undefined,
        'aria-labelledby': !decorative && showLabel ? id : props['aria-labelledby'],
    }, showLabel && createElement('span', { className: 'haluva-separator__label', id }, label));
}

export function Skeleton({ variant = 'line', className, ...props }) {
    return createElement('span', {
        ...props, className: classes('haluva-skeleton', className), 'data-variant': variant, 'aria-hidden': true,
    });
}

export function EmptyState({
    title, description, icon, action, framed = false, heading = 'h3', className, ...props
}) {
    return createElement('div', {
        ...props, className: classes('haluva-empty-state', className), 'data-framed': framed || undefined,
    },
        icon != null && createElement('span', { className: 'haluva-empty-state__icon', 'aria-hidden': true }, icon),
        createElement(heading, { className: 'haluva-empty-state__title' }, title),
        description != null && createElement('p', { className: 'haluva-empty-state__description' }, description),
        action);
}
