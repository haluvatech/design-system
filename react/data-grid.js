import { createElement, useCallback, useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

function cls(...parts) {
    return parts.filter(Boolean).join(' ');
}

function svgIcon(paths, size = 15) {
    return createElement(
        'svg',
        {
            width: size,
            height: size,
            viewBox: '0 0 24 24',
            fill: 'none',
            stroke: 'currentColor',
            strokeWidth: 1.8,
            strokeLinecap: 'round',
            strokeLinejoin: 'round',
            'aria-hidden': true,
        },
        ...paths.map((d, i) =>
            typeof d === 'string'
                ? createElement('path', { key: i, d })
                : createElement(d.tag, { key: i, ...d.props }),
        ),
    );
}

const ICONS = {
    search: () => svgIcon([{ tag: 'circle', props: { cx: 11, cy: 11, r: 7 } }, 'm21 21-4.3-4.3']),
    close: () => svgIcon(['M18 6 6 18', 'm6 6 12 12'], 13),
    filter: () => svgIcon(['M22 3H2l8 9.46V19l4 2v-8.54L22 3z']),
    columns: () =>
        svgIcon([
            { tag: 'rect', props: { width: 18, height: 18, x: 3, y: 3, rx: 2 } },
            'M9 3v18',
            'M15 3v18',
        ]),
    sort: () => svgIcon(['m7 15 5 5 5-5', 'm7 9 5-5 5 5']),
    sortAsc: () => svgIcon(['m18 15-6-6-6 6'], 13),
    sortDesc: () => svgIcon(['m6 9 6 6 6-6'], 13),
    chevRight: () => svgIcon(['m9 18 6-6-6-6'], 13),
    chevDown: () => svgIcon(['m6 9 6 6 6-6'], 13),
    chevLeft: () => svgIcon(['m15 18-6-6 6-6'], 14),
    chevFirst: () => svgIcon(['m11 17-5-5 5-5', 'm18 17-5-5 5-5'], 14),
    chevLast: () => svgIcon(['m13 17 5-5-5-5', 'm6 17 5-5-5-5'], 14),
    check: () => svgIcon(['M20 6 9 17l-5-5'], 12),
    dots: () =>
        svgIcon([
            { tag: 'circle', props: { cx: 12, cy: 12, r: 1.25 } },
            { tag: 'circle', props: { cx: 19, cy: 12, r: 1.25 } },
            { tag: 'circle', props: { cx: 5, cy: 12, r: 1.25 } },
        ]),
};

function useFloatingPosition(open, anchorRef, panelRef, align = 'end', side = 'bottom', offset = 6) {
    const [pos, setPos] = useState({ top: -9999, left: -9999, ready: false });

    const update = useCallback(() => {
        const anchor = anchorRef.current;
        const panel = panelRef.current;
        if (!anchor || !panel) return;
        const a = anchor.getBoundingClientRect();
        const p = panel.getBoundingClientRect();
        const vw = window.innerWidth;
        const vh = window.innerHeight;
        const pad = 8;

        let top = a.bottom + offset;
        let left = align === 'end' ? a.right - p.width : a.left;

        if (side === 'right') {
            top = a.top - 4;
            left = a.right + offset;
            if (left + p.width > vw - pad) {
                left = a.left - p.width - offset;
            }
        } else if (side === 'left') {
            top = a.top - 4;
            left = a.left - p.width - offset;
            if (left < pad) {
                left = a.right + offset;
            }
        } else {
            if (top + p.height > vh - pad && a.top - p.height - offset >= pad) {
                top = a.top - p.height - offset;
            }
        }

        left = Math.max(pad, Math.min(left, vw - p.width - pad));
        top = Math.max(pad, Math.min(top, vh - p.height - pad));
        setPos({ top, left, ready: true });
    }, [anchorRef, panelRef, align, side, offset]);

    useLayoutEffect(() => {
        if (!open) {
            setPos((prev) => (prev.ready ? { ...prev, ready: false } : prev));
            return;
        }
        update();
        window.addEventListener('resize', update);
        window.addEventListener('scroll', update, true);
        return () => {
            window.removeEventListener('resize', update);
            window.removeEventListener('scroll', update, true);
        };
    }, [open, update]);

    return pos;
}

function useDismiss(open, refs, onClose) {
    useEffect(() => {
        if (!open) return;
        const handlePointer = (e) => {
            for (const r of refs) {
                if (r?.current && r.current.contains(e.target)) return;
            }
            onClose();
        };
        const handleKey = (e) => {
            if (e.key === 'Escape') {
                e.stopPropagation();
                onClose();
            }
        };
        document.addEventListener('mousedown', handlePointer, true);
        document.addEventListener('keydown', handleKey, true);
        return () => {
            document.removeEventListener('mousedown', handlePointer, true);
            document.removeEventListener('keydown', handleKey, true);
        };
    }, [open, refs, onClose]);
}

function useIsCompactViewport() {
    const [compact, setCompact] = useState(() =>
        typeof window !== 'undefined' ? window.innerWidth <= 640 : false,
    );
    useEffect(() => {
        if (typeof window === 'undefined') return;
        const mq = window.matchMedia('(max-width: 640px)');
        const onChange = () => setCompact(mq.matches);
        onChange();
        mq.addEventListener('change', onChange);
        return () => mq.removeEventListener('change', onChange);
    }, []);
    return compact;
}

/* ==========================================================================
   1. DataGrid (Root — 100% backward compatible)
   ========================================================================== */
export function DataGrid({
    label,
    toolbar,
    activeFilters,
    selectionBar,
    footer,
    density = 'default',
    stickyHeader = false,
    className,
    tableClassName,
    children,
    ...props
}) {
    const tableCard = createElement(
        'div',
        {
            ...(toolbar == null && activeFilters == null && selectionBar == null ? props : {}),
            className: cls('haluva-data-grid', toolbar == null && activeFilters == null && selectionBar == null && className),
            'data-density': density !== 'default' ? density : undefined,
            'data-sticky-header': stickyHeader ? 'true' : undefined,
        },
        createElement(
            'div',
            {
                className: 'haluva-data-grid__scroll',
                role: 'region',
                'aria-label': label,
                tabIndex: 0,
            },
            createElement('table', { 'aria-label': label, className: tableClassName }, children),
        ),
        footer != null && createElement('footer', { className: 'haluva-data-grid__footer' }, footer),
    );

    if (toolbar == null && activeFilters == null && selectionBar == null) {
        return tableCard;
    }

    return createElement(
        'div',
        { ...props, className: cls('haluva-data-grid-root', className) },
        toolbar,
        activeFilters,
        selectionBar,
        tableCard,
    );
}

/* ==========================================================================
   2. Toolbar, Title, Tabs, Actions, IconButton
   ========================================================================== */
export function DataGridToolbar({ left, right, children, className, ...props }) {
    if (children != null) {
        return createElement('div', { ...props, className: cls('haluva-data-grid__toolbar', className) }, children);
    }
    return createElement(
        'div',
        { ...props, className: cls('haluva-data-grid__toolbar', className) },
        left != null && createElement('div', { className: 'haluva-data-grid__toolbar-left' }, left),
        right != null && createElement('div', { className: 'haluva-data-grid__toolbar-right' }, right),
    );
}

export function DataGridTitle({ title, count, description, className, ...props }) {
    return createElement(
        'div',
        { ...props, className: cls('haluva-data-grid__title-group', className) },
        createElement(
            'div',
            { className: 'haluva-data-grid__title-row' },
            createElement('h2', { className: 'haluva-data-grid__title' }, title),
            count != null && createElement('span', { className: 'haluva-data-grid__count' }, count),
        ),
        description != null && createElement('p', { className: 'haluva-data-grid__description' }, description),
    );
}

export function DataGridTabs({
    tabs = [],
    value,
    onChange,
    ariaLabel = 'Filter tabs',
    tabMaxWidth,
    maxVisibleTabs,
    maxWidth,
    labels = {},
    className,
    style,
    ...props
}) {
    const [expanded, setExpanded] = useState(false);
    const listRef = useRef(null);
    const [scrollState, setScrollState] = useState({ canLeft: false, canRight: false, overflows: false });

    const hasOverflow = typeof maxVisibleTabs === 'number' && maxVisibleTabs > 0 && tabs.length > maxVisibleTabs;

    const displayedTabs = useMemo(() => {
        if (!hasOverflow || expanded) return tabs;
        const head = tabs.slice(0, maxVisibleTabs);
        if (head.some((t) => t.value === value)) return head;
        const activeTab = tabs.find((t) => t.value === value);
        if (!activeTab) return head;
        return [...tabs.slice(0, Math.max(1, maxVisibleTabs - 1)), activeTab];
    }, [tabs, value, hasOverflow, expanded, maxVisibleTabs]);

    const hiddenCount = hasOverflow && !expanded ? Math.max(0, tabs.length - displayedTabs.length) : 0;

    const updateScrollState = useCallback(() => {
        const el = listRef.current;
        if (!el) return;
        const overflows = el.scrollWidth - el.clientWidth > 2;
        const canLeft = el.scrollLeft > 1;
        const canRight = el.scrollLeft + el.clientWidth < el.scrollWidth - 1;
        setScrollState((prev) =>
            prev.canLeft === canLeft && prev.canRight === canRight && prev.overflows === overflows
                ? prev
                : { canLeft, canRight, overflows },
        );
    }, []);

    useLayoutEffect(() => {
        updateScrollState();
        const el = listRef.current;
        if (!el) return;
        let ro;
        if (typeof ResizeObserver !== 'undefined') {
            ro = new ResizeObserver(updateScrollState);
            ro.observe(el);
        }
        window.addEventListener('resize', updateScrollState);
        return () => {
            ro?.disconnect();
            window.removeEventListener('resize', updateScrollState);
        };
    }, [updateScrollState, displayedTabs, expanded]);

    const scrollByStep = (dir) => {
        const el = listRef.current;
        if (!el) return;
        const step = Math.max(140, Math.round(el.clientWidth * 0.6));
        el.scrollBy({ left: dir * step, behavior: 'smooth' });
    };

    const handleKeyDown = (e, idx) => {
        if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
        e.preventDefault();
        const next =
            e.key === 'ArrowRight'
                ? (idx + 1) % displayedTabs.length
                : (idx - 1 + displayedTabs.length) % displayedTabs.length;
        onChange?.(displayedTabs[next].value);
        const btn = e.currentTarget.parentElement?.children[next];
        btn?.focus();
    };

    const labelMaxStyle =
        tabMaxWidth != null
            ? { maxWidth: typeof tabMaxWidth === 'number' ? `${tabMaxWidth}px` : tabMaxWidth }
            : undefined;

    const resolvedMaxWidth =
        maxWidth != null
            ? typeof maxWidth === 'number'
                ? `${maxWidth}px`
                : maxWidth
            : expanded
              ? 'min(100%, 540px)'
              : undefined;

    const wrapStyle = resolvedMaxWidth ? { ...style, maxWidth: resolvedMaxWidth } : style;

    const moreTooltip =
        typeof labels.more === 'function' ? labels.more(hiddenCount) : `Show ${hiddenCount} more tabs`;
    const collapseTooltip = labels.collapse || 'Collapse tabs';
    const scrollLeftLabel = labels.scrollLeft || 'Scroll tabs left';
    const scrollRightLabel = labels.scrollRight || 'Scroll tabs right';

    const showArrows = scrollState.overflows;

    return createElement(
        'div',
        { className: cls('haluva-data-grid__tabs-wrap', className), style: wrapStyle },
        showArrows &&
            createElement(
                'button',
                {
                    type: 'button',
                    className: 'haluva-data-grid__tab-nav',
                    disabled: !scrollState.canLeft,
                    title: scrollLeftLabel,
                    'aria-label': scrollLeftLabel,
                    onClick: () => scrollByStep(-1),
                },
                ICONS.chevLeft(),
            ),
        createElement(
            'div',
            {
                ...props,
                ref: listRef,
                role: 'tablist',
                'aria-label': ariaLabel,
                'data-expanded': expanded ? 'true' : undefined,
                className: 'haluva-data-grid__tabs',
                onScroll: updateScrollState,
            },
            displayedTabs.map((tab, idx) => {
                const selected = tab.value === value;
                const tooltipText =
                    tab.tooltip || (typeof tab.label === 'string' && tabMaxWidth != null ? tab.label : undefined);
                return createElement(
                    'button',
                    {
                        key: tab.value,
                        type: 'button',
                        role: 'tab',
                        'aria-selected': selected,
                        tabIndex: selected ? 0 : -1,
                        title: tooltipText,
                        className: 'haluva-data-grid__tab',
                        onClick: () => onChange?.(tab.value),
                        onKeyDown: (e) => handleKeyDown(e, idx),
                    },
                    tab.dot != null &&
                        createElement('span', {
                            className: 'haluva-data-grid__tab-dot',
                            'data-variant': tab.dot,
                            'aria-hidden': true,
                        }),
                    createElement('span', { className: 'haluva-data-grid__tab-label', style: labelMaxStyle }, tab.label),
                    tab.count != null &&
                        createElement('span', { className: 'haluva-data-grid__tab-count' }, tab.count),
                );
            }),
            hasOverflow &&
                !expanded &&
                hiddenCount > 0 &&
                createElement(
                    'button',
                    {
                        type: 'button',
                        className: 'haluva-data-grid__tab-more',
                        title: moreTooltip,
                        'aria-label': moreTooltip,
                        onClick: () => setExpanded(true),
                    },
                    `+${hiddenCount}`,
                ),
        ),
        showArrows &&
            createElement(
                'button',
                {
                    type: 'button',
                    className: 'haluva-data-grid__tab-nav',
                    disabled: !scrollState.canRight,
                    title: scrollRightLabel,
                    'aria-label': scrollRightLabel,
                    onClick: () => scrollByStep(1),
                },
                ICONS.chevRight(),
            ),
        hasOverflow &&
            expanded &&
            createElement(
                'button',
                {
                    type: 'button',
                    className: 'haluva-data-grid__tab-nav',
                    title: collapseTooltip,
                    'aria-label': collapseTooltip,
                    onClick: () => setExpanded(false),
                },
                '−',
            ),
    );
}

export function DataGridActions({ children, className, ...props }) {
    return createElement('div', { ...props, className: cls('haluva-data-grid__toolbar-right', className) }, children);
}

export function DataGridToolbarSeparator({ className }) {
    return createElement('span', {
        className: cls('haluva-data-grid__toolbar-sep', className),
        'aria-hidden': true,
    });
}

export function DataGridIconButton({
    label,
    icon,
    badge,
    dot = false,
    active = false,
    className,
    type = 'button',
    ...props
}) {
    return createElement(
        'button',
        {
            ...props,
            type,
            title: label,
            'aria-label': label,
            'data-active': active ? 'true' : undefined,
            className: cls('haluva-data-grid__icon-btn', className),
        },
        icon,
        badge != null && badge > 0 && createElement('span', { className: 'haluva-data-grid__icon-badge' }, badge),
        dot && !(badge > 0) && createElement('span', { className: 'haluva-data-grid__icon-dot', 'aria-hidden': true }),
    );
}

/* ==========================================================================
   3. Expandable Search
   ========================================================================== */
export function DataGridSearch({
    value = '',
    onChange,
    placeholder = 'Search...',
    tooltip = 'Search data',
    clearLabel = 'Clear search',
    debounceMs = 0,
    className,
}) {
    const [open, setOpen] = useState(() => Boolean(value));
    const [draft, setDraft] = useState(value);
    const inputRef = useRef(null);
    const timerRef = useRef(null);

    useEffect(() => {
        setDraft(value);
        if (value) setOpen(true);
    }, [value]);

    useEffect(() => () => clearTimeout(timerRef.current), []);

    const emitChange = (next) => {
        setDraft(next);
        if (debounceMs > 0) {
            clearTimeout(timerRef.current);
            timerRef.current = setTimeout(() => onChange?.(next), debounceMs);
        } else {
            onChange?.(next);
        }
    };

    const handleOpen = () => {
        if (!open) {
            setOpen(true);
            requestAnimationFrame(() => inputRef.current?.focus());
        } else {
            inputRef.current?.focus();
        }
    };

    const handleClearOrClose = () => {
        clearTimeout(timerRef.current);
        if (draft) {
            setDraft('');
            onChange?.('');
            inputRef.current?.focus();
        } else {
            setOpen(false);
        }
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Escape') {
            e.preventDefault();
            if (draft) {
                setDraft('');
                onChange?.('');
            } else {
                setOpen(false);
            }
        }
    };

    const handleBlur = (e) => {
        if (e.currentTarget.contains(e.relatedTarget)) return;
        if (!draft.trim()) setOpen(false);
    };

    const isOpen = open || Boolean(draft);

    return createElement(
        'div',
        {
            className: cls('haluva-data-grid__search', className),
            'data-open': isOpen ? 'true' : 'false',
            onBlur: handleBlur,
        },
        createElement(
            'div',
            { className: 'haluva-data-grid__search-box' },
            createElement(
                'button',
                {
                    type: 'button',
                    className: 'haluva-data-grid__search-trigger',
                    title: tooltip,
                    'aria-label': tooltip,
                    'aria-expanded': isOpen,
                    onClick: handleOpen,
                },
                ICONS.search(),
            ),
            createElement('input', {
                ref: inputRef,
                type: 'search',
                value: draft,
                onChange: (e) => emitChange(e.target.value),
                onKeyDown: handleKeyDown,
                placeholder,
                'aria-label': tooltip,
                className: 'haluva-data-grid__search-input',
            }),
            createElement(
                'button',
                {
                    type: 'button',
                    className: 'haluva-data-grid__search-clear',
                    title: clearLabel,
                    'aria-label': clearLabel,
                    onClick: handleClearOrClose,
                },
                ICONS.close(),
            ),
        ),
    );
}

