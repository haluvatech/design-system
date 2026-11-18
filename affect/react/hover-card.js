"use client";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import {
  cloneElement,
  isValidElement,
  useEffect,
  useLayoutEffect,
  useRef,
  useState
} from "react";
const group = { current: null };
function HoverCard({
  content,
  children,
  side = "bottom",
  align = "start",
  offset = 8,
  openDelay = 600,
  closeDelay = 300,
  width,
  disabled,
  open: openProp,
  onOpenChange,
  className
}) {
  const trigger = useRef(null);
  const card = useRef(null);
  const timer = useRef(0);
  const corridor = useRef(null);
  const blocked = useRef(false);
  const [shown, setShown] = useState(false);
  const empty = content == null || typeof content === "boolean" || content === "";
  const open = !disabled && !empty && (openProp ?? shown);
  const isOpen = useRef(open);
  isOpen.current = open;
  const change = useRef(() => {
  });
  change.current = (v) => {
    window.clearTimeout(timer.current);
    corridor.current = null;
    if (openProp === void 0) setShown(v);
    if (v !== isOpen.current) onOpenChange?.(v);
  };
  const me = useRef({ close: () => change.current(false) });
  const show = () => {
    window.clearTimeout(timer.current);
    if (disabled || empty || blocked.current || isOpen.current) return;
    timer.current = window.setTimeout(() => change.current(true), Math.max(0, openDelay));
  };
  const hide = () => {
    window.clearTimeout(timer.current);
    if (!isOpen.current) return;
    timer.current = window.setTimeout(() => change.current(false), Math.max(0, closeDelay));
  };
  const stay = () => {
    window.clearTimeout(timer.current);
    corridor.current = null;
  };
  useEffect(() => {
    if (!open) return;
    const self = me.current;
    if (group.current && group.current !== self) group.current.close();
    group.current = self;
    return () => {
      if (group.current === self) group.current = null;
    };
  }, [open]);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  useLayoutEffect(() => {
    const el = card.current;
    if (!open || !el) return;
    showLayer(el);
    const update = () => trigger.current && place(el, trigger.current, side, align, offset);
    update();
    window.addEventListener("resize", update);
    window.addEventListener("scroll", update, true);
    const ro = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(update);
    ro?.observe(el);
    return () => {
      window.removeEventListener("resize", update);
      window.removeEventListener("scroll", update, true);
      ro?.disconnect();
      hideLayer(el);
    };
  }, [open, side, align, offset]);
  useEffect(() => {
    if (!open) return;
    const key = (e) => {
      if (e.key !== "Escape" || e.defaultPrevented) return;
      e.preventDefault();
      e.stopPropagation();
      blocked.current = true;
      const back = card.current?.contains(document.activeElement);
      change.current(false);
      if (back) trigger.current?.focus({ preventScroll: true });
    };
    const move = (e) => {
      const c = corridor.current;
      if (!c || e.pointerType === "touch") return;
      if (!inHull(c, e.clientX, e.clientY)) {
        corridor.current = null;
        hide();
      }
    };
    const down = (e) => {
      const t = e.target;
      if (!card.current?.contains(t) && !trigger.current?.contains(t)) change.current(false);
    };
    window.addEventListener("keydown", key, true);
    document.addEventListener("pointermove", move);
    document.addEventListener("pointerdown", down, true);
    return () => {
      window.removeEventListener("keydown", key, true);
      document.removeEventListener("pointermove", move);
      document.removeEventListener("pointerdown", down, true);
    };
  }, [open]);
  if (!isValidElement(children)) return /* @__PURE__ */ jsx(Fragment, { children });
  const own = children.props;
  const call = (name, e) => own[name]?.(e);
  const wrap = (name, mine) => (e) => {
    call(name, e);
    if (!e.defaultPrevented) mine(e);
  };
  const leave = (e, fromTrigger) => {
    blocked.current = false;
    if (e.pointerType === "touch") return;
    const r = card.current?.getBoundingClientRect();
    const to = e.relatedTarget;
    if (to instanceof Node && (card.current?.contains(to) || trigger.current?.contains(to))) return stay();
    if (fromTrigger && isOpen.current && r) {
      corridor.current = hull([{ x: e.clientX, y: e.clientY }, { x: r.left, y: r.top }, { x: r.right, y: r.top }, { x: r.right, y: r.bottom }, { x: r.left, y: r.bottom }]);
      if (inHull(corridor.current, e.clientX, e.clientY)) return window.clearTimeout(timer.current);
    }
    corridor.current = null;
    if (isOpen.current) hide();
    else window.clearTimeout(timer.current);
  };
  const trig = cloneElement(children, {
    ref: (el) => {
      trigger.current = el;
      const r = own.ref;
      if (typeof r === "function") r(el);
      else if (r) r.current = el;
    },
    // Touch has no hover: a tap follows the link and never opens it
    onPointerEnter: wrap("onPointerEnter", (e) => {
      if (e.pointerType === "touch") return;
      if (isOpen.current) stay();
      else show();
    }),
    onPointerLeave: wrap("onPointerLeave", (e) => leave(e, true)),
    // A press means the link is followed or the button acts – the card gets out of the way
    onPointerDown: wrap("onPointerDown", () => {
      blocked.current = true;
      change.current(false);
    }),
    // Keyboard focus opens it after the same wait; a click's focus does not
    onFocus: wrap("onFocus", (e) => {
      let visible = true;
      try {
        visible = e.currentTarget.matches(":focus-visible");
      } catch {
      }
      if (visible) show();
    }),
    onBlur: wrap("onBlur", (e) => {
      blocked.current = false;
      if (e.relatedTarget instanceof Node && card.current?.contains(e.relatedTarget)) return;
      if (isOpen.current) change.current(false);
      else window.clearTimeout(timer.current);
    })
  });
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "ui-hover-card-clean", precedence: "default", children: css }),
    trig,
    open && /* @__PURE__ */ jsx(
      "div",
      {
        ref: card,
        className: ["ui-hvcc", className].filter(Boolean).join(" "),
        popover: "manual",
        "data-side": side,
        "data-align": align,
        style: width != null ? { width, maxWidth: "calc(100vw - 16px)" } : void 0,
        onPointerEnter: (e) => e.pointerType !== "touch" && stay(),
        onPointerLeave: (e) => leave(e, false),
        onBlur: (e) => {
          const to = e.relatedTarget;
          if (to instanceof Node && (card.current?.contains(to) || trigger.current?.contains(to))) return;
          change.current(false);
        },
        children: content
      }
    )
  ] });
}
function hull(points) {
  const p = [...points].sort((a, b) => a.x - b.x || a.y - b.y);
  const cross = (o, a, b) => (a.x - o.x) * (b.y - o.y) - (a.y - o.y) * (b.x - o.x);
  const lower = [];
  for (const q of p) {
    while (lower.length >= 2 && cross(lower[lower.length - 2], lower[lower.length - 1], q) <= 0) lower.pop();
    lower.push(q);
  }
  const upper = [];
  for (const q of [...p].reverse()) {
    while (upper.length >= 2 && cross(upper[upper.length - 2], upper[upper.length - 1], q) <= 0) upper.pop();
    upper.push(q);
  }
  return lower.slice(0, -1).concat(upper.slice(0, -1));
}
function inHull(poly, x, y) {
  if (poly.length < 3) return false;
  for (let i = 0; i < poly.length; i++) {
    const a = poly[i];
    const b = poly[(i + 1) % poly.length];
    const len = Math.hypot(b.x - a.x, b.y - a.y) || 1;
    if (((b.x - a.x) * (y - a.y) - (b.y - a.y) * (x - a.x)) / len < -4) return false;
  }
  return true;
}
function showLayer(el) {
  if ("showPopover" in el && !el.matches(":popover-open")) el.showPopover();
}
function hideLayer(el) {
  if ("hidePopover" in el && el.isConnected && el.matches(":popover-open")) el.hidePopover();
}
function place(el, trigger, side, align, gap) {
  const pad = 8;
  const r = trigger.getBoundingClientRect();
  const vw = document.documentElement.clientWidth || window.innerWidth;
  const vh = window.innerHeight;
  el.style.maxHeight = "";
  const w = el.offsetWidth;
  const h = el.offsetHeight;
  const room = { bottom: vh - r.bottom - gap - pad, top: r.top - gap - pad, right: vw - r.right - gap - pad, left: r.left - gap - pad };
  const flip = { top: "bottom", bottom: "top", left: "right", right: "left" };
  let s = side;
  if (room[s] < (s === "top" || s === "bottom" ? h : w) && room[flip[s]] > room[s]) s = flip[s];
  if ((s === "left" || s === "right") && room[s] < w) s = room.bottom >= room.top ? "bottom" : "top";
  const rtl = getComputedStyle(trigger).direction === "rtl";
  let a = (s === "top" || s === "bottom") && rtl && align !== "center" ? align === "start" ? "end" : "start" : align;
  let top;
  let left;
  if (s === "top" || s === "bottom") {
    const fit = Math.min(h, Math.max(120, room[s]));
    top = s === "bottom" ? r.bottom + gap : r.top - gap - fit;
    left = a === "start" ? r.left : a === "end" ? r.right - w : r.left + r.width / 2 - w / 2;
    if (a === "start" && left + w > vw - pad && r.right - w >= pad) a = "end", left = r.right - w;
    else if (a === "end" && left < pad && r.left + w <= vw - pad) a = "start", left = r.left;
    left = Math.min(Math.max(pad, left), vw - pad - w);
    if (h > fit) el.style.maxHeight = `${fit}px`;
  } else {
    left = s === "right" ? r.right + gap : r.left - gap - w;
    top = a === "start" ? r.top : a === "end" ? r.bottom - h : r.top + r.height / 2 - h / 2;
    top = Math.min(Math.max(pad, top), Math.max(pad, vh - pad - h));
    if (h > vh - 2 * pad) el.style.maxHeight = `${vh - 2 * pad}px`;
  }
  el.style.top = `${Math.round(top)}px`;
  el.style.left = `${Math.round(left)}px`;
  el.dataset.side = s;
  el.dataset.align = a;
}
const css = (
  /* css */
  `
/* Colors and motion as variables \u2013 override them on .ui-hvcc (see Theming in the docs) */
.ui-hvcc {
  --ui-hvcc-surface: var(--aui-overlay, var(--aui-surface, #ffffff));
  --ui-hvcc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-hvcc-shadow: var(--aui-shadow-popover, 0 0 0 0.5px var(--aui-border-strong, rgba(0, 0, 0, 0.1)), 0 12px 32px -8px rgba(0, 0, 0, 0.16));
  --ui-hvcc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-hvcc-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));

  /* A white card in the top layer: a 0.5px edge and a soft drop. It fits its content up to 320px; width lifts the cap */
  position: fixed;
  inset: auto;
  z-index: 1000;
  display: block;
  box-sizing: border-box;
  width: max-content;
  max-width: min(320px, calc(100vw - 16px));
  max-height: calc(100vh - 16px);
  margin: 0;
  padding: 14px;
  border: 0;
  border-radius: calc(var(--aui-radius-lg, 10px) + 2px);
  background: var(--ui-hvcc-surface);
  box-shadow: var(--ui-hvcc-shadow);
  color: var(--ui-hvcc-ink);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  font-weight: 400;
  text-align: start;
  overflow: auto;
  overflow-wrap: anywhere;
  overscroll-behavior: contain;
  -webkit-font-smoothing: antialiased;
  transform-origin: top left;
  animation: ui-hvcc-in 200ms var(--ui-hvcc-ease) both;
}
.ui-hvcc::backdrop { display: none; }
.ui-hvcc *, .ui-hvcc *::before, .ui-hvcc *::after { box-sizing: border-box; }
/* Links and buttons you put inside get the library's ring */
.ui-hvcc :is(a, button, [tabindex]):focus-visible { outline: 2px solid var(--ui-hvcc-focus); outline-offset: 2px; }

/* It grows out of the side and edge it is attached to */
.ui-hvcc[data-align="end"] { transform-origin: top right; }
.ui-hvcc[data-align="center"] { transform-origin: top center; }
.ui-hvcc[data-side="top"] { transform-origin: bottom left; animation-name: ui-hvcc-in-up; }
.ui-hvcc[data-side="top"][data-align="end"] { transform-origin: bottom right; }
.ui-hvcc[data-side="top"][data-align="center"] { transform-origin: bottom center; }
.ui-hvcc[data-side="right"] { transform-origin: top left; animation-name: ui-hvcc-in-right; }
.ui-hvcc[data-side="right"][data-align="end"] { transform-origin: bottom left; }
.ui-hvcc[data-side="right"][data-align="center"] { transform-origin: center left; }
.ui-hvcc[data-side="left"] { transform-origin: top right; animation-name: ui-hvcc-in-left; }
.ui-hvcc[data-side="left"][data-align="end"] { transform-origin: bottom right; }
.ui-hvcc[data-side="left"][data-align="center"] { transform-origin: center right; }

@keyframes ui-hvcc-in { from { opacity: 0; transform: scale(0.97) translateY(-4px); } }
@keyframes ui-hvcc-in-up { from { opacity: 0; transform: scale(0.97) translateY(4px); } }
@keyframes ui-hvcc-in-right { from { opacity: 0; transform: scale(0.97) translateX(-4px); } }
@keyframes ui-hvcc-in-left { from { opacity: 0; transform: scale(0.97) translateX(4px); } }

/* Touch screens with a mouse or pen (a tablet): 15px text, so it reads like the rest of the UI there */
@media (pointer: coarse) {
  .ui-hvcc { padding: 16px; font-size: 15px; line-height: 22px; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-hvcc { animation: none; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-hvcc {
  --ui-hvcc-surface: var(--aui-overlay, var(--aui-surface, #1b1b1e));
  --ui-hvcc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-hvcc-shadow: var(--aui-shadow-popover, 0 0 0 0.5px var(--aui-border-strong, rgba(255, 255, 255, 0.14)), 0 12px 32px -8px rgba(0, 0, 0, 0.6));
  --ui-hvcc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
  color-scheme: dark;
}
`
);
export {
  HoverCard
};
