import { createElement, useEffect, useId, useRef, useState } from 'react';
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
        label != null && label !== '' && createElement(
            Text,
            { as: 'label', variant: 'label', htmlFor: controlId },
            label,
            props.required && createElement('span', { className: 'haluva-field__required', 'aria-hidden': true }, '*'),
        ),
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

function SidebarToggleIcon({ collapsed }) {
    return createElement('svg', {
        width: 16,
        height: 16,
        viewBox: '0 0 24 24',
        fill: 'none',
        stroke: 'currentColor',
        strokeWidth: 1.8,
        strokeLinecap: 'round',
        strokeLinejoin: 'round',
        'aria-hidden': true,
    },
        createElement('rect', { width: 18, height: 18, x: 3, y: 3, rx: 2 }),
        createElement('path', { d: 'M9 3v18' }),
        createElement('path', { d: collapsed ? 'm14 9 3 3-3 3' : 'm16 15-3-3 3-3' }));
}

function MobileMenuIcon() {
    return createElement('svg', {
        width: 16,
        height: 16,
        viewBox: '0 0 24 24',
        fill: 'none',
        stroke: 'currentColor',
        strokeWidth: 1.8,
        strokeLinecap: 'round',
        strokeLinejoin: 'round',
        'aria-hidden': true,
    },
        createElement('path', { d: 'M4 6h16' }),
        createElement('path', { d: 'M4 12h16' }),
        createElement('path', { d: 'M4 18h16' }));
}