/* ==========================================================================
   4. Filter Popover with Flyout Submenus & Active Filter Chips
   ========================================================================== */
export function DataGridFilter({
    groups = [],
    value = {},
    onChange,
    onReset,
    applyMode = false,
    labels = {},
    className,
}) {
    const l = {
        tooltip: 'Filter data',
        title: 'Filter data',
        all: 'All',
        reset: 'Reset',
        apply: 'Apply',
        searchPlaceholder: 'Search options...',
        emptySearch: 'No options found',
        ...labels,
    };

    const [open, setOpen] = useState(false);
    const [activeGroupKey, setActiveGroupKey] = useState(null);
    const [optionSearch, setOptionSearch] = useState('');
    const [draft, setDraft] = useState(value);
    const compact = useIsCompactViewport();

    const triggerRef = useRef(null);
    const panelRef = useRef(null);
    const flyoutAnchorRef = useRef(null);
    const flyoutRef = useRef(null);

    useEffect(() => {
        if (open) {
            setDraft(value);
        } else {
            setActiveGroupKey(null);
            setOptionSearch('');
        }
    }, [open, value]);

    const dismissRefs = useMemo(() => [triggerRef, panelRef, flyoutRef], []);
    useDismiss(open, dismissRefs, () => setOpen(false));

    const panelPos = useFloatingPosition(open, triggerRef, panelRef, 'end', 'bottom', 6);
    const flyoutOpen = open && !compact && activeGroupKey != null;
    const flyoutPos = useFloatingPosition(flyoutOpen, flyoutAnchorRef, flyoutRef, 'start', 'left', 6);

    const activeCount = useMemo(() => {
        let count = 0;
        for (const g of groups) {
            const v = value?.[g.key];
            if (Array.isArray(v)) {
                count += v.length;
            } else if (v != null && v !== '' && v !== 'all') {
                count += 1;
            }
        }
        return count;
    }, [groups, value]);

    const currentState = applyMode ? draft : value;

    const updateGroup = (group, optValue) => {
        const next = { ...(currentState || {}) };
        if (group.multiple) {
            const list = Array.isArray(next[group.key]) ? [...next[group.key]] : [];
            const idx = list.indexOf(optValue);
            if (idx >= 0) list.splice(idx, 1);
            else list.push(optValue);
            next[group.key] = list;
        } else {
            next[group.key] = optValue === 'all' ? '' : optValue;
        }

        if (applyMode) {
            setDraft(next);
        } else {
            onChange?.(next);
            if (!group.multiple) {
                setOpen(false);
            }
        }
    };

    const handleReset = () => {
        const empty = {};
        for (const g of groups) {
            empty[g.key] = g.multiple ? [] : '';
        }
        if (applyMode) {
            setDraft(empty);
        }
        if (onReset) onReset();
        else onChange?.(empty);
        if (!applyMode) setOpen(false);
    };

    const handleApply = () => {
        onChange?.(draft);
        setOpen(false);
    };

    const activeGroup = groups.find((g) => g.key === activeGroupKey) || null;

    const renderGroupOptions = (group) => {
        const q = optionSearch.trim().toLowerCase();
        const opts = q
            ? group.options.filter((o) => String(o.label).toLowerCase().includes(q))
            : group.options;
        const selected = currentState?.[group.key];
        const isAllSelected = group.multiple
            ? !Array.isArray(selected) || selected.length === 0
            : !selected || selected === 'all';

        return createElement(
            'div',
            null,
            (group.searchable || group.options.length > 7) &&
                createElement(
                    'div',
                    { className: 'haluva-dg-popover__search' },
                    createElement('input', {
                        type: 'search',
                        value: optionSearch,
                        onChange: (e) => setOptionSearch(e.target.value),
                        placeholder: group.searchPlaceholder || l.searchPlaceholder,
                        className: 'haluva-dg-popover__search-input',
                    }),
                ),
            createElement(
                'div',
                { className: 'haluva-dg-popover__list' },
                !group.multiple &&
                    !q &&
                    createElement(
                        'button',
                        {
                            type: 'button',
                            className: 'haluva-dg-menu-item',
                            'data-active': isAllSelected ? 'true' : undefined,
                            onClick: () => updateGroup(group, 'all'),
                        },
                        createElement('span', { className: 'haluva-dg-menu-item__lead' }, l.all),
                        isAllSelected &&
                            createElement('span', { className: 'haluva-dg-menu-item__trail' }, ICONS.check()),
                    ),
                opts.length === 0
                    ? createElement(
                          'div',
                          { className: 'haluva-dg-popover__header', style: { fontWeight: 400 } },
                          l.emptySearch,
                      )
                    : opts.map((opt) => {
                          const checked = group.multiple
                              ? Array.isArray(selected) && selected.includes(opt.value)
                              : selected === opt.value;
                          return createElement(
                              'button',
                              {
                                  key: opt.value,
                                  type: 'button',
                                  className: 'haluva-dg-menu-item',
                                  'data-active': checked ? 'true' : undefined,
                                  onClick: () => updateGroup(group, opt.value),
                              },
                              createElement(
                                  'span',
                                  { className: 'haluva-dg-menu-item__lead' },
                                  group.multiple &&
                                      createElement(
                                          'span',
                                          {
                                              className: 'haluva-dg-check-indicator',
                                              'data-checked': checked ? 'true' : undefined,
                                          },
                                          checked && ICONS.check(),
                                      ),
                                  createElement('span', null, opt.label),
                              ),
                              createElement(
                                  'span',
                                  { className: 'haluva-dg-menu-item__trail' },
                                  opt.count != null && createElement('span', null, opt.count),
                                  !group.multiple && checked && ICONS.check(),
                              ),
                          );
                      }),
            ),
        );
    };

    const getGroupActiveCount = (g) => {
        const v = currentState?.[g.key];
        if (Array.isArray(v)) return v.length;
        return v && v !== 'all' ? 1 : 0;
    };

    return createElement(
        'span',
        { ref: triggerRef, className: cls('inline-flex', className) },
        createElement(DataGridIconButton, {
            label: l.tooltip,
            icon: ICONS.filter(),
            badge: activeCount,
            active: activeCount > 0,
            'aria-expanded': open,
            'aria-haspopup': 'menu',
            onClick: () => setOpen((o) => !o),
        }),
        open &&
            typeof document !== 'undefined' &&
            createPortal(
                createElement(
                    'div',
                    {
                        ref: panelRef,
                        role: 'dialog',
                        'aria-label': l.title,
                        className: 'haluva-dg-popover',
                        style: {
                            top: panelPos.top,
                            left: panelPos.left,
                            visibility: panelPos.ready ? 'visible' : 'hidden',
                        },
                    },
                    createElement('div', { className: 'haluva-dg-popover__header' }, l.title),
                    createElement(
                        'div',
                        { className: 'haluva-dg-popover__list' },
                        groups.map((group) => {
                            const gCount = getGroupActiveCount(group);
                            const isExpanded = activeGroupKey === group.key;
                            return createElement(
                                'div',
                                { key: group.key },
                                createElement(
                                    'button',
                                    {
                                        type: 'button',
                                        className: 'haluva-dg-menu-item',
                                        'data-active': isExpanded ? 'true' : undefined,
                                        onMouseEnter: (e) => {
                                            if (!compact) {
                                                flyoutAnchorRef.current = e.currentTarget;
                                                setOptionSearch('');
                                                setActiveGroupKey(group.key);
                                            }
                                        },
                                        onClick: (e) => {
                                            flyoutAnchorRef.current = e.currentTarget;
                                            setOptionSearch('');
                                            setActiveGroupKey((prev) =>
                                                compact && prev === group.key ? null : group.key,
                                            );
                                        },
                                    },
                                    createElement('span', { className: 'haluva-dg-menu-item__lead' }, group.label),
                                    createElement(
                                        'span',
                                        { className: 'haluva-dg-menu-item__trail' },
                                        gCount > 0 &&
                                            createElement('span', { className: 'haluva-data-grid__icon-badge' }, gCount),
                                        compact ? ICONS.chevDown() : ICONS.chevRight(),
                                    ),
                                ),
                                compact &&
                                    isExpanded &&
                                    createElement(
                                        'div',
                                        { className: 'haluva-dg-submenu-inline' },
                                        renderGroupOptions(group),
                                    ),
                            );
                        }),
                    ),
                    (activeCount > 0 || applyMode) &&
                        createElement(
                            'div',
                            { className: 'haluva-dg-popover__footer' },
                            createElement(
                                'button',
                                { type: 'button', className: 'haluva-dg-popover__footer-btn', onClick: handleReset },
                                l.reset,
                            ),
                            applyMode &&
                                createElement(
                                    'button',
                                    {
                                        type: 'button',
                                        className: 'haluva-dg-popover__footer-btn',
                                        'data-primary': 'true',
                                        onClick: handleApply,
                                    },
                                    l.apply,
                                ),
                        ),
                ),
                document.body,
            ),
        flyoutOpen &&
            activeGroup &&
            typeof document !== 'undefined' &&
            createPortal(
                createElement(
                    'div',
                    {
                        ref: flyoutRef,
                        role: 'dialog',
                        'aria-label': activeGroup.label,
                        className: 'haluva-dg-popover',
                        style: {
                            top: flyoutPos.top,
                            left: flyoutPos.left,
                            visibility: flyoutPos.ready ? 'visible' : 'hidden',
                        },
                    },
                    createElement('div', { className: 'haluva-dg-popover__header' }, activeGroup.label),
                    renderGroupOptions(activeGroup),
                ),
                document.body,
            ),
    );
}

