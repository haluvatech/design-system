"use client";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import {
  cloneElement,
  createElement,
  Fragment as Fragment2,
  isValidElement,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState
} from "react";
const PRESS = 500;
const SLOP = 10;
const isMenuKey = (e) => e.key === "ContextMenu" || e.shiftKey && e.key === "F10";
const FOCUSABLE = 'button, [href], input, select, textarea, summary, [tabindex]:not([tabindex="-1"])';
const editable = (el) => !!el?.closest('input, textarea, select, [contenteditable=""], [contenteditable="true"]');
function ContextMenu({
  children,
  items,
  title,
  "aria-label": ariaLabel = "Actions",
  disabled,
  onOpenChange,
  width,
  menuClassName
}) {
  const uid = useId();
  const area = useRef(null);
  const [at, setAt] = useState(null);
  const count = useRef(0);
  const handled = useRef(0);
  const press = useRef(null);
  const report = useRef(onOpenChange);
  report.current = onOpenChange;
  const build = (target) => {
    const list2 = typeof items === "function" ? items(target) : items;
    return Array.isArray(list2) ? list2.filter(Boolean) : [];
  };
  const openAt = (x, y, target, keyboard) => {
    if (disabled || !build(target).length) return false;
    const now = document.activeElement;
    const root = area.current;
    const hit = target.closest(FOCUSABLE);
    const back = now && root?.contains(now) ? now : hit && root?.contains(hit) ? hit : root && root.tabIndex >= 0 ? root : null;
    setAt({ x, y, target, back, keyboard, n: ++count.current });
    report.current?.(true, target);
    return true;
  };
  const close = (focusBack) => {
    const back = at?.back ?? null;
    if (focusBack === "now") back?.focus({ preventScroll: true });
    setAt(null);
    report.current?.(false, null);
    if (focusBack === true) refocus(back);
  };
  useEffect(() => () => window.clearTimeout(press.current?.timer), []);
  const endPress = () => {
    window.clearTimeout(press.current?.timer);
    press.current = null;
  };
  if (!isValidElement(children)) return /* @__PURE__ */ jsx(Fragment, { children });
  const own = children.props;
  const call = (name, e) => own[name]?.(e);
  const wrap = (name, mine) => (e) => {
    call(name, e);
    if (!e.defaultPrevented) mine(e);
  };
  const area$ = cloneElement(children, {
    ref: (el) => {
      area.current = el;
      const r = own.ref;
      if (typeof r === "function") r(el);
      else if (r) r.current = el;
    },
    // No callout or magnifier on a long press (iOS) – the menu takes its place
    style: disabled ? own.style : { WebkitTouchCallout: "none", ...own.style },
    onContextMenu: wrap("onContextMenu", (e) => {
      if (Date.now() - handled.current < 600) return e.preventDefault();
      const target = e.target;
      if (disabled || editable(target)) return;
      const touch = !!press.current;
      endPress();
      if (openAt(e.clientX, e.clientY, target, false)) {
        e.preventDefault();
        if (touch) handled.current = Date.now();
      }
    }),
    onKeyDown: wrap("onKeyDown", (e) => {
      if (!isMenuKey(e) || disabled) return;
      const target = e.target;
      if (editable(target)) return;
      const r = target.getBoundingClientRect();
      const rtl = getComputedStyle(target).direction === "rtl";
      const x = rtl ? r.right - Math.min(12, r.width / 2) : r.left + Math.min(12, r.width / 2);
      if (openAt(x, r.top + Math.min(r.height, 26), target, true)) {
        e.preventDefault();
        handled.current = Date.now();
      }
    }),
    // A long press on a touch screen
    onPointerDown: wrap("onPointerDown", (e) => {
      endPress();
      if (e.pointerType !== "touch" || disabled || editable(e.target)) return;
      const target = e.target;
      const { clientX: x, clientY: y } = e;
      press.current = {
        x,
        y,
        timer: window.setTimeout(() => {
          press.current = null;
          if (openAt(x, y, target, false)) handled.current = Date.now();
        }, PRESS)
      };
    }),
    onPointerMove: wrap("onPointerMove", (e) => {
      const p = press.current;
      if (p && Math.hypot(e.clientX - p.x, e.clientY - p.y) > SLOP) endPress();
    }),
    onPointerUp: wrap("onPointerUp", endPress),
    onPointerCancel: wrap("onPointerCancel", endPress),
    // The tap that ends a long press doesn't also press what is under the finger
    onClickCapture: (e) => {
      if (Date.now() - handled.current < 600) {
        e.preventDefault();
        e.stopPropagation();
      }
      call("onClickCapture", e);
    }
  });
  const list = at ? build(at.target) : [];
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "ui-context-menu-clean", precedence: "default", children: css }),
    area$,
    at && list.length > 0 && /* @__PURE__ */ jsx(
      MenuPanel,
      {
        id: `${uid}-menu`,
        at,
        items: list,
        title,
        label: ariaLabel,
        width,
        className: menuClassName,
        onClose: close
      },
      at.n
    )
  ] });
}
function MenuPanel({
  id,
  at,
  items,
  title,
  label,
  width,
  className,
  onClose
}) {
  const panel = useRef(null);
  const close = useRef(onClose);
  close.current = onClose;
  const titleId = `${id}-title`;
  useLayoutEffect(() => {
    const el = panel.current;
    if (!el) return;
    showLayer(el);
    const rtl = getComputedStyle(at.target).direction === "rtl";
    const update = () => place(el, new DOMRect(at.x, at.y, 0, 0), "bottom", rtl ? "end" : "start", 0);
    update();
    const ro = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(update);
    ro?.observe(el);
    return () => {
      ro?.disconnect();
      hideLayer(el);
    };
  }, []);
  useEffect(() => {
    const menu = panel.current?.querySelector(":scope > .ui-ctxc__list");
    if (!menu) return;
    if (!at.keyboard) return menu.focus({ preventScroll: true });
    focusRow(itemsOf(menu)[0] ?? menu);
  }, []);
  useEffect(() => {
    const inside = (t) => t instanceof Node && !!panel.current?.contains(t);
    const down = (e) => !inside(e.target) && close.current(false);
    const scroll = (e) => {
      const t = e.target;
      if (inside(t)) return;
      if (t === document || t instanceof Node && t.contains(at.target)) close.current(false);
    };
    const away = () => close.current(false);
    document.addEventListener("pointerdown", down, true);
    window.addEventListener("scroll", scroll, true);
    window.addEventListener("resize", away);
    window.addEventListener("blur", away);
    return () => {
      document.removeEventListener("pointerdown", down, true);
      window.removeEventListener("scroll", scroll, true);
      window.removeEventListener("resize", away);
      window.removeEventListener("blur", away);
    };
  }, []);
  const stop = (e) => e.stopPropagation();
  return /* @__PURE__ */ jsxs(
    "div",
    {
      ref: panel,
      className: ["ui-ctxc", "ui-ctxc__panel", className].filter(Boolean).join(" "),
      popover: "manual",
      style: width != null ? { width, maxWidth: "calc(100vw - 16px)" } : void 0,
      onClick: stop,
      onDoubleClick: stop,
      onPointerDown: stop,
      onMouseDown: stop,
      onContextMenu: (e) => {
        e.preventDefault();
        e.stopPropagation();
      },
      children: [
        title && /* @__PURE__ */ jsx("span", { className: "ui-ctxc__title", id: titleId, children: title }),
        /* @__PURE__ */ jsx(MenuLevel, { id, items, labelledBy: title ? titleId : void 0, label: title ? void 0 : label, onPick: () => onClose(true), onClose })
      ]
    }
  );
}
function MenuLevel({ id, items, empty, labelledBy, label, onPick, onClose, onBack }) {
  const uid = useId();
  const list = useRef(null);
  const [glow, setGlow] = useState(null);
  const [sub, setSub] = useState(null);
  const timer = useRef(0);
  const pending = useRef(null);
  const typed = useRef({ text: "", at: 0 });
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const stopTimer = () => {
    window.clearTimeout(timer.current);
    pending.current = null;
  };
  const later = (fn, ms, what) => {
    window.clearTimeout(timer.current);
    pending.current = what;
    timer.current = window.setTimeout(() => {
      pending.current = null;
      fn();
    }, ms);
  };
  const rowAt = (i) => list.current?.querySelector(`:scope > [data-index="${i}"]`) ?? null;
  const openSub = (index, focus) => {
    stopTimer();
    setSub((s) => s?.index === index ? focus ? { index, focus } : s : { index, focus });
    if (focus && sub?.index === index) focusRow(itemsOf(document.getElementById(`${uid}-sub`)?.querySelector(".ui-ctxc__list") ?? null)[0]);
  };
  const back = () => {
    const at = sub?.index;
    setSub(null);
    if (at != null) focusRow(rowAt(at));
  };
  const activate = (i, keyboard) => {
    const item = items[i];
    if (!item || item.disabled) return;
    if (item.submenu) {
      if (!keyboard && sub?.index === i && !sub.focus) setSub(null);
      else openSub(i, keyboard);
      return;
    }
    item.onSelect?.();
    if (!item.keepOpen) onPick();
  };
  const typeahead = (key) => {
    const now = Date.now();
    typed.current.text = now - typed.current.at > 700 ? key : typed.current.text + key;
    typed.current.at = now;
    const q = typed.current.text.toLowerCase();
    const rows = itemsOf(list.current);
    const at = rows.indexOf(document.activeElement);
    const from = q.length === 1 ? at + 1 : Math.max(at, 0);
    for (let k = 0; k < rows.length; k++) {
      const row = rows[(from + k) % rows.length];
      if ((items[Number(row.dataset.index)]?.label ?? "").toLowerCase().startsWith(q)) return focusRow(row);
    }
  };
  const onKeyDown = (e) => {
    const rows = itemsOf(list.current);
    const at = rows.indexOf(document.activeElement);
    const index = at >= 0 ? Number(rows[at].dataset.index) : -1;
    const item = index >= 0 ? items[index] : void 0;
    const stop = () => {
      e.preventDefault();
      e.stopPropagation();
    };
    const go = (i) => {
      stop();
      if (sub) setSub(null);
      if (rows.length) focusRow(rows[(i + rows.length) % rows.length]);
    };
    switch (e.key) {
      case "ArrowDown":
        return go(at + 1);
      case "ArrowUp":
        return go(at < 0 ? -1 : at - 1);
      case "Home":
      case "PageUp":
        return go(0);
      case "End":
      case "PageDown":
        return go(-1);
      case "ArrowRight":
        if (item?.submenu) {
          stop();
          openSub(index, true);
        }
        return;
      case "ArrowLeft":
        if (onBack) {
          stop();
          onBack();
        }
        return;
      case "Escape":
        stop();
        return onBack ? onBack() : onClose("now");
      case "Enter":
      case " ":
        stop();
        if (e.key === " " && Date.now() - typed.current.at < 700) return typeahead(" ");
        return activate(index, true);
      case "Tab":
        return onClose("now");
      default:
        if (e.key.length === 1 && !e.metaKey && !e.ctrlKey && !e.altKey) {
          stop();
          typeahead(e.key);
        }
    }
  };
  const onFocus = (e) => {
    const row = e.target;
    if (row === list.current || row.parentElement !== list.current) return setGlow(null);
    setGlow({ top: row.offsetTop, height: row.offsetHeight, danger: row.hasAttribute("data-danger") });
  };
  const onBlur = (e) => {
    const to = e.relatedTarget;
    if (!to || to.parentElement !== list.current) setGlow(null);
  };
  const subItems = sub ? items[sub.index]?.submenu : void 0;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsxs(
      "div",
      {
        ref: list,
        id,
        className: "ui-ctxc__list",
        role: "menu",
        "aria-orientation": "vertical",
        "aria-labelledby": labelledBy,
        "aria-label": label,
        tabIndex: -1,
        onKeyDown,
        onFocus,
        onBlur,
        onPointerLeave: () => {
          stopTimer();
          if (list.current?.contains(document.activeElement) && document.activeElement !== list.current) list.current?.focus({ preventScroll: true });
        },
        children: [
          glow && /* @__PURE__ */ jsx("span", { className: "ui-ctxc__glow", "aria-hidden": "true", "data-danger": glow.danger || void 0, style: { transform: `translateY(${glow.top}px)`, height: glow.height } }),
          items.length === 0 && /* @__PURE__ */ jsx("span", { className: "ui-ctxc__empty", children: empty }),
          items.map((item, i) => {
            const choice = item.checked !== void 0 && !item.submenu;
            const role = !choice ? "menuitem" : item.type === "checkbox" ? "menuitemcheckbox" : "menuitemradio";
            const isOpen = sub?.index === i;
            return /* @__PURE__ */ jsxs(Fragment2, { children: [
              item.divider && i > 0 && /* @__PURE__ */ jsx("span", { className: "ui-ctxc__sep", role: "separator" }),
              /* @__PURE__ */ jsxs(
                "div",
                {
                  className: "ui-ctxc__item",
                  role,
                  tabIndex: -1,
                  "data-index": i,
                  "aria-checked": choice ? Boolean(item.checked) : void 0,
                  "aria-disabled": item.disabled || void 0,
                  "aria-haspopup": item.submenu ? "menu" : void 0,
                  "aria-expanded": item.submenu ? isOpen : void 0,
                  "aria-controls": item.submenu && isOpen ? `${uid}-sub-list` : void 0,
                  "data-danger": item.danger || void 0,
                  "data-rich": item.description ? "" : void 0,
                  "data-open": isOpen || void 0,
                  onPointerDown: (e) => e.preventDefault(),
                  onPointerMove: (e) => {
                    const row = e.currentTarget;
                    if (item.disabled) {
                      if (document.activeElement !== list.current) list.current?.focus({ preventScroll: true });
                      return;
                    }
                    if (document.activeElement !== row) row.focus({ preventScroll: true });
                    if (item.submenu) {
                      if (isOpen) stopTimer();
                      else if (pending.current !== i) later(() => openSub(i, false), 90, i);
                    } else if (!sub) stopTimer();
                    else if (pending.current !== -1) later(() => setSub(null), 220, -1);
                  },
                  onClick: (e) => activate(i, e.detail === 0),
                  children: [
                    (item.logo || item.icon) && /* @__PURE__ */ jsx("span", { className: "ui-ctxc__icon", "data-logo": item.logo ? "" : void 0, "aria-hidden": "true", children: item.logo ?? /* @__PURE__ */ jsx(Glyph, { icon: item.icon }) }),
                    /* @__PURE__ */ jsxs("span", { className: "ui-ctxc__label", children: [
                      /* @__PURE__ */ jsx("span", { className: "ui-ctxc__text", title: item.label, children: item.label }),
                      item.description && /* @__PURE__ */ jsx("span", { className: "ui-ctxc__desc", title: item.description, children: item.description })
                    ] }),
                    item.shortcut && /* @__PURE__ */ jsx("kbd", { className: "ui-ctxc__kbd", children: item.shortcut }),
                    item.submenu && /* @__PURE__ */ jsx("span", { className: "ui-ctxc__more", "aria-hidden": "true", children: /* @__PURE__ */ jsx(ChevronIcon, {}) }),
                    choice && /* @__PURE__ */ jsx("span", { className: "ui-ctxc__check", "aria-hidden": "true", children: item.checked && /* @__PURE__ */ jsx(CheckIcon, {}) })
                  ]
                }
              )
            ] }, `${i}-${item.label}`);
          })
        ]
      }
    ),
    sub && subItems && /* @__PURE__ */ jsx(
      SubMenu,
      {
        id: `${uid}-sub`,
        listId: `${uid}-sub-list`,
        row: () => rowAt(sub.index),
        items: subItems,
        focus: sub.focus,
        label: items[sub.index]?.label,
        onEnter: () => stopTimer(),
        onBack: back,
        onPick,
        onClose
      }
    )
  ] });
}
function SubMenu({
  id,
  listId,
  row,
  items,
  focus,
  label,
  onEnter,
  onBack,
  onPick,
  onClose
}) {
  const panel = useRef(null);
  useLayoutEffect(() => {
    const el = panel.current;
    if (!el) return;
    showLayer(el);
    const update = () => {
      const r = row()?.getBoundingClientRect();
      if (r) place(el, new DOMRect(r.left - 4, r.top - 4, r.width + 8, r.height + 8), "right", "start", 4);
    };
    update();
    window.addEventListener("resize", update);
    window.addEventListener("scroll", update, true);
    return () => {
      window.removeEventListener("resize", update);
      window.removeEventListener("scroll", update, true);
      hideLayer(el);
    };
  }, []);
  useEffect(() => {
    if (focus) focusRow(itemsOf(panel.current?.querySelector(".ui-ctxc__list") ?? null)[0]);
  }, [focus]);
  return /* @__PURE__ */ jsx("div", { ref: panel, id, className: "ui-ctxc__panel", "data-sub": "", popover: "manual", onPointerEnter: onEnter, children: /* @__PURE__ */ jsx(MenuLevel, { id: listId, items, label, onPick, onClose, onBack }) });
}
const itemsOf = (menu) => menu ? [...menu.querySelectorAll(':scope > [role^="menuitem"]:not([aria-disabled="true"])')] : [];
function focusRow(row) {
  if (!row) return;
  row.focus({ preventScroll: true });
  row.scrollIntoView?.({ block: "nearest" });
}
const refocus = (back) => window.setTimeout(() => {
  const at = document.activeElement;
  if (back?.isConnected && (!at || at === document.body)) back.focus({ preventScroll: true });
});
function showLayer(el) {
  if ("showPopover" in el && !el.matches(":popover-open")) el.showPopover();
}
function hideLayer(el) {
  if ("hidePopover" in el && el.isConnected && el.matches(":popover-open")) el.hidePopover();
}
function place(el, r, side, align, gap) {
  const pad = 8;
  const vw = document.documentElement.clientWidth || window.innerWidth;
  const vh = window.innerHeight;
  el.style.maxHeight = "";
  const w = el.offsetWidth;
  const h = el.offsetHeight;
  const room = { bottom: vh - r.bottom - gap - pad, top: r.top - gap - pad, right: vw - r.right - gap - pad, left: r.left - gap - pad };
  const flip = { top: "bottom", bottom: "top", left: "right", right: "left" };
  let s = side;
  let a = align;
  let top;
  let left;
  const vertical = s === "top" || s === "bottom";
  if (room[s] < (vertical ? h : w) && room[flip[s]] > room[s]) s = flip[s];
  if (!vertical && room[s] < w) {
    s = "bottom";
    top = r.bottom - 2;
    left = Math.min(Math.max(pad, r.left + 16), vw - pad - w);
    el.style.maxHeight = `${Math.max(120, vh - top - pad)}px`;
  } else if (s === "top" || s === "bottom") {
    const fit = Math.min(h, Math.max(120, room[s]));
    top = s === "bottom" ? r.bottom + gap : r.top - gap - fit;
    left = a === "start" ? r.left : r.right - w;
    if (a === "start" && left + w > vw - pad && r.right - w >= pad) a = "end", left = r.right - w;
    else if (a === "end" && left < pad && r.left + w <= vw - pad) a = "start", left = r.left;
    left = Math.min(Math.max(pad, left), vw - pad - w);
    if (h > fit) el.style.maxHeight = `${fit}px`;
  } else {
    left = s === "right" ? r.right + gap : r.left - gap - w;
    top = a === "start" ? r.top : r.bottom - h;
    if (top + h > vh - pad) top = Math.max(pad, vh - pad - h);
    if (top < pad) top = pad;
    if (h > vh - 2 * pad) el.style.maxHeight = `${vh - 2 * pad}px`;
  }
  el.style.top = `${Math.round(top)}px`;
  el.style.left = `${Math.round(left)}px`;
  el.dataset.side = s;
  el.dataset.align = a;
}
const isHugeIcon = (icon) => Array.isArray(icon) && icon.length > 0 && icon.every((part) => Array.isArray(part) && typeof part[0] === "string");
function Glyph({ icon }) {
  if (!isHugeIcon(icon)) return /* @__PURE__ */ jsx(Fragment, { children: icon });
  return /* @__PURE__ */ jsx("svg", { viewBox: "0 0 24 24", fill: "none", focusable: "false", children: icon.map(([tag, { key, ...attrs }], i) => createElement(tag, { ...attrs, key: String(key ?? i) })) });
}
function ChevronIcon() {
  return /* @__PURE__ */ jsx("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: /* @__PURE__ */ jsx("path", { d: "M9 6s6 4.42 6 6-6 6-6 6" }) });
}
function CheckIcon() {
  return /* @__PURE__ */ jsx("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.8", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: /* @__PURE__ */ jsx("path", { className: "ui-ctxc__tick", d: "M5 14 8.5 17.5 19 6.5", pathLength: 1 }) });
}
const css = (
  /* css */
  `
/* Colors and motion as variables \u2013 override them on .ui-ctxc (see Theming in the docs) */
.ui-ctxc {
  --ui-ctxc-surface: var(--aui-overlay, var(--aui-surface, #ffffff));
  --ui-ctxc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-ctxc-text: var(--aui-muted, rgba(0, 0, 0, 0.61));
  --ui-ctxc-icon: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-ctxc-faint: var(--aui-placeholder, rgba(0, 0, 0, 0.27));
  --ui-ctxc-line: var(--aui-border, rgba(0, 0, 0, 0.06));
  --ui-ctxc-glow: rgba(0, 0, 0, 0.035);
  --ui-ctxc-danger: var(--aui-red, #f04438);
  --ui-ctxc-danger-glow: color-mix(in srgb, var(--aui-red, #f04438) 8%, transparent);
  --ui-ctxc-shadow: var(--aui-shadow-popover, 0 0 0 0.5px var(--aui-border-strong, rgba(0, 0, 0, 0.1)), 0 12px 32px -8px rgba(0, 0, 0, 0.16));
  --ui-ctxc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-ctxc-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  --ui-ctxc-radius: calc(var(--aui-radius-lg, 10px) + 2px);
  --ui-ctxc-row-radius: calc(var(--aui-radius-sm, 5px) + 3px);
}

/* The menu: a white card in the top layer, a 0.5px edge and a soft drop */
.ui-ctxc__panel {
  position: fixed;
  inset: auto;
  z-index: 1000;
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  min-width: 168px;
  /* Fits its content up to 320px \u2013 long items shorten with \u2026 (full text on hover) instead of stretching it; the width prop lifts the cap */
  max-width: min(320px, calc(100vw - 16px));
  max-height: calc(100vh - 16px);
  margin: 0;
  padding: 4px;
  border: 0;
  border-radius: var(--ui-ctxc-radius);
  background: var(--ui-ctxc-surface);
  box-shadow: var(--ui-ctxc-shadow);
  color: var(--ui-ctxc-ink);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  font-weight: 400;
  text-align: start;
  overflow: visible;
  -webkit-font-smoothing: antialiased;
  transform-origin: top left;
  animation: ui-ctxc-in 220ms var(--ui-ctxc-ease) both;
}
.ui-ctxc__panel::backdrop { display: none; }
.ui-ctxc__panel[data-align="end"] { transform-origin: top right; }
.ui-ctxc__panel[data-side="top"] { transform-origin: bottom left; animation-name: ui-ctxc-in-up; }
.ui-ctxc__panel[data-side="top"][data-align="end"] { transform-origin: bottom right; }
.ui-ctxc__panel[data-side="right"] { transform-origin: top left; animation-name: ui-ctxc-in-side; animation-duration: 160ms; }
.ui-ctxc__panel[data-side="left"] { transform-origin: top right; animation-name: ui-ctxc-in-side; animation-duration: 160ms; }

.ui-ctxc__title { display: block; flex: none; padding: 6px 10px 4px; font-size: 12px; line-height: 16px; font-weight: 500; color: var(--ui-ctxc-faint); }

/* The rows; a long menu scrolls inside the card */
.ui-ctxc__list {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  align-content: start;
  gap: 1px;
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
  scrollbar-width: thin;
}
.ui-ctxc__list:focus { outline: none; }

/* One soft highlight that glides between the rows */
.ui-ctxc__glow {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  border-radius: var(--ui-ctxc-row-radius);
  background: var(--ui-ctxc-glow);
  pointer-events: none;
  transition: transform 180ms var(--ui-ctxc-ease), height 180ms var(--ui-ctxc-ease), background-color 120ms ease;
}
.ui-ctxc__glow[data-danger] { background: var(--ui-ctxc-danger-glow); }

.ui-ctxc__item {
  position: relative;
  display: flex;
  align-items: center;
  gap: 9px;
  box-sizing: border-box;
  min-width: 0;
  min-height: 32px;
  padding: 0 10px;
  border-radius: var(--ui-ctxc-row-radius);
  color: var(--ui-ctxc-text);
  white-space: nowrap;
  cursor: pointer;
  user-select: none;
  -webkit-tap-highlight-color: transparent;
  transition: color 120ms ease;
}
.ui-ctxc__item[data-rich] { min-height: 44px; padding: 6px 10px; }
.ui-ctxc__item:focus { outline: none; color: var(--ui-ctxc-ink); }
.ui-ctxc__item:focus-visible { outline: 2px solid var(--ui-ctxc-focus); outline-offset: -2px; }
/* The item whose submenu is open keeps a highlight while the focus is in the submenu */
.ui-ctxc__item[data-open] { color: var(--ui-ctxc-ink); }
.ui-ctxc__item[data-open]:not(:focus) { background: var(--ui-ctxc-glow); }
.ui-ctxc__item[aria-checked="true"] { color: var(--ui-ctxc-ink); font-weight: 500; }
.ui-ctxc__item[data-danger], .ui-ctxc__item[data-danger]:focus { color: var(--ui-ctxc-danger); }
.ui-ctxc__item[aria-disabled="true"] { color: var(--ui-ctxc-faint); cursor: default; }

.ui-ctxc__icon { display: grid; flex: none; place-items: center; width: 16px; height: 16px; color: var(--ui-ctxc-icon); transition: color 120ms ease; }
.ui-ctxc__icon > svg { display: block; width: 15px; height: 15px; }
.ui-ctxc__icon[data-logo] > svg, .ui-ctxc__icon[data-logo] > img { width: 14px; height: 14px; }
.ui-ctxc__item:focus .ui-ctxc__icon:not([data-logo]), .ui-ctxc__item[data-open] .ui-ctxc__icon:not([data-logo]) { color: var(--ui-ctxc-ink); }
.ui-ctxc__item[data-danger] .ui-ctxc__icon { color: var(--ui-ctxc-danger); }
.ui-ctxc__item[aria-disabled="true"] .ui-ctxc__icon { opacity: 0.5; color: var(--ui-ctxc-icon); }

/* Long names stay on one line \u2013 the full name on hover */
.ui-ctxc__label { display: grid; flex: 1; gap: 1px; min-width: 0; }
.ui-ctxc__text, .ui-ctxc__desc { overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
.ui-ctxc__desc { font-size: 12px; line-height: 16px; font-weight: 400; color: var(--ui-ctxc-faint); }

.ui-ctxc__kbd { flex: none; padding-left: 16px; font: inherit; font-size: 12px; font-weight: 400; letter-spacing: 0.04em; color: var(--ui-ctxc-faint); }
.ui-ctxc__more, .ui-ctxc__check { display: grid; flex: none; place-items: center; width: 14px; height: 14px; }
.ui-ctxc__more { color: var(--ui-ctxc-faint); }
.ui-ctxc__check { color: var(--ui-ctxc-ink); }
.ui-ctxc__more > svg, .ui-ctxc__check > svg { display: block; width: 14px; height: 14px; }
.ui-ctxc__tick { stroke-dasharray: 1; animation: ui-ctxc-draw 280ms 40ms var(--ui-ctxc-ease) both; }

.ui-ctxc__sep { display: block; height: 1px; margin: 4px 6px; background: var(--ui-ctxc-line); }
.ui-ctxc__empty { display: block; padding: 6px 8px; color: var(--ui-ctxc-faint); }

@keyframes ui-ctxc-in { from { opacity: 0; transform: scale(0.96) translateY(-4px); } }
@keyframes ui-ctxc-in-up { from { opacity: 0; transform: scale(0.96) translateY(4px); } }
@keyframes ui-ctxc-in-side { from { opacity: 0; transform: scale(0.98); } }
@keyframes ui-ctxc-draw { from { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; } }

/* Touch screens: rows a finger can hit */
@media (pointer: coarse) {
  .ui-ctxc__item { min-height: 40px; }
  .ui-ctxc__item[data-rich] { min-height: 48px; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-ctxc__panel, .ui-ctxc__tick { animation-duration: 1ms; }
  .ui-ctxc__glow, .ui-ctxc__item, .ui-ctxc__icon { transition-duration: 1ms; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-ctxc {
  --ui-ctxc-surface: var(--aui-overlay, var(--aui-surface, #1b1b1e));
  --ui-ctxc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-ctxc-text: var(--aui-muted, rgba(255, 255, 255, 0.62));
  --ui-ctxc-icon: var(--aui-muted, rgba(255, 255, 255, 0.45));
  --ui-ctxc-faint: var(--aui-placeholder, rgba(255, 255, 255, 0.28));
  --ui-ctxc-line: var(--aui-border, rgba(255, 255, 255, 0.08));
  --ui-ctxc-glow: rgba(255, 255, 255, 0.06);
  --ui-ctxc-danger: var(--aui-red, #ff6b5f);
  --ui-ctxc-danger-glow: color-mix(in srgb, var(--aui-red, #ff6b5f) 14%, transparent);
  --ui-ctxc-shadow: var(--aui-shadow-popover, 0 0 0 0.5px var(--aui-border-strong, rgba(255, 255, 255, 0.14)), 0 12px 32px -8px rgba(0, 0, 0, 0.6));
  --ui-ctxc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
  color-scheme: dark;
}
`
);
export {
  ContextMenu
};
