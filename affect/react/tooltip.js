"use client";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import {
  cloneElement,
  isValidElement,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState
} from "react";
const SKIP = 300;
const GRACE = 120;
const group = { current: null, warmUntil: 0 };
function Tooltip({
  content,
  shortcut,
  children,
  side = "top",
  align = "center",
  offset = 6,
  delay = 500,
  disabled,
  open: openProp,
  onOpenChange,
  className
}) {
  const uid = useId();
  const tipId = `${uid}-tip`;
  const keysId = `${uid}-keys`;
  const trigger = useRef(null);
  const tip = useRef(null);
  const timer = useRef(0);
  const blocked = useRef(false);
  const [shown, setShown] = useState(false);
  const [instant, setInstant] = useState(false);
  const [quiet, setQuiet] = useState(false);
  const empty = content == null || typeof content === "boolean" || content === "";
  const open = !disabled && !empty && (openProp ?? shown);
  const change = useRef(() => {
  });
  change.current = (v) => {
    window.clearTimeout(timer.current);
    if (openProp === void 0) setShown(v);
    if (v !== open) onOpenChange?.(v);
  };
  const me = useRef({ close: () => change.current(false) });
  const show = (now) => {
    window.clearTimeout(timer.current);
    const el = trigger.current;
    if (disabled || empty || blocked.current || !el || el.getAttribute("aria-expanded") === "true") return;
    const warm = group.current && group.current !== me.current || Date.now() < group.warmUntil;
    if (now || warm) {
      setInstant(!!warm);
      change.current(true);
    } else {
      timer.current = window.setTimeout(() => {
        setInstant(false);
        change.current(true);
      }, Math.max(0, delay));
    }
  };
  const hide = (later = false) => {
    window.clearTimeout(timer.current);
    if (later) timer.current = window.setTimeout(() => change.current(false), GRACE);
    else change.current(false);
  };
  useEffect(() => {
    if (!open) return;
    const self = me.current;
    if (group.current && group.current !== self) group.current.close();
    group.current = self;
    const el = trigger.current;
    const name = (el?.getAttribute("aria-label") || el?.textContent || "").trim();
    setQuiet(typeof content === "string" && content.trim() === name);
    return () => {
      if (group.current === self) {
        group.current = null;
        group.warmUntil = Date.now() + SKIP;
      }
    };
  }, [open]);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  useLayoutEffect(() => {
    const el = tip.current;
    if (!open || !el) return;
    showLayer(el);
    const update = () => {
      const a = trigger.current;
      if (a) place(el, a, side, align, offset);
    };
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
      change.current(false);
    };
    window.addEventListener("keydown", key, true);
    return () => window.removeEventListener("keydown", key, true);
  }, [open]);
  if (!isValidElement(children)) return /* @__PURE__ */ jsx(Fragment, { children });
  const own = children.props;
  const call = (name, e) => own[name]?.(e);
  const wrap = (name, mine) => (e) => {
    call(name, e);
    if (!e.defaultPrevented) mine(e);
  };
  const describedBy = [own["aria-describedby"], open && (quiet ? shortcut ? keysId : null : tipId)].filter(Boolean).join(" ") || void 0;
  const trig = cloneElement(children, {
    ref: (el) => {
      trigger.current = el;
      const r = own.ref;
      if (typeof r === "function") r(el);
      else if (r) r.current = el;
    },
    "aria-describedby": describedBy,
    // Touch has no hover: a tap never opens it (the label must not live only in a tooltip)
    onPointerEnter: wrap("onPointerEnter", (e) => {
      if (e.pointerType !== "touch") show(false);
    }),
    onPointerLeave: wrap("onPointerLeave", (e) => {
      blocked.current = false;
      if (e.pointerType !== "touch") hide(true);
    }),
    onPointerDown: wrap("onPointerDown", () => {
      blocked.current = true;
      hide();
    }),
    onClick: wrap("onClick", () => {
      blocked.current = true;
      hide();
    }),
    // Keyboard focus shows it at once; a click's focus does not
    onFocus: wrap("onFocus", (e) => {
      let visible = true;
      try {
        visible = e.currentTarget.matches(":focus-visible");
      } catch {
      }
      if (visible) show(true);
    }),
    onBlur: wrap("onBlur", () => {
      blocked.current = false;
      hide();
    })
  });
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    trig,
    open && /* @__PURE__ */ jsxs(
      "span",
      {
        ref: tip,
        id: tipId,
        role: "tooltip",
        className: ["ui-tipc", className].filter(Boolean).join(" "),
        popover: "manual",
        "data-side": side,
        "data-instant": instant || void 0,
        onPointerEnter: () => window.clearTimeout(timer.current),
        onPointerLeave: () => hide(true),
        children: [
          /* @__PURE__ */ jsx("style", { href: "ui-tooltip-clean", precedence: "default", children: css }),
          /* @__PURE__ */ jsx("span", { className: "ui-tipc__text", dir: "auto", children: content }),
          shortcut && /* @__PURE__ */ jsx("kbd", { className: "ui-tipc__keys", id: keysId, children: shortcut })
        ]
      }
    )
  ] });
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
  const w = el.offsetWidth;
  const h = el.offsetHeight;
  const room = { bottom: vh - r.bottom - gap - pad, top: r.top - gap - pad, right: vw - r.right - gap - pad, left: r.left - gap - pad };
  const flip = { top: "bottom", bottom: "top", left: "right", right: "left" };
  let s = side;
  if (room[s] < (s === "top" || s === "bottom" ? h : w) && room[flip[s]] > room[s]) s = flip[s];
  if ((s === "left" || s === "right") && room[s] < w) s = room.top >= h || room.top >= room.bottom ? "top" : "bottom";
  const rtl = getComputedStyle(trigger).direction === "rtl";
  const a = (s === "top" || s === "bottom") && rtl && align !== "center" ? align === "start" ? "end" : "start" : align;
  let top;
  let left;
  if (s === "top" || s === "bottom") {
    top = s === "bottom" ? r.bottom + gap : r.top - gap - h;
    left = a === "start" ? r.left : a === "end" ? r.right - w : r.left + r.width / 2 - w / 2;
    left = Math.min(Math.max(pad, left), vw - pad - w);
  } else {
    left = s === "right" ? r.right + gap : r.left - gap - w;
    top = a === "start" ? r.top : a === "end" ? r.bottom - h : r.top + r.height / 2 - h / 2;
    top = Math.min(Math.max(pad, top), Math.max(pad, vh - pad - h));
  }
  el.style.top = `${Math.round(top)}px`;
  el.style.left = `${Math.round(left)}px`;
  el.dataset.side = s;
}
const css = (
  /* css */
  `
/* Colors and motion as variables \u2013 override them on .ui-tipc (see Theming in the docs) */
.ui-tipc {
  --ui-tipc-bg: rgba(24, 24, 27, 0.92);
  --ui-tipc-ink: #fcfcfc;
  --ui-tipc-muted: rgba(255, 255, 255, 0.6);
  --ui-tipc-shadow: 0 4px 12px -4px rgba(0, 0, 0, 0.24);
  --ui-tipc-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));

  /* A small dark label in the top layer \u2013 it fits its text and wraps at 240px */
  position: fixed;
  inset: auto;
  z-index: 1001;
  display: flex;
  align-items: baseline;
  gap: 6px;
  box-sizing: border-box;
  width: max-content;
  max-width: min(240px, calc(100vw - 16px));
  margin: 0;
  padding: 4px 8px;
  border: 0;
  border-radius: var(--aui-radius, 6px);
  background: var(--ui-tipc-bg);
  -webkit-backdrop-filter: blur(8px);
  backdrop-filter: blur(8px);
  box-shadow: var(--ui-tipc-shadow);
  color: var(--ui-tipc-ink);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 12px;
  line-height: 16px;
  font-weight: 500;
  text-align: start;
  white-space: normal;
  overflow: visible;
  -webkit-font-smoothing: antialiased;
  animation: ui-tipc-in 140ms var(--ui-tipc-ease) both;
}
.ui-tipc::backdrop { display: none; }
.ui-tipc__text { min-width: 0; overflow-wrap: anywhere; }
/* The shortcut: quieter, never broken across lines */
.ui-tipc__keys {
  flex: none;
  margin: 0;
  font: inherit;
  font-feature-settings: "tnum";
  letter-spacing: 0.02em;
  color: var(--ui-tipc-muted);
  white-space: nowrap;
}

/* It drifts in 2px from the trigger's side; a neighbour in the skip-delay window shows at once */
.ui-tipc[data-side="bottom"] { animation-name: ui-tipc-in-down; }
.ui-tipc[data-side="left"] { animation-name: ui-tipc-in-left; }
.ui-tipc[data-side="right"] { animation-name: ui-tipc-in-right; }
.ui-tipc[data-instant] { animation: none; }
@keyframes ui-tipc-in { from { opacity: 0; transform: translateY(2px); } }
@keyframes ui-tipc-in-down { from { opacity: 0; transform: translateY(-2px); } }
@keyframes ui-tipc-in-left { from { opacity: 0; transform: translateX(2px); } }
@keyframes ui-tipc-in-right { from { opacity: 0; transform: translateX(-2px); } }

/* Touch screens (a tablet with a mouse or pen): a little larger type */
@media (pointer: coarse) {
  .ui-tipc { padding: 5px 9px; font-size: 13px; line-height: 18px; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-tipc { animation: none; }
}

/* Dark mode: a light label \u2013 follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-tipc {
  --ui-tipc-bg: rgba(250, 250, 250, 0.94);
  --ui-tipc-ink: #111113;
  --ui-tipc-muted: rgba(0, 0, 0, 0.5);
  --ui-tipc-shadow: 0 4px 12px -4px rgba(0, 0, 0, 0.6);
  color-scheme: dark;
}
`
);
export {
  Tooltip
};