export function DataGridActiveFilters({ chips = [], onRemove, onReset, resetLabel = 'Reset filters', className }) {
    if (!chips.length) return null;
    return createElement(
        'div',
        { className: cls('haluva-data-grid__active-filters', className) },
        chips.map((chip) =>
            createElement(
                'span',
                { key: chip.key, className: 'haluva-data-grid__filter-chip' },
                chip.groupLabel &&
                    createElement('span', { className: 'haluva-data-grid__filter-chip-label' }, `${chip.groupLabel}:`),
                createElement('span', null, chip.label),
                createElement(
                    'button',
                    {
                        type: 'button',
                        className: 'haluva-data-grid__filter-chip-remove',
                        'aria-label': `Remove ${chip.label}`,
                        onClick: () => onRemove?.(chip),
                    },
                    ICONS.close(),
                ),
            ),
        ),
        onReset &&
            createElement(
                'button',
                { type: 'button', className: 'haluva-data-grid__filter-reset-link', onClick: onReset },
                resetLabel,
            ),
    );
}

/* ==========================================================================
   5. Column Visibility (Atur Kolom) + Persistence Hook
   ========================================================================== */
export function useDataGridColumnVisibility(storageKey, defaultColumnIds) {
    const defaultKey = defaultColumnIds.join('|');
    const [visibleColumns, setVisibleColumns] = useState(() => {
        if (typeof window === 'undefined' || !storageKey) return defaultColumnIds;
        try {
            const raw = window.localStorage.getItem(storageKey);
            if (!raw) return defaultColumnIds;
            const parsed = JSON.parse(raw);
            if (Array.isArray(parsed)) {
                const valid = parsed.filter((id) => defaultColumnIds.includes(id));
                if (valid.length > 0) return valid;
            }
        } catch {
            // ignore storage errors
        }
        return defaultColumnIds;
    });

    const update = useCallback(
        (next) => {
            setVisibleColumns(next);
            if (typeof window !== 'undefined' && storageKey) {
                try {
                    window.localStorage.setItem(storageKey, JSON.stringify(next));
                } catch {
                    // ignore storage errors
                }
            }
        },
        [storageKey],
    );

    const reset = useCallback(() => {
        update(defaultKey.split('|').filter(Boolean));
    }, [defaultKey, update]);

    return [visibleColumns, update, reset];
}

