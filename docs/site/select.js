const mounted = new WeakMap();
let nextId = 0;

export function enhanceSelect(select) {
    if (select.multiple || select.size > 1 || mounted.has(select)) return mounted.get(select);
    const host = select.parentElement;
    const doc = select.ownerDocument;
    const create = (tag, className) => Object.assign(doc.createElement(tag), { className });
    const id = 'haluva-options-' + ++nextId;
    const trigger = create('button', 'haluva-control haluva-select-trigger');
    trigger.type = 'button';
    trigger.setAttribute('aria-haspopup', 'listbox');
    trigger.setAttribute('aria-controls', id);
    trigger.setAttribute('aria-expanded', 'false');
    const value = create('span', 'haluva-select-value');
    value.id = id + '-value';
    trigger.append(value);
    const panel = create('div', 'haluva-select-panel');
    panel.setAttribute('popover', 'manual');
    panel.hidden = true;
    const search = create('input', 'haluva-control haluva-select-search');
    search.type = 'search';
    search.placeholder = 'Cari opsi…';
    search.autocomplete = 'off';
    search.setAttribute('aria-label', 'Cari opsi');
    search.setAttribute('role', 'combobox');
    search.setAttribute('aria-expanded', 'true');
    search.setAttribute('aria-autocomplete', 'list');
    search.setAttribute('aria-controls', id);
    const list = create('div', 'haluva-select-list');
    list.id = id;
    list.setAttribute('role', 'listbox');
    list.setAttribute('aria-label', 'Pilihan');
    const empty = create('p', 'haluva-select-empty');
    empty.setAttribute('role', 'status');
    panel.append(search, list, empty);
    host.append(trigger, panel);
    select.hidden = true;

    let active = -1;
    let matches = [];
    const baseEvents = new AbortController();
    let openEvents;
    const topLayer = typeof panel.showPopover === 'function';

    function sync() {
        const selected = select.selectedOptions[0];
        value.textContent = selected?.dataset.display || selected?.label || 'Pilih opsi';
        trigger.disabled = select.matches(':disabled');
        const labels = [...select.labels];
        labels.forEach((label, i) => { if (!label.id) label.id = id + '-label-' + i; });
        const labelledBy = select.getAttribute('aria-labelledby') || labels.map(label => label.id).join(' ');
        const label = select.getAttribute('aria-label');
        if (labelledBy) trigger.setAttribute('aria-labelledby', labelledBy + ' ' + value.id);
        else {
            trigger.removeAttribute('aria-labelledby');
            if (label) trigger.setAttribute('aria-label', label + ': ' + value.textContent);
            else trigger.removeAttribute('aria-label');
        }
        for (const attribute of ['aria-describedby', 'aria-invalid']) {
            if (select.hasAttribute(attribute)) trigger.setAttribute(attribute, select.getAttribute(attribute));
            else trigger.removeAttribute(attribute);
        }
        if (trigger.disabled) close(false);
    }

    function activate(index, scroll = true) {
        matches[active]?.element.removeAttribute('data-active');
        active = index;
        const current = matches[active]?.element;
        if (current) {
            current.setAttribute('data-active', '');
            search.setAttribute('aria-activedescendant', current.id);
            if (scroll) current.scrollIntoView({ block: 'nearest' });
        } else search.removeAttribute('aria-activedescendant');
    }

    function renderOptions() {
        const query = search.value.trim().toLocaleLowerCase();
        list.replaceChildren();
        matches = [];
        let count = 0;
        function append(option, target) {
            if (option.hidden || !option.label.toLocaleLowerCase().includes(query)) return;
            const element = create('div', 'haluva-select-option');
            element.id = id + '-' + count++;
            element.setAttribute('role', 'option');
            element.setAttribute('aria-selected', String(option.selected));
            element.textContent = option.label;
            if (option.matches(':disabled')) element.setAttribute('aria-disabled', 'true');
            else {
                element.dataset.index = matches.length;
                matches.push({ option, element });
            }
            target.append(element);
        }
        for (const child of select.children) {
            if (child.tagName === 'OPTION') append(child, list);
            if (child.tagName !== 'OPTGROUP' || child.hidden) continue;
            const group = create('div', 'haluva-select-options-group');
            const title = create('div', 'haluva-select-option-heading');
            title.id = id + '-group-' + list.childElementCount;
            title.textContent = child.label;
            group.setAttribute('role', 'group');
            group.setAttribute('aria-labelledby', title.id);
            group.append(title);
            for (const option of child.children) append(option, group);
            if (group.childElementCount > 1) list.append(group);
        }
        empty.hidden = Boolean(count);
        empty.textContent = count ? '' : 'Opsi tidak ditemukan.';
        active = -1;
        const selected = matches.findIndex(item => item.option.selected);
        activate(selected < 0 && matches.length ? 0 : selected, false);
        list.scrollTop = 0;
    }

    function position() {
        if (!topLayer) return;
        const anchor = host.closest('.haluva-control-group') ?? host;
        const rect = anchor.getBoundingClientRect();
        const viewport = doc.documentElement;
        if (rect.bottom < 0 || rect.top > viewport.clientHeight) return close(false);
        const width = Math.min(Math.max(rect.width, 190), viewport.clientWidth - 16);
        const rtl = getComputedStyle(anchor).direction === 'rtl';
        const left = rtl ? rect.right - width : rect.left;
        const below = viewport.clientHeight - rect.bottom - 12;
        const above = rect.top - 12;
        const flip = below < 230 && above > below;
        panel.style.width = width + 'px';
        panel.style.left = Math.max(8, Math.min(left, viewport.clientWidth - width - 8)) + 'px';
        panel.style.top = flip ? 'auto' : rect.bottom + 4 + 'px';
        panel.style.bottom = flip ? viewport.clientHeight - rect.top + 4 + 'px' : 'auto';
        list.style.maxHeight = Math.max(48, Math.min(220, (flip ? above : below) - 54)) + 'px';
    }

    function open() {
        if (trigger.disabled || !panel.hidden) return;
        panel.hidden = false;
        trigger.setAttribute('aria-expanded', 'true');
        search.value = '';
        renderOptions();
        if (topLayer) panel.showPopover();
        position();
        search.focus({ preventScroll: true });
        openEvents = new AbortController();
        const options = { signal: openEvents.signal };
        doc.addEventListener('pointerdown', event => {
            if (!host.parentElement.contains(event.target)) close(false);
        }, options);
        host.parentElement.addEventListener('focusout', event => {
            if (!host.parentElement.contains(event.relatedTarget)) close(false);
        }, options);
        doc.addEventListener('scroll', position, { ...options, capture: true });
        doc.defaultView.addEventListener('resize', position, options);
    }

    function close(restore) {
        if (panel.hidden) return;
        openEvents?.abort();
        panel.hidden = true;
        if (topLayer && panel.matches(':popover-open')) panel.hidePopover();
        trigger.setAttribute('aria-expanded', 'false');
        if (restore) trigger.focus({ preventScroll: true });
    }

    function choose(index) {
        const match = matches[index];
        if (!match) return;
        if (select.selectedIndex !== match.option.index) {
            select.selectedIndex = match.option.index;
            select.dispatchEvent(new Event('input', { bubbles: true }));
            select.dispatchEvent(new Event('change', { bubbles: true }));
        }
        sync();
        close(true);
    }

    const options = { signal: baseEvents.signal };
    trigger.addEventListener('click', () => panel.hidden ? open() : close(true), options);
    for (const label of select.labels) {
        label.addEventListener('click', event => {
            if (event.target.closest('button, input, select, a')) return;
            event.preventDefault();
            open();
        }, options);
    }
    host.closest('.haluva-control-group')?.addEventListener('click', event => {
        if (event.target.closest('.haluva-control-affix') || event.target === event.currentTarget) {
            if (panel.hidden) open();
            else close(true);
        }
    }, options);
    trigger.addEventListener('keydown', event => {
        if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
        event.preventDefault();
        open();
        if (event.key === 'ArrowUp' && matches.length) activate(matches.length - 1);
    }, options);
    search.addEventListener('input', renderOptions, options);
    search.addEventListener('keydown', event => {
        const { key } = event;
        if (key === 'Tab') {
            close(true);
            return;
        }
        if (!['ArrowDown', 'ArrowUp', 'Escape', 'Enter'].includes(key)) return;
        event.preventDefault();
        if (key === 'Escape') close(true);
        else if (key === 'Enter') choose(active);
        else if (matches.length) activate(Math.max(0, Math.min(active + (key === 'ArrowDown' ? 1 : -1), matches.length - 1)));
    }, options);
    list.addEventListener('pointerdown', event => event.preventDefault(), options);
    list.addEventListener('click', event => {
        const item = event.target.closest('[data-index]');
        if (item) choose(Number(item.dataset.index));
    }, options);
    select.addEventListener('change', sync, options);
    select.addEventListener('invalid', event => {
        event.preventDefault();
        trigger.focus();
        trigger.setAttribute('aria-invalid', 'true');
        open();
    }, options);
    select.form?.addEventListener('reset', () => requestAnimationFrame(() => { close(false); sync(); }), options);
    const observer = new MutationObserver(() => { sync(); if (!panel.hidden) renderOptions(); });
    observer.observe(select, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ['disabled', 'selected', 'value', 'label', 'data-display', 'hidden', 'aria-label', 'aria-labelledby', 'aria-invalid', 'aria-describedby'] });
    const fieldset = select.closest('fieldset');
    if (fieldset) observer.observe(fieldset, { attributes: true, attributeFilter: ['disabled'] });

    const controller = { sync, destroy() {
        close(false);
        baseEvents.abort();
        observer.disconnect();
        trigger.remove();
        panel.remove();
        select.hidden = false;
        mounted.delete(select);
    }};
    mounted.set(select, controller);
    sync();
    return controller;
}

export function initSelects(root = document) {
    root.querySelectorAll('.haluva-select > select:not([hidden])').forEach(enhanceSelect);
}

export function destroySelects(root) {
    root.querySelectorAll('.haluva-select > select[hidden]').forEach(select => mounted.get(select)?.destroy());
}
