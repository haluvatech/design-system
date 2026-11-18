"use client";
import { jsx, jsxs } from "react/jsx-runtime";
import { useEffect, useId, useLayoutEffect, useRef } from "react";
function Popover({
  open,
  onClose,
  children,
  side = "bottom",
  align = "start",
  offset = 6,
  anchor,
  title,
  description,
  width,
  focusOnOpen = true,
  unstyled,
  className,
  style,
  role = "dialog",
  ref,
  ...rest
}) {
  const uid = useId();
  const titleId = `${uid}-title`;
  const descId = `${uid}-desc`;
  const panel = useRef(null);
  const close = useRef(onClose);
  close.current = onClose;
  const wasClosed = useRef(!open);
  if (!open) wasClosed.current = true;
  const anchorEl = () => anchor?.current ?? panel.current?.parentElement ?? null;
  const inside = (n) => !!n && (!!panel.current?.contains(n) || !!anchorEl()?.contains(n));
  useLayoutEffect(() => {
    const el = panel.current;
    if (!open || !el) return;
    showLayer(el);
    const update = () => {
      const a = anchorEl();
      if (a) place(el, a.getBoundingClientRect(), side, align, offset);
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
    const el = panel.current;
    if (!open || !el) return;
    if (focusOnOpen && wasClosed.current && !el.contains(document.activeElement)) (firstControl(el) ?? el).focus({ preventScroll: true });
    const trigger = triggerOf(anchorEl(), el);
    let within = el.contains(document.activeElement);
    const into = () => within = true;
    const away = (e) => within = !!e.relatedTarget && el.contains(e.relatedTarget);
    el.addEventListener("focusin", into);
    el.addEventListener("focusout", away);
    return () => {
      el.removeEventListener("focusin", into);
      el.removeEventListener("focusout", away);
      if (within) refocus(trigger);
    };
  }, [open]);
  useEffect(() => {
    if (!open) return;
    const down = (e) => {
      if (!inside(e.target)) close.current();
    };
    const key = (e) => {
      if (e.key !== "Escape" || e.defaultPrevented) return;
      const layer = e.target?.closest?.("[popover]");
      if (layer && layer !== panel.current && panel.current?.contains(layer)) return;
      e.preventDefault();
      e.stopPropagation();
      const back = inside(document.activeElement);
      const trigger = triggerOf(anchorEl(), panel.current);
      close.current();
      if (back) trigger?.focus({ preventScroll: true });
    };
    const out = (e) => {
      const to = e.relatedTarget;
      if (inside(e.target) && to && !inside(to)) close.current();
    };
    document.addEventListener("pointerdown", down, true);
    window.addEventListener("keydown", key, true);
    document.addEventListener("focusout", out);
    return () => {
      document.removeEventListener("pointerdown", down, true);
      window.removeEventListener("keydown", key, true);
      document.removeEventListener("focusout", out);
    };
  }, [open]);
  if (!open) return null;
  const hasHead = shows(title) || shows(description);
  return /* @__PURE__ */ jsxs(
    "div",
    {
      ...rest,
      ref: (el) => {
        panel.current = el;
        if (typeof ref === "function") ref(el);
        else if (ref) ref.current = el;
      },
      className: ["ui-popc", className].filter(Boolean).join(" "),
      "data-unstyled": unstyled || void 0,
      role,
      "aria-labelledby": shows(title) ? titleId : rest["aria-labelledby"],
      "aria-describedby": shows(description) ? descId : rest["aria-describedby"],
      tabIndex: -1,
      popover: "manual",
      "data-side": side,
      "data-align": align,
      style: width != null ? { ...style, width, maxWidth: "calc(100vw - 16px)" } : style,
      children: [
        /* @__PURE__ */ jsx("style", { href: "ui-popover-clean", precedence: "default", children: css }),
        hasHead && /* @__PURE__ */ jsxs("div", { className: "ui-popc__head", children: [
          shows(title) && /* @__PURE__ */ jsx("p", { className: "ui-popc__title", id: titleId, children: title }),
          shows(description) && /* @__PURE__ */ jsx("p", { className: "ui-popc__desc", id: descId, children: description })
        ] }),
        children
      ]
    }
  );
}
const shows = (v) => v != null && typeof v !== "boolean" && v !== "";
const firstControl = (root) => [...root.querySelectorAll("input, textarea, select, button, [href], [tabindex]")].find(
  (el) => el.tabIndex >= 0 && !el.disabled && el.getClientRects().length > 0
);
function triggerOf(anchor, panel) {
  if (!anchor) return null;
  if (anchor.matches("button, [href], input, [tabindex]")) return anchor;
  for (const el of anchor.querySelectorAll("button, [href], input, [tabindex]")) if (!panel?.contains(el)) return el;
  return null;
}
const refocus = (trigger) => window.setTimeout(() => {
  const at = document.activeElement;
  if (trigger?.isConnected && (!at || at === document.body)) trigger.focus({ preventScroll: true });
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
  if (room[s] < (s === "top" || s === "bottom" ? h : w) && room[flip[s]] > room[s]) s = flip[s];
  if ((s === "left" || s === "right") && room[s] < w) s = room.bottom >= room.top ? "bottom" : "top";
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
    if (a === "start" && top + h > vh - pad && r.bottom - h >= pad) a = "end", top = r.bottom - h;
    else if (a === "end" && top < pad && r.top + h <= vh - pad) a = "start", top = r.top;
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
/* Colors and motion as variables \u2013 override them on .ui-popc (see Theming in the docs) */
.ui-popc {
  --ui-popc-surface: var(--aui-overlay, var(--aui-surface, #ffffff));
  --ui-popc-strong: var(--aui-ink, #000000);
  --ui-popc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-popc-muted: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-popc-shadow: var(--aui-shadow-popover, 0 0 0 0.5px var(--aui-border-strong, rgba(0, 0, 0, 0.1)), 0 12px 32px -8px rgba(0, 0, 0, 0.16));
  --ui-popc-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));

  /* A white card in the top layer: a 0.5px edge and a soft drop */
  position: fixed;
  inset: auto;
  z-index: 1000;
  display: block;
  box-sizing: border-box;
  max-height: calc(100vh - 16px);
  margin: 0;
  border: 0;
  transform-origin: top left;
  animation: ui-popc-in 220ms var(--ui-popc-ease) both;
  max-width: calc(100vw - 16px);
}
/* Unstyled: the browser's popover look switched off at no weight, so any class of yours wins */
:where(.ui-popc) { padding: 0; background: none; color: inherit; overflow: visible; }
/* The card itself \u2013 left out with unstyled, so your own classes draw it */
.ui-popc:not([data-unstyled]) {
  /* Fits its content up to 360px \u2013 a long URL or name wraps instead of stretching it; the width prop lifts the cap */
  max-width: min(360px, calc(100vw - 16px));
  padding: 14px;
  border-radius: calc(var(--aui-radius-lg, 10px) + 2px);
  background: var(--ui-popc-surface);
  box-shadow: var(--ui-popc-shadow);
  color: var(--ui-popc-ink);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  font-weight: 400;
  text-align: start;
  overflow: auto;
  overscroll-behavior: contain;
  -webkit-font-smoothing: antialiased;
}
.ui-popc::backdrop { display: none; }
.ui-popc:focus { outline: none; }
.ui-popc *, .ui-popc *::before, .ui-popc *::after { box-sizing: border-box; }

/* It grows out of the side and edge it is attached to */
.ui-popc[data-align="end"] { transform-origin: top right; }
.ui-popc[data-align="center"] { transform-origin: top center; }
.ui-popc[data-side="top"] { transform-origin: bottom left; animation-name: ui-popc-in-up; }
.ui-popc[data-side="top"][data-align="end"] { transform-origin: bottom right; }
.ui-popc[data-side="top"][data-align="center"] { transform-origin: bottom center; }
.ui-popc[data-side="right"] { transform-origin: top left; animation-name: ui-popc-in-right; }
.ui-popc[data-side="right"][data-align="end"] { transform-origin: bottom left; }
.ui-popc[data-side="right"][data-align="center"] { transform-origin: center left; }
.ui-popc[data-side="left"] { transform-origin: top right; animation-name: ui-popc-in-left; }
.ui-popc[data-side="left"][data-align="end"] { transform-origin: bottom right; }
.ui-popc[data-side="left"][data-align="center"] { transform-origin: center right; }

.ui-popc__head { display: grid; gap: 2px; min-width: 0; }
.ui-popc__head:not(:last-child) { margin-bottom: 12px; }
.ui-popc__title { margin: 0; font-weight: 500; color: var(--ui-popc-strong); overflow-wrap: anywhere; }
.ui-popc__desc { margin: 0; font-size: 12px; line-height: 16px; color: var(--ui-popc-muted); overflow-wrap: anywhere; }

@keyframes ui-popc-in { from { opacity: 0; transform: scale(0.96) translateY(-4px); } }
@keyframes ui-popc-in-up { from { opacity: 0; transform: scale(0.96) translateY(4px); } }
@keyframes ui-popc-in-right { from { opacity: 0; transform: scale(0.96) translateX(-4px); } }
@keyframes ui-popc-in-left { from { opacity: 0; transform: scale(0.96) translateX(4px); } }

/* Touch screens: 15px text, so it reads like the rest of a phone UI */
@media (pointer: coarse) {
  .ui-popc { padding: 16px; font-size: 15px; line-height: 22px; }
  .ui-popc__desc { font-size: 13px; line-height: 18px; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-popc { animation-duration: 1ms; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-popc {
  --ui-popc-surface: var(--aui-overlay, var(--aui-surface, #1b1b1e));
  --ui-popc-strong: var(--aui-ink, #ffffff);
  --ui-popc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-popc-muted: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-popc-shadow: var(--aui-shadow-popover, 0 0 0 0.5px var(--aui-border-strong, rgba(255, 255, 255, 0.14)), 0 12px 32px -8px rgba(0, 0, 0, 0.6));
  color-scheme: dark;
}
`
);
export {
  Popover
};