export function DataGridColumnVisibility({
    columns = [],
    visibleColumns = [],
    onChange,
    defaultVisibleColumns,
    labels = {},
    className,
}) {
    const l = {
        tooltip: 'Manage columns',
        title: 'Manage columns',
        showAll: 'Show all',
        reset: 'Reset to default',
        searchPlaceholder: 'Search columns...',
        ...labels,
    };

    const [open, setOpen] = useState(false);
    const [query, setQuery] = useState('');
    const triggerRef = useRef(null);
    const panelRef = useRef(null);

    const dismissRefs = useMemo(() => [triggerRef, panelRef], []);
    useDismiss(open, dismissRefs, () => setOpen(false));
    const panelPos = useFloatingPosition(open, triggerRef, panelRef, 'end', 'bottom', 6);

    const visibleSet = useMemo(() => new Set(visibleColumns), [visibleColumns]);
    const hiddenCount = columns.filter((c) => c.hideable !== false && !visibleSet.has(c.id)).length;

    const filteredCols = useMemo(() => {
        const q = query.trim().toLowerCase();
        if (!q) return columns;
        return columns.filter((c) => String(c.label).toLowerCase().includes(q));
    }, [columns, query]);

    const toggle = (col) => {
        if (col.hideable === false) return;
        const isVisible = visibleSet.has(col.id);
        if (isVisible && visibleColumns.length <= 1) return;
        const next = isVisible
            ? visibleColumns.filter((id) => id !== col.id)
            : columns.map((c) => c.id).filter((id) => id === col.id || visibleSet.has(id));
        onChange?.(next);
    };

    const handleShowAll = () => {
        onChange?.(columns.map((c) => c.id));
    };

    const handleReset = () => {
        onChange?.(defaultVisibleColumns || columns.map((c) => c.id));
    };

    return createElement(
        'span',
        { ref: triggerRef, className: cls('inline-flex', className) },
        createElement(DataGridIconButton, {
            label: l.tooltip,
            icon: ICONS.columns(),
            dot: hiddenCount > 0,
            active: hiddenCount > 0,
            'aria-expanded': open,
            'aria-haspopup': 'dialog',
            onClick: () => setOpen((o) => !o),
        }),
        open &&
            typeof document !== 'undefined' &&
            createPortal(
                createElement(
                    'div',
                    {
                        ref: panelRef,
                        role: 'dialog',
                        'aria-label': l.title,
                        className: 'haluva-dg-popover',
                        style: {
                            top: panelPos.top,
                            left: panelPos.left,
                            visibility: panelPos.ready ? 'visible' : 'hidden',
                        },
                    },
                    createElement('div', { className: 'haluva-dg-popover__header' }, l.title),
                    columns.length > 6 &&
                        createElement(
                            'div',
                            { className: 'haluva-dg-popover__search' },
                            createElement('input', {
                                type: 'search',
                                value: query,
                                onChange: (e) => setQuery(e.target.value),
                                placeholder: l.searchPlaceholder,
                                className: 'haluva-dg-popover__search-input',
                            }),
                        ),
                    createElement(
                        'div',
                        { className: 'haluva-dg-popover__list' },
                        filteredCols.map((col) => {
                            const checked = visibleSet.has(col.id);
                            const locked = col.hideable === false || (checked && visibleColumns.length <= 1);
                            return createElement(
                                'button',
                                {
                                    key: col.id,
                                    type: 'button',
                                    role: 'menuitemcheckbox',
                                    'aria-checked': checked,
                                    disabled: locked,
                                    className: 'haluva-dg-menu-item',
                                    onClick: () => toggle(col),
                                },
                                createElement(
                                    'span',
                                    { className: 'haluva-dg-menu-item__lead' },
                                    createElement(
                                        'span',
                                        {
                                            className: 'haluva-dg-check-indicator',
                                            'data-checked': checked ? 'true' : undefined,
                                            'data-disabled': locked ? 'true' : undefined,
                                        },
                                        checked && ICONS.check(),
                                    ),
                                    createElement('span', null, col.label),
                                ),
                            );
                        }),
                    ),
                    createElement(
                        'div',
                        { className: 'haluva-dg-popover__footer' },
                        createElement(
                            'button',
                            { type: 'button', className: 'haluva-dg-popover__footer-btn', onClick: handleShowAll },
                            l.showAll,
                        ),
                        createElement(
                            'button',
                            { type: 'button', className: 'haluva-dg-popover__footer-btn', onClick: handleReset },
                            l.reset,
                        ),
                    ),
                ),
                document.body,
            ),
    );
}

