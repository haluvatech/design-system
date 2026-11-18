"use client";
import { jsx, jsxs } from "react/jsx-runtime";
import {
  createContext,
  useCallback,
  useContext,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState
} from "react";
const Ctx = createContext(null);
const EPS = 0.01;
const PANEL = "data-rszc-panel";
function ResizablePanelGroup({ direction = "horizontal", onLayout, keyboardStep = 5, className, style, children, ref, ...rest }) {
  const el = useRef(null);
  const configs = useRef(/* @__PURE__ */ new Map()).current;
  const [sizes, setSizes] = useState({});
  const sizesRef = useRef(sizes);
  sizesRef.current = sizes;
  const [panes, setPanes] = useState(0);
  const layout = useRef(onLayout);
  layout.current = onLayout;
  const snap = useRef(0);
  const order = useCallback(() => el.current ? [...el.current.children].filter((c) => c.hasAttribute(PANEL)).map((c) => c.getAttribute(PANEL)) : [], []);
  useLayoutEffect(() => {
    const ids = order();
    const cur = sizesRef.current;
    if (!ids.length) return;
    for (const id of [...configs.keys()]) if (!ids.includes(id)) configs.delete(id);
    const known = ids.filter((id) => cur[id] != null || configs.get(id)?.initial != null);
    const given = known.reduce((s, id) => s + (cur[id] ?? configs.get(id).initial), 0);
    const share = ids.length > known.length ? Math.max(0, 100 - given) / (ids.length - known.length) : 0;
    let next = ids.map((id) => cur[id] ?? configs.get(id)?.initial ?? share);
    const total = next.reduce((a, b) => a + b, 0) || 1;
    next = next.map((s) => s * 100 / total);
    const same = ids.length === Object.keys(cur).length && ids.every((id, i) => Math.abs((cur[id] ?? -1) - next[i]) < EPS);
    if (!same) setSizes(Object.fromEntries(ids.map((id, i) => [id, next[i]])));
  }, [panes, order, configs]);
  const register = useCallback(() => {
    setPanes((n) => n + 1);
    return () => setPanes((n) => n + 1);
  }, []);
  const group = useMemo(
    () => ({
      direction,
      sizes,
      configs,
      step: keyboardStep,
      register,
      read: () => order().map((id) => sizesRef.current[id] ?? 0),
      dragging: (on) => el.current?.toggleAttribute("data-resizing", on),
      resize: (handle, change, animate) => {
        const ids = order();
        const before = prevPanel(handle);
        const at = before ? ids.indexOf(before) : -1;
        if (at < 0 || at >= ids.length - 1) return;
        const cur = ids.map((id) => sizesRef.current[id] ?? 0);
        const next = change(cur, ids.map((id) => configs.get(id) ?? { min: 0, max: 100, collapsible: false, collapsed: 0 }), at);
        if (!next || next.every((s, i) => Math.abs(s - cur[i]) < EPS)) return;
        const g = el.current;
        if (g && animate) {
          g.setAttribute("data-snap", "");
          window.clearTimeout(snap.current);
          snap.current = window.setTimeout(() => g.removeAttribute("data-snap"), 240);
        }
        const out = Object.fromEntries(ids.map((id, i) => [id, next[i]]));
        sizesRef.current = out;
        setSizes(out);
        layout.current?.(next.map((s) => Math.round(s * 100) / 100));
      }
    }),
    [direction, sizes, configs, keyboardStep, register, order]
  );
  const setRef = useCallback(
    (node) => {
      el.current = node;
      assign(ref, node);
    },
    [ref]
  );
  return /* @__PURE__ */ jsxs(Ctx.Provider, { value: group, children: [
    /* @__PURE__ */ jsx("style", { href: "ui-resizable-clean", precedence: "default", children: css }),
    /* @__PURE__ */ jsx("div", { ref: setRef, className: ["ui-rszc", className].filter(Boolean).join(" "), "data-direction": direction, style, ...rest, children })
  ] });
}
function ResizablePanel({ defaultSize, minSize = 0, maxSize = 100, collapsible = false, collapsedSize = 0, id, className, style, children, ...rest }) {
  const group = useContext(Ctx);
  const auto = useId();
  const key = id ?? auto;
  const min = clamp(minSize, 0, 100);
  group?.configs.set(key, { min, max: clamp(maxSize, min, 100), collapsible, collapsed: clamp(collapsedSize, 0, min), initial: defaultSize });
  useLayoutEffect(() => {
    if (!group) return;
    return group.register();
  }, [key]);
  const size = group?.sizes[key] ?? defaultSize;
  const cfg = group?.configs.get(key);
  const folded = !!cfg?.collapsible && size != null && size <= cfg.collapsed + EPS;
  const hidden = folded && size <= EPS;
  return /* @__PURE__ */ jsx(
    "div",
    {
      id: key,
      className: ["ui-rszc__panel", className].filter(Boolean).join(" "),
      ...{ [PANEL]: key },
      "data-collapsed": folded ? "" : void 0,
      inert: hidden || void 0,
      style: { flex: `${size ?? 1} 1 0px`, ...style },
      ...rest,
      children
    }
  );
}
function ResizableHandle({ withHandle = false, className, "aria-label": ariaLabel, ...rest }) {
  const group = useContext(Ctx);
  const self = useRef(null);
  const start = useRef(null);
  const restore = useRef({});
  const [near, setNear] = useState({});
  const [active, setActive] = useState(false);
  const horizontal = (group?.direction ?? "horizontal") === "horizontal";
  useLayoutEffect(() => {
    const el = self.current;
    if (!el) return;
    const before = prevPanel(el) ?? void 0;
    const after = nextPanel(el) ?? void 0;
    if (before !== near.before || after !== near.after) setNear({ before, after });
  });
  if (!group) return null;
  const cfg = near.before ? group.configs.get(near.before) : void 0;
  const now = near.before ? group.sizes[near.before] : void 0;
  const rtl = () => horizontal && !!self.current && getComputedStyle(self.current).direction === "rtl";
  const down = (e) => {
    const el = self.current;
    const g = el?.parentElement;
    if (e.button !== 0 || !el || !g) return;
    e.preventDefault();
    el.focus({ preventScroll: true });
    const rect = g.getBoundingClientRect();
    const scale = horizontal ? rect.width / (g.offsetWidth || 1) : rect.height / (g.offsetHeight || 1);
    const px = [...g.children].filter((c) => c.hasAttribute(PANEL)).reduce((s, c) => s + (horizontal ? c.offsetWidth : c.offsetHeight), 0) * (scale || 1);
    start.current = { pos: horizontal ? e.clientX : e.clientY, px: Math.max(1, px), sizes: group.read(), sign: rtl() ? -1 : 1 };
    el.setPointerCapture(e.pointerId);
    setActive(true);
    group.dragging(true);
  };
  const move = (e) => {
    const s = start.current;
    if (!s || !self.current || !s.sizes.length) return;
    const delta = ((horizontal ? e.clientX : e.clientY) - s.pos) / s.px * 100 * s.sign;
    group.resize(self.current, (_, cfg2, at) => shift(s.sizes, cfg2, at, delta));
  };
  const up = () => {
    if (!start.current) return;
    start.current = null;
    setActive(false);
    group.dragging(false);
  };
  const toggle = () => {
    const el = self.current;
    if (!el) return;
    group.resize(
      el,
      (sizes, cfg2, at) => {
        const side = cfg2[at].collapsible ? at : cfg2[at + 1].collapsible ? at + 1 : -1;
        if (side < 0) return null;
        const c = cfg2[side];
        const id = side === at ? near.before : near.after;
        const sign = side === at ? 1 : -1;
        if (sizes[side] <= c.collapsed + EPS) {
          const back = clamp(restore.current[id ?? ""] ?? c.initial ?? c.min, c.min, c.max);
          return shift(sizes, cfg2, at, (back - sizes[side]) * sign, true);
        }
        if (id) restore.current[id] = sizes[side];
        return shift(sizes, cfg2, at, (c.collapsed - sizes[side]) * sign);
      },
      true
    );
  };
  const key = (e) => {
    const el = self.current;
    if (!el) return;
    const step = group.step * (e.shiftKey ? 2 : 1);
    const back = horizontal ? rtl() ? "ArrowRight" : "ArrowLeft" : "ArrowUp";
    const fwd = horizontal ? rtl() ? "ArrowLeft" : "ArrowRight" : "ArrowDown";
    if (e.key === back || e.key === fwd) {
      e.preventDefault();
      group.resize(el, (sizes, cfg2, at) => shift(sizes, cfg2, at, e.key === fwd ? step : -step, true), true);
    } else if (e.key === "Home" || e.key === "End") {
      e.preventDefault();
      group.resize(el, (sizes, cfg2, at) => shift(sizes, cfg2, at, (e.key === "Home" ? cfg2[at].min : cfg2[at].max) - sizes[at], true), true);
    } else if (e.key === "Enter") {
      e.preventDefault();
      toggle();
    }
  };
  const reset = () => {
    const el = self.current;
    if (!el) return;
    group.resize(el, (sizes, cfg2, at) => cfg2[at].initial == null ? null : shift(sizes, cfg2, at, cfg2[at].initial - sizes[at], true), true);
  };
  return /* @__PURE__ */ jsx(
    "div",
    {
      ref: self,
      className: ["ui-rszc__handle", className].filter(Boolean).join(" "),
      role: "separator",
      tabIndex: 0,
      "aria-orientation": horizontal ? "vertical" : "horizontal",
      "aria-label": ariaLabel ?? "Resize",
      "aria-controls": near.before,
      "aria-valuenow": now != null ? Math.round(now) : void 0,
      "aria-valuemin": cfg ? Math.round(cfg.collapsible ? cfg.collapsed : cfg.min) : 0,
      "aria-valuemax": cfg ? Math.round(cfg.max) : 100,
      "data-dragging": active || void 0,
      onPointerDown: down,
      onPointerMove: move,
      onPointerUp: up,
      onPointerCancel: up,
      onLostPointerCapture: up,
      onDoubleClick: reset,
      onKeyDown: key,
      ...rest,
      children: withHandle && /* @__PURE__ */ jsx("span", { className: "ui-rszc__grip", "aria-hidden": "true" })
    }
  );
}
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
function prevPanel(el) {
  let n = el.previousElementSibling;
  while (n && !n.hasAttribute(PANEL)) n = n.previousElementSibling;
  return n?.getAttribute(PANEL) ?? null;
}
function nextPanel(el) {
  let n = el.nextElementSibling;
  while (n && !n.hasAttribute(PANEL)) n = n.nextElementSibling;
  return n?.getAttribute(PANEL) ?? null;
}
function shift(start, cfg, at, delta, keyboard = false) {
  const next = start.slice();
  if (Math.abs(delta) < EPS) return next;
  const grow = delta > 0 ? at : at + 1;
  const order = [];
  if (delta > 0) for (let i = at + 1; i < start.length; i++) order.push(i);
  else for (let i = at; i >= 0; i--) order.push(i);
  const g = cfg[grow];
  let want = Math.abs(delta);
  const opening = g.collapsible && start[grow] <= g.collapsed + EPS && g.min > g.collapsed;
  if (opening) {
    if (!keyboard && want < (g.min - g.collapsed) / 2) return next;
    want = Math.max(want, g.min - g.collapsed);
  }
  want = Math.min(want, g.max - start[grow]);
  if (want <= EPS) return next;
  let taken = 0;
  for (const i of order) {
    const c = cfg[i];
    const need = want - taken;
    if (need <= EPS) break;
    const room = Math.max(0, start[i] - c.min);
    const open = !(c.collapsible && start[i] <= c.collapsed + EPS);
    if (i === order[0] && c.collapsible && open && need > room + (c.min - c.collapsed) / 2 && start[grow] + (start[i] - c.collapsed) <= g.max + EPS) {
      taken += start[i] - c.collapsed;
      next[i] = c.collapsed;
      break;
    }
    if (!open) continue;
    const take = Math.min(room, need);
    next[i] = start[i] - take;
    taken += take;
  }
  if (opening && taken < g.min - g.collapsed - EPS) return start.slice();
  next[grow] = start[grow] + taken;
  return next;
}
function assign(ref, el) {
  if (typeof ref === "function") ref(el);
  else if (ref) ref.current = el;
}
const css = (
  /* css */
  `
/* Colors as variables \u2013 override them on .ui-rszc (see Theming in the docs) */
.ui-rszc {
  --ui-rszc-line: var(--aui-border, rgba(0, 0, 0, 0.06));
  --ui-rszc-line-active: rgba(0, 0, 0, 0.22);
  --ui-rszc-grip: var(--aui-surface, #ffffff);
  --ui-rszc-grip-edge: rgba(0, 0, 0, 0.1);
  --ui-rszc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-rszc-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));

  /* Fills what it is put in; the panes share it by their sizes */
  display: flex;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  min-width: 0;
  min-height: 0;
  overflow: hidden;
}
.ui-rszc[data-direction="vertical"] { flex-direction: column; }
.ui-rszc *, .ui-rszc *::before, .ui-rszc *::after { box-sizing: border-box; }
.ui-rszc[data-resizing] { user-select: none; -webkit-user-select: none; }
.ui-rszc[data-direction="horizontal"][data-resizing] { cursor: col-resize; }
.ui-rszc[data-direction="vertical"][data-resizing] { cursor: row-resize; }
/* While dragging, iframes and text under the pointer don't catch it */
.ui-rszc[data-resizing] > .ui-rszc__panel { pointer-events: none; }

/* A pane: its share of the room, never pushed wider by its content; it scrolls when the content doesn't fit */
.ui-rszc__panel { position: relative; min-width: 0; min-height: 0; overflow: auto; }
.ui-rszc[data-snap] > .ui-rszc__panel { transition: flex-grow 220ms var(--ui-rszc-ease); }

/* The handle: a 0.5px hairline in the layout, a 12px grab strip over it */
.ui-rszc__handle {
  position: relative;
  z-index: 1;
  flex: none;
  outline: none;
  touch-action: none;
  user-select: none;
  border: 0 solid var(--ui-rszc-line);
  transition: border-color 150ms ease;
}
/* A border, so it stays one crisp device pixel on any screen */
.ui-rszc[data-direction="horizontal"] > .ui-rszc__handle { width: 0; border-inline-start-width: 0.5px; cursor: col-resize; }
.ui-rszc[data-direction="vertical"] > .ui-rszc__handle { height: 0; border-top-width: 0.5px; cursor: row-resize; }
.ui-rszc__handle::after { content: ""; position: absolute; border-radius: 4px; }
.ui-rszc[data-direction="horizontal"] > .ui-rszc__handle::after { top: 0; bottom: 0; left: -6px; right: -6px; }
.ui-rszc[data-direction="vertical"] > .ui-rszc__handle::after { left: 0; right: 0; top: -6px; bottom: -6px; }
/* The line firms up under the pointer (after a short rest, so passing over it stays calm) and while dragging */
.ui-rszc__handle:hover { border-color: var(--ui-rszc-line-active); transition-delay: 120ms; }
.ui-rszc__handle[data-dragging], .ui-rszc__handle:focus-visible { border-color: var(--ui-rszc-line-active); transition-delay: 0ms; }
/* Keyboard focus: the ring around the grab strip, inside it, so the panes' edges never cut it */
.ui-rszc__handle:focus-visible::after { outline: 2px solid var(--ui-rszc-focus); outline-offset: -2px; }

/* The grip: a small white pill on the line */
.ui-rszc__grip {
  position: absolute;
  z-index: 1;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  border-radius: 999px;
  background: var(--ui-rszc-grip);
  box-shadow: 0 0 0 0.5px var(--ui-rszc-grip-edge), 0 1px 2px rgba(0, 0, 0, 0.06);
  pointer-events: none;
}
.ui-rszc[data-direction="horizontal"] .ui-rszc__grip { width: 6px; height: 24px; }
.ui-rszc[data-direction="vertical"] .ui-rszc__grip { width: 24px; height: 6px; }

/* Touch screens: a wider strip for the finger and a bigger grip */
@media (pointer: coarse) {
  .ui-rszc[data-direction="horizontal"] > .ui-rszc__handle::after { left: -12px; right: -12px; }
  .ui-rszc[data-direction="vertical"] > .ui-rszc__handle::after { top: -12px; bottom: -12px; }
  .ui-rszc[data-direction="horizontal"] .ui-rszc__grip { width: 8px; height: 32px; }
  .ui-rszc[data-direction="vertical"] .ui-rszc__grip { width: 32px; height: 8px; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-rszc[data-snap] > .ui-rszc__panel { transition: none; }
  .ui-rszc__handle { transition: none; }
}

/* Windows high contrast: the line keeps a system color */
@media (forced-colors: active) {
  .ui-rszc__handle { border-color: CanvasText; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-rszc {
  --ui-rszc-line: var(--aui-border, rgba(255, 255, 255, 0.08));
  --ui-rszc-line-active: rgba(255, 255, 255, 0.3);
  --ui-rszc-grip: var(--aui-surface, #1f1f22);
  --ui-rszc-grip-edge: rgba(255, 255, 255, 0.16);
  --ui-rszc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
`
);
export {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup
};