export function AppShell({
    brand, brandActions, actions, navigation, contextNavigation, mobileNavigation, heading, breadcrumbs, children,
    contentId = 'haluva-content', navigationLabel = 'Navigasi utama',
    contextLabel = 'Navigasi bagian', menuLabel = 'Buka menu navigasi', skipLabel = 'Langsung ke konten',
    variant, workArea, workAreaLabel = 'Panel kerja',
    workAreaResizable = false, workAreaDefaultWidth = 440, workAreaMinWidth = 300, workAreaMaxWidth = 860,
    workAreaResizeLabel = 'Ubah lebar panel kerja',
    sidebarCollapsed = false, onSidebarCollapsedChange,
    sidebarCollapseLabel = 'Ciutkan sidebar', sidebarExpandLabel = 'Perluas sidebar',
    sidebarFooter, mobileSidebarFooter,
    mobileOpen = false, onMobileOpenChange, drawerHeader,
    className, ...props
}) {
    const hasMobileDrawer = onMobileOpenChange != null;
    const isCollapsible = onSidebarCollapsedChange != null;
    const [workAreaWidth, setWorkAreaWidth] = useState(workAreaDefaultWidth);
    const [isResizingWorkArea, setIsResizingWorkArea] = useState(false);
    const dragRef = useRef(null);

    useEffect(() => {
        setWorkAreaWidth(workAreaDefaultWidth);
    }, [workAreaDefaultWidth]);

    useEffect(() => {
        if (!isResizingWorkArea) return undefined;
        const onPointerMove = (event) => {
            if (!dragRef.current) return;
            const delta = dragRef.current.startX - event.clientX;
            const maxAllowed = Math.min(workAreaMaxWidth, Math.max(workAreaMinWidth, window.innerWidth - 360));
            const next = Math.max(workAreaMinWidth, Math.min(maxAllowed, dragRef.current.startWidth + delta));
            setWorkAreaWidth(Math.round(next));
        };
        const onPointerUp = () => {
            dragRef.current = null;
            setIsResizingWorkArea(false);
        };
        document.body.style.userSelect = 'none';
        document.body.style.cursor = 'col-resize';
        window.addEventListener('pointermove', onPointerMove);
        window.addEventListener('pointerup', onPointerUp);
        window.addEventListener('pointercancel', onPointerUp);
        return () => {
            document.body.style.userSelect = '';
            document.body.style.cursor = '';
            window.removeEventListener('pointermove', onPointerMove);
            window.removeEventListener('pointerup', onPointerUp);
            window.removeEventListener('pointercancel', onPointerUp);
        };
    }, [isResizingWorkArea, workAreaMinWidth, workAreaMaxWidth]);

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
        const headerStart = breadcrumbs ?? heading;
        const toggleLabel = sidebarCollapsed ? sidebarExpandLabel : sidebarCollapseLabel;
        const sidebarToggleButton = isCollapsible
            ? createElement('button', {
                type: 'button',
                className: 'haluva-shell__sidebar-toggle',
                onClick: () => onSidebarCollapsedChange(!sidebarCollapsed),
                'aria-label': toggleLabel,
                'aria-expanded': !sidebarCollapsed,
                title: toggleLabel,
            }, createElement(SidebarToggleIcon, { collapsed: sidebarCollapsed }))
            : null;
        const mobileTriggerButton = hasMobileDrawer
            ? createElement('button', {
                type: 'button',
                className: 'haluva-shell__mobile-trigger',
                onClick: () => onMobileOpenChange(true),
                'aria-label': menuLabel,
                title: menuLabel,
            }, createElement(MobileMenuIcon))
            : null;

        return createElement('div', {
            ...props,
            className: classes('haluva-app-shell', className),
            'data-variant': variant,
            'data-sidebar-collapsed': sidebarCollapsed ? 'true' : undefined,
            'data-sidebar-collapsible': isCollapsible ? 'true' : undefined,
            'data-mobile-drawer': hasMobileDrawer ? 'true' : undefined,
        },
            createElement('a', { href: '#' + contentId, className: 'haluva-shell__skip' }, skipLabel),
            createElement('div', { className: 'haluva-shell__workspace' },
                (brand != null || isCollapsible || navigation != null || sidebarFooter != null) && createElement('aside', { className: 'haluva-shell__sidebar' },
                    (brand != null || brandActions != null || isCollapsible) && createElement('div', { className: 'haluva-shell__brand' },
                        brand != null && createElement('div', { className: 'haluva-shell__brand-content' }, brand),
                        brandActions,
                        sidebarToggleButton),
                    navigation != null && createElement('nav', { className: 'haluva-shell__navigation',
                        'aria-label': navigationLabel }, navigation),
                    sidebarFooter != null && createElement('div', { className: 'haluva-shell__sidebar-footer' }, sidebarFooter)),
                createElement('div', { className: 'haluva-shell__page' },
                    (headerStart != null || actions != null || mobileTriggerButton != null) && createElement('header', { className: 'haluva-shell__workspace-heading' },
                        createElement('div', { className: 'haluva-shell__header-start' }, mobileTriggerButton, headerStart),
                        actions != null && createElement('div', { className: 'haluva-shell__actions' }, actions)),
                    contextNavigation != null && createElement('nav', { className: 'haluva-shell__workspace-context',
                        'aria-label': contextLabel }, contextNavigation),
                    createElement('main', { className: 'haluva-shell__main', id: contentId, tabIndex: -1 }, children)),
                workArea != null && createElement('aside', {
                    className: classes('haluva-shell__work-area', isResizingWorkArea && 'is-resizing'),
                    'aria-label': workAreaLabel,
                    style: workAreaResizable ? { flexBasis: `${workAreaWidth}px` } : undefined,
                },
                    workAreaResizable && createElement('div', {
                        role: 'separator',
                        'aria-orientation': 'vertical',
                        'aria-label': workAreaResizeLabel,
                        'aria-valuemin': workAreaMinWidth,
                        'aria-valuemax': workAreaMaxWidth,
                        'aria-valuenow': workAreaWidth,
                        tabIndex: 0,
                        title: 'Seret untuk mengubah lebar panel (klik ganda untuk reset)',
                        className: classes('haluva-shell__work-area-resizer', isResizingWorkArea && 'is-dragging'),
                        onPointerDown: (event) => {
                            event.preventDefault();
                            dragRef.current = { startX: event.clientX, startWidth: workAreaWidth };
                            setIsResizingWorkArea(true);
                        },
                        onDoubleClick: () => setWorkAreaWidth(workAreaDefaultWidth),
                        onKeyDown: (event) => {
                            if (event.key === 'ArrowLeft') {
                                event.preventDefault();
                                setWorkAreaWidth((w) => Math.min(workAreaMaxWidth, w + 24));
                            } else if (event.key === 'ArrowRight') {
                                event.preventDefault();
                                setWorkAreaWidth((w) => Math.max(workAreaMinWidth, w - 24));
                            } else if (event.key === 'Home') {
                                event.preventDefault();
                                setWorkAreaWidth(workAreaDefaultWidth);
                            }
                        },
                    }),
                    workArea)),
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
                    }, drawerNav),
                    (mobileSidebarFooter ?? sidebarFooter) != null && createElement('div', {
                        className: 'haluva-shell__sidebar-footer',
                    }, mobileSidebarFooter ?? sidebarFooter))));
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