/* ==========================================================================
   6. Sort Popover (with direction flyout) + Synchronized Sortable Header
   ========================================================================== */
export function DataGridSort({
    options = [],
    value = null,
    onChange,
    labels = {},
    className,
}) {
    const l = {
        tooltip: 'Sort data',
        title: 'Sort by',
        reset: 'Reset sort',
        asc: 'Ascending',
        desc: 'Descending',
        ...labels,
    };

    const [open, setOpen] = useState(false);
    const [activeKey, setActiveKey] = useState(null);
    const compact = useIsCompactViewport();

    const triggerRef = useRef(null);
    const panelRef = useRef(null);
    const flyoutAnchorRef = useRef(null);
    const flyoutRef = useRef(null);

    useEffect(() => {
        if (!open) setActiveKey(null);
    }, [open]);

    const dismissRefs = useMemo(() => [triggerRef, panelRef, flyoutRef], []);
    useDismiss(open, dismissRefs, () => setOpen(false));

    const panelPos = useFloatingPosition(open, triggerRef, panelRef, 'end', 'bottom', 6);
    const flyoutOpen = open && !compact && activeKey != null;
    const flyoutPos = useFloatingPosition(flyoutOpen, flyoutAnchorRef, flyoutRef, 'start', 'left', 6);

    const activeOption = options.find((o) => o.key === activeKey) || null;

    const selectDirection = (key, direction) => {
        onChange?.({ key, direction });
        setOpen(false);
    };

    const renderDirections = (opt) => {
        const isAsc = value?.key === opt.key && value?.direction === 'asc';
        const isDesc = value?.key === opt.key && value?.direction === 'desc';
        return createElement(
            'div',
            { className: 'haluva-dg-popover__list' },
            createElement(
                'button',
                {
                    type: 'button',
                    className: 'haluva-dg-menu-item',
                    'data-active': isAsc ? 'true' : undefined,
                    onClick: () => selectDirection(opt.key, 'asc'),
                },
                createElement('span', { className: 'haluva-dg-menu-item__lead' }, opt.ascLabel || l.asc),
                isAsc && createElement('span', { className: 'haluva-dg-menu-item__trail' }, ICONS.check()),
            ),
            createElement(
                'button',
                {
                    type: 'button',
                    className: 'haluva-dg-menu-item',
                    'data-active': isDesc ? 'true' : undefined,
                    onClick: () => selectDirection(opt.key, 'desc'),
                },
                createElement('span', { className: 'haluva-dg-menu-item__lead' }, opt.descLabel || l.desc),
                isDesc && createElement('span', { className: 'haluva-dg-menu-item__trail' }, ICONS.check()),
            ),
        );
    };

    return createElement(
        'span',
        { ref: triggerRef, className: cls('inline-flex', className) },
        createElement(DataGridIconButton, {
            label: l.tooltip,
            icon: ICONS.sort(),
            dot: Boolean(value?.key),
            active: Boolean(value?.key),
            'aria-expanded': open,
            'aria-haspopup': 'menu',
            onClick: () => setOpen((o) => !o),
        }),
        open &&
            typeof document !== 'undefined' &&
            createPortal(
                createElement(
                    'div',
                    {
                        ref: panelRef,
                        role: 'dialog',
                        'aria-label': l.title,
                        className: 'haluva-dg-popover',
                        style: {
                            top: panelPos.top,
                            left: panelPos.left,
                            visibility: panelPos.ready ? 'visible' : 'hidden',
                        },
                    },
                    createElement('div', { className: 'haluva-dg-popover__header' }, l.title),
                    createElement(
                        'div',
                        { className: 'haluva-dg-popover__list' },
                        options.map((opt) => {
                            const isCurrent = value?.key === opt.key;
                            const isExpanded = activeKey === opt.key;
                            return createElement(
                                'div',
                                { key: opt.key },
                                createElement(
                                    'button',
                                    {
                                        type: 'button',
                                        className: 'haluva-dg-menu-item',
                                        'data-active': isExpanded || isCurrent ? 'true' : undefined,
                                        onMouseEnter: (e) => {
                                            if (!compact) {
                                                flyoutAnchorRef.current = e.currentTarget;
                                                setActiveKey(opt.key);
                                            }
                                        },
                                        onClick: (e) => {
                                            flyoutAnchorRef.current = e.currentTarget;
                                            setActiveKey((prev) => (compact && prev === opt.key ? null : opt.key));
                                        },
                                    },
                                    createElement('span', { className: 'haluva-dg-menu-item__lead' }, opt.label),
                                    createElement(
                                        'span',
                                        { className: 'haluva-dg-menu-item__trail' },
                                        isCurrent &&
                                            createElement(
                                                'span',
                                                null,
                                                value.direction === 'asc'
                                                    ? opt.ascLabel || l.asc
                                                    : opt.descLabel || l.desc,
                                            ),
                                        compact ? ICONS.chevDown() : ICONS.chevRight(),
                                    ),
                                ),
                                compact &&
                                    isExpanded &&
                                    createElement(
                                        'div',
                                        { className: 'haluva-dg-submenu-inline' },
                                        renderDirections(opt),
                                    ),
                            );
                        }),
                    ),
                    value?.key &&
                        createElement(
                            'div',
                            { className: 'haluva-dg-popover__footer' },
                            createElement(
                                'button',
                                {
                                    type: 'button',
                                    className: 'haluva-dg-popover__footer-btn',
                                    onClick: () => {
                                        onChange?.(null);
                                        setOpen(false);
                                    },
                                },
                                l.reset,
                            ),
                        ),
                ),
                document.body,
            ),
        flyoutOpen &&
            activeOption &&
            typeof document !== 'undefined' &&
            createPortal(
                createElement(
                    'div',
                    {
                        ref: flyoutRef,
                        role: 'dialog',
                        'aria-label': activeOption.label,
                        className: 'haluva-dg-popover',
                        style: {
                            top: flyoutPos.top,
                            left: flyoutPos.left,
                            visibility: flyoutPos.ready ? 'visible' : 'hidden',
                        },
                    },
                    createElement('div', { className: 'haluva-dg-popover__header' }, activeOption.label),
                    renderDirections(activeOption),
                ),
                document.body,
            ),
    );
}

