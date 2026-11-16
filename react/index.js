import { createElement, useId } from 'react';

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

export function Badge({ variant = 'neutral', className, ...props }) {
    return createElement('span', { ...props, className: classes('haluva-badge', className),
        'data-variant': variant });
}

export function Card({ header, footer, children, className, ...props }) {
    return createElement('section', { ...props, className: classes('haluva-card', className) },
        header != null && createElement('header', { className: 'haluva-card__header' }, header),
        createElement('div', { className: 'haluva-card__body' }, children),
        footer != null && createElement('footer', { className: 'haluva-card__footer' }, footer));
}

function Field({ as, label, hint, error, id, className, ...props }) {
    const generatedId = useId();
    const controlId = id ?? generatedId;
    const describedBy = [props['aria-describedby'], hint && controlId + '-hint',
        error && controlId + '-error'].filter(Boolean).join(' ');
    return createElement('div', { className: 'haluva-field' },
        createElement(Text, { as: 'label', variant: 'label', htmlFor: controlId }, label),
        createElement(as, { ...props, id: controlId, className: classes('haluva-control', className),
            'aria-describedby': describedBy || undefined,
            'aria-invalid': error ? true : props['aria-invalid'] }),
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
    className, ...props
}) {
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

export { Checkbox } from './checkbox.js';

export function DataGrid({ label, footer, children, className, ...props }) {
    return createElement('div', { ...props, className: classes('haluva-data-grid', className) },
        createElement('div', {
            className: 'haluva-data-grid__scroll', role: 'region', 'aria-label': label, tabIndex: 0,
        }, createElement('table', { 'aria-label': label }, children)),
        footer != null && createElement('footer', { className: 'haluva-data-grid__footer' }, footer));
}