export {
    DataGrid,
    DataGridActions,
    DataGridActiveFilters,
    DataGridColumnVisibility,
    DataGridEmptyRow,
    DataGridErrorRow,
    DataGridFilter,
    DataGridIconButton,
    DataGridLoadingRows,
    DataGridPagination,
    DataGridRowActions,
    DataGridSearch,
    DataGridSelectionBar,
    DataGridSort,
    DataGridSortHeader,
    DataGridTabs,
    DataGridTitle,
    DataGridToolbar,
    DataGridToolbarSeparator,
    useDataGridColumnVisibility,
} from './data-grid.js';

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

export function Tabs({
    tabs = [], value, onChange, trailing, ariaLabel = 'Navigasi tab', className, ...props
}) {
    const isLinkNav = tabs.some(tab => Boolean(tab.href));
    const enabledTabs = tabs.filter(tab => !tab.disabled);
    const handleKeyDown = (event, currentValue) => {
        if (!onChange || enabledTabs.length < 2) return;
        const idx = enabledTabs.findIndex(t => t.value === currentValue);
        if (idx === -1) return;
        let nextIdx = -1;
        if (event.key === 'ArrowRight') nextIdx = (idx + 1) % enabledTabs.length;
        else if (event.key === 'ArrowLeft') nextIdx = (idx - 1 + enabledTabs.length) % enabledTabs.length;
        else if (event.key === 'Home') nextIdx = 0;
        else if (event.key === 'End') nextIdx = enabledTabs.length - 1;
        if (nextIdx >= 0) {
            event.preventDefault();
            onChange(enabledTabs[nextIdx].value);
        }
    };

    const listProps = isLinkNav
        ? { className: 'haluva-tabs__list', 'aria-label': ariaLabel }
        : { className: 'haluva-tabs__list', role: 'tablist', 'aria-label': ariaLabel };

    return createElement('div', { ...props, className: classes('haluva-tabs', className) },
        createElement(isLinkNav ? 'nav' : 'div', listProps,
            tabs.map(tab => {
                const isActive = tab.value === value;
                const content = [
                    tab.icon != null && createElement('span', { key: 'icon', 'aria-hidden': true }, tab.icon),
                    createElement('span', { key: 'label' }, tab.label),
                    tab.count != null && createElement('span', { key: 'count', className: 'haluva-tabs__count' }, tab.count),
                ];

                if (tab.href) {
                    return createElement('a', {
                        key: tab.value,
                        href: tab.disabled ? undefined : tab.href,
                        className: 'haluva-tabs__item',
                        'aria-current': isActive ? 'page' : undefined,
                        'aria-disabled': tab.disabled || undefined,
                        onClick: event => {
                            if (tab.disabled) {
                                event.preventDefault();
                                return;
                            }
                            if (onChange) {
                                event.preventDefault();
                                if (!isActive) onChange(tab.value);
                            }
                        },
                        onKeyDown: event => handleKeyDown(event, tab.value),
                    }, ...content);
                }

                return createElement('button', {
                    key: tab.value,
                    type: 'button',
                    role: 'tab',
                    className: 'haluva-tabs__item',
                    'aria-selected': isActive,
                    disabled: Boolean(tab.disabled),
                    onClick: () => !tab.disabled && onChange?.(tab.value),
                    onKeyDown: event => handleKeyDown(event, tab.value),
                }, ...content);
            }),
        ),
        trailing != null && createElement('div', { className: 'haluva-tabs__trailing' }, trailing),
    );
}