export function DataGridSortHeader({
    sortKey,
    sort,
    onSortChange,
    icon,
    align = 'start',
    children,
    className,
    ...props
}) {
    const active = sort?.key === sortKey;
    const direction = active ? sort.direction : null;
    const ariaSort = direction === 'asc' ? 'ascending' : direction === 'desc' ? 'descending' : 'none';

    const handleClick = () => {
        if (!active) onSortChange?.({ key: sortKey, direction: 'asc' });
        else if (direction === 'asc') onSortChange?.({ key: sortKey, direction: 'desc' });
        else onSortChange?.(null);
    };

    const alignClass =
        align === 'end'
            ? 'haluva-data-grid__end'
            : align === 'center'
              ? 'haluva-data-grid__center'
              : align === 'number'
                ? 'haluva-data-grid__number'
                : undefined;

    return createElement(
        'th',
        { ...props, scope: 'col', 'aria-sort': ariaSort, className: cls(alignClass, className) },
        createElement(
            'button',
            {
                type: 'button',
                className: 'haluva-data-grid__sort-btn',
                'data-active': active ? 'true' : undefined,
                onClick: handleClick,
            },
            icon != null && createElement('span', { className: 'haluva-data-grid__col-icon' }, icon),
            createElement('span', null, children),
            createElement(
                'span',
                { className: 'haluva-data-grid__sort-icon' },
                direction === 'asc'
                    ? ICONS.sortAsc()
                    : direction === 'desc'
                      ? ICONS.sortDesc()
                      : svgIcon(['m7 15 5 5 5-5', 'm7 9 5-5 5 5'], 12),
            ),
        ),
    );
}

/* ==========================================================================
   7. Row Actions Dropdown (Portal-rendered, touchscreen & scroll safe)
   ========================================================================== */
export function DataGridRowActions({
    items = [],
    label = 'Actions',
    ariaLabel,
    variant = 'button',
    className,
}) {
    const [open, setOpen] = useState(false);
    const triggerRef = useRef(null);
    const panelRef = useRef(null);

    const dismissRefs = useMemo(() => [triggerRef, panelRef], []);
    useDismiss(open, dismissRefs, () => setOpen(false));
    const panelPos = useFloatingPosition(open, triggerRef, panelRef, 'end', 'bottom', 4);

    if (!items.length) return null;

    return createElement(
        'span',
        {
            ref: triggerRef,
            className: cls('inline-flex', className),
            onClick: (e) => e.stopPropagation(),
        },
        createElement(
            'button',
            {
                type: 'button',
                className: 'haluva-data-grid__row-action-trigger',
                'data-variant': variant,
                'aria-label': ariaLabel || label,
                'aria-expanded': open,
                'aria-haspopup': 'menu',
                title: variant === 'icon' ? ariaLabel || label : undefined,
                onClick: (e) => {
                    e.stopPropagation();
                    setOpen((o) => !o);
                },
            },
            variant === 'icon'
                ? ICONS.dots()
                : createElement(
                      'span',
                      { style: { display: 'inline-flex', alignItems: 'center', gap: 4 } },
                      createElement('span', null, label),
                      ICONS.chevDown(),
                  ),
        ),
        open &&
            typeof document !== 'undefined' &&
            createPortal(
                createElement(
                    'div',
                    {
                        ref: panelRef,
                        role: 'menu',
                        'aria-label': ariaLabel || label,
                        className: 'haluva-dg-popover',
                        style: {
                            top: panelPos.top,
                            left: panelPos.left,
                            minWidth: 184,
                            visibility: panelPos.ready ? 'visible' : 'hidden',
                        },
                        onClick: (e) => e.stopPropagation(),
                    },
                    items.flatMap((item) => {
                        const content = createElement(
                            'span',
                            { className: 'haluva-dg-menu-item__lead' },
                            item.icon != null && item.icon,
                            createElement('span', null, item.label),
                        );

                        const node =
                            item.href && !item.disabled
                                ? createElement(
                                      'a',
                                      {
                                          key: item.key,
                                          href: item.href,
                                          role: 'menuitem',
                                          className: 'haluva-dg-menu-item',
                                          'data-destructive': item.destructive ? 'true' : undefined,
                                          onClick: (e) => {
                                              setOpen(false);
                                              if (item.onSelect) {
                                                  e.preventDefault();
                                                  item.onSelect();
                                              }
                                          },
                                      },
                                      content,
                                  )
                                : createElement(
                                      'button',
                                      {
                                          key: item.key,
                                          type: 'button',
                                          role: 'menuitem',
                                          disabled: item.disabled,
                                          title: item.disabled ? item.disabledReason : undefined,
                                          className: 'haluva-dg-menu-item',
                                          'data-destructive': item.destructive ? 'true' : undefined,
                                          onClick: () => {
                                              if (item.disabled) return;
                                              setOpen(false);
                                              item.onSelect?.();
                                          },
                                      },
                                      content,
                                  );

                        if (!item.separatorBefore) return [node];
                        return [
                            createElement('div', { key: `${item.key}-sep`, className: 'haluva-dg-menu-sep', role: 'separator' }),
                            node,
                        ];
                    }),
                ),
                document.body,
            ),
    );
}

/* ==========================================================================
   8. Selection Bar (Optional Bulk Actions)
   ========================================================================== */
export function DataGridSelectionBar({
    selectedCount = 0,
    label,
    clearLabel = 'Clear selection',
    onClear,
    actions,
    className,
}) {
    if (selectedCount <= 0) return null;
    return createElement(
        'div',
        { role: 'status', className: cls('haluva-data-grid__selection-bar', className) },
        createElement(
            'div',
            { className: 'haluva-data-grid__selection-info' },
            createElement('span', null, label || `${selectedCount} selected`),
            onClear &&
                createElement(
                    'button',
                    { type: 'button', className: 'haluva-data-grid__filter-reset-link', onClick: onClear },
                    clearLabel,
                ),
        ),
        actions != null && createElement('div', { className: 'haluva-data-grid__selection-actions' }, actions),
    );
}

/* ==========================================================================
   9. Table Body State Helpers (preserve thead & footer!)
   ========================================================================== */
export function DataGridEmptyRow({ colSpan, title, description, action }) {
    return createElement(
        'tr',
        { className: 'haluva-data-grid__state-row' },
        createElement(
            'td',
            { colSpan, className: 'haluva-data-grid__state-cell' },
            createElement(
                'div',
                { className: 'haluva-data-grid__state-inner' },
                createElement('p', { className: 'haluva-data-grid__state-title' }, title),
                description != null && createElement('p', { className: 'haluva-data-grid__state-desc' }, description),
                action != null && createElement('div', { className: 'haluva-data-grid__state-action' }, action),
            ),
        ),
    );
}

export function DataGridErrorRow({ colSpan, title = 'Failed to load data', description, retryLabel = 'Retry', onRetry }) {
    return createElement(DataGridEmptyRow, {
        colSpan,
        title,
        description,
        action:
            onRetry &&
            createElement(
                'button',
                {
                    type: 'button',
                    className: 'haluva-button',
                    'data-variant': 'secondary',
                    'data-size': 'sm',
                    onClick: onRetry,
                },
                retryLabel,
            ),
    });
}

export function DataGridLoadingRows({ columns = 4, rows = 5 }) {
    return Array.from({ length: rows }, (_, r) =>
        createElement(
            'tr',
            { key: r, className: 'haluva-data-grid__state-row', 'aria-hidden': true },
            Array.from({ length: columns }, (_, c) =>
                createElement(
                    'td',
                    { key: c },
                    createElement('span', {
                        className: 'haluva-skeleton',
                        'data-variant': 'line',
                        style: {
                            display: 'block',
                            height: 14,
                            width: c === 0 ? '48%' : c === columns - 1 ? '60%' : `${65 + ((r * 17 + c * 11) % 28)}%`,
                        },
                    }),
                ),
            ),
        ),
    );
}

/* ==========================================================================
   10. Integrated Footer Pagination (100% localizable)
   ========================================================================== */
function getPageItems(current, total) {
    if (total <= 5) return Array.from({ length: total }, (_, i) => i + 1);
    const pages = [1];
    if (current > 3) pages.push('ellipsis-start');
    const start = Math.max(2, current - 1);
    const end = Math.min(total - 1, current + 1);
    for (let p = start; p <= end; p++) pages.push(p);
    if (current < total - 2) pages.push('ellipsis-end');
    pages.push(total);
    return pages;
}

export function DataGridPagination({
    page = 1,
    pageSize = 10,
    totalItems = 0,
    pageSizeOptions = [10, 25, 50, 100],
    onPageChange,
    onPageSizeChange,
    showFirstLast = false,
    labels = {},
    className,
}) {
    const selectId = useId();
    const totalPages = Math.max(1, Math.ceil(totalItems / Math.max(1, pageSize)));
    const safePage = Math.min(Math.max(1, page), totalPages);
    const from = totalItems === 0 ? 0 : (safePage - 1) * pageSize + 1;
    const to = totalItems === 0 ? 0 : Math.min(safePage * pageSize, totalItems);

    const summaryText =
        typeof labels.summary === 'function'
            ? labels.summary({ from, to, total: totalItems, page: safePage, totalPages })
            : `Showing ${from}–${to} of ${totalItems}`;

    const rowsPerPageLabel = labels.rowsPerPage ?? 'Rows per page';
    const prevLabel = labels.previous ?? 'Previous page';
    const nextLabel = labels.next ?? 'Next page';
    const firstLabel = labels.first ?? 'First page';
    const lastLabel = labels.last ?? 'Last page';
    const navLabel = labels.navigation ?? 'Pagination';

    const pages = getPageItems(safePage, totalPages);

    return createElement(
        'div',
        { className: cls('haluva-data-grid__pagination', className) },
        createElement('div', { className: 'haluva-data-grid__pagination-summary' }, summaryText),
        createElement(
            'div',
            { className: 'haluva-data-grid__pagination-controls' },
            onPageSizeChange &&
                createElement(
                    'div',
                    { className: 'haluva-data-grid__page-size' },
                    createElement('label', { htmlFor: selectId }, rowsPerPageLabel),
                    createElement(
                        'select',
                        {
                            id: selectId,
                            value: pageSize,
                            onChange: (e) => onPageSizeChange(Number(e.target.value)),
                            className: 'haluva-data-grid__page-size-select',
                        },
                        pageSizeOptions.map((opt) =>
                            createElement('option', { key: opt, value: opt }, opt),
                        ),
                    ),
                ),
            createElement(
                'nav',
                { 'aria-label': navLabel, className: 'haluva-data-grid__page-nav' },
                showFirstLast &&
                    createElement(
                        'button',
                        {
                            type: 'button',
                            className: 'haluva-data-grid__page-btn',
                            disabled: safePage <= 1,
                            'aria-label': firstLabel,
                            title: firstLabel,
                            onClick: () => onPageChange?.(1),
                        },
                        ICONS.chevFirst(),
                    ),
                createElement(
                    'button',
                    {
                        type: 'button',
                        className: 'haluva-data-grid__page-btn',
                        disabled: safePage <= 1,
                        'aria-label': prevLabel,
                        title: prevLabel,
                        onClick: () => onPageChange?.(safePage - 1),
                    },
                    ICONS.chevLeft(),
                ),
                pages.map((item) =>
                    typeof item === 'number'
                        ? createElement(
                              'button',
                              {
                                  key: item,
                                  type: 'button',
                                  className: 'haluva-data-grid__page-btn',
                                  'aria-current': item === safePage ? 'page' : undefined,
                                  onClick: () => onPageChange?.(item),
                              },
                              item,
                          )
                        : createElement(
                              'span',
                              { key: item, className: 'haluva-data-grid__page-ellipsis', 'aria-hidden': true },
                              '…',
                          ),
                ),
                createElement(
                    'button',
                    {
                        type: 'button',
                        className: 'haluva-data-grid__page-btn',
                        disabled: safePage >= totalPages,
                        'aria-label': nextLabel,
                        title: nextLabel,
                        onClick: () => onPageChange?.(safePage + 1),
                    },
                    ICONS.chevRight(),
                ),
                showFirstLast &&
                    createElement(
                        'button',
                        {
                            type: 'button',
                            className: 'haluva-data-grid__page-btn',
                            disabled: safePage >= totalPages,
                            'aria-label': lastLabel,
                            title: lastLabel,
                            onClick: () => onPageChange?.(totalPages),
                        },
                        ICONS.chevLast(),
                    ),
            ),
        ),
    );
}
