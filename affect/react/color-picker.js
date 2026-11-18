"use client";
import { jsx, jsxs } from "react/jsx-runtime";
import {
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState
} from "react";
const FALLBACK = "#0190fe";
function ColorPicker({
  value: valueProp,
  defaultValue,
  onValueChange,
  alpha,
  presets,
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  label = "Color",
  showValue = true,
  size = "md",
  side = "bottom",
  align = "start",
  name,
  className,
  disabled,
  ref,
  onClick,
  ...rest
}) {
  const [value, setValue] = useControllable(valueProp, defaultValue ?? FALLBACK, onValueChange);
  const [open, setOpen] = useControllable(openProp, defaultOpen, onOpenChange);
  const uid = useId();
  const wrap = useRef(null);
  const button = useRef(null);
  const card = useRef(null);
  const setOpenRef = useRef(setOpen);
  setOpenRef.current = setOpen;
  const wasClosed = useRef(!open);
  if (!open) wasClosed.current = true;
  const rgba = parse(value);
  const shown = rgba ? format(rgba, false).toUpperCase() : value;
  const opacity = rgba && alpha && rgba.a < 1 ? `${Math.round(rgba.a * 100)}%` : null;
  const inside = (n) => !!n && (!!card.current?.contains(n) || !!wrap.current?.contains(n));
  useLayoutEffect(() => {
    const el = card.current;
    if (!open || !el) return;
    if ("showPopover" in el && !el.matches(":popover-open")) el.showPopover();
    const update = () => {
      if (button.current) place(el, button.current.getBoundingClientRect(), side, align);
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
      if ("hidePopover" in el && el.isConnected && el.matches(":popover-open")) el.hidePopover();
    };
  }, [open, side, align]);
  useEffect(() => {
    const el = card.current;
    if (!open || !el) return;
    if (wasClosed.current && !el.contains(document.activeElement)) el.querySelector("[role=slider]")?.focus({ preventScroll: true });
    wasClosed.current = false;
    const close = () => setOpenRef.current(false);
    let within = el.contains(document.activeElement);
    const into = () => within = true;
    const away = (e) => within = !!e.relatedTarget && el.contains(e.relatedTarget);
    el.addEventListener("focusin", into);
    el.addEventListener("focusout", away);
    const down = (e) => {
      if (!inside(e.target)) close();
    };
    const key = (e) => {
      if (e.key !== "Escape" || e.defaultPrevented) return;
      e.preventDefault();
      e.stopPropagation();
      const back = inside(document.activeElement);
      close();
      if (back) button.current?.focus({ preventScroll: true });
    };
    const out = (e) => {
      const to = e.relatedTarget;
      if (inside(e.target) && to && !inside(to)) close();
    };
    document.addEventListener("pointerdown", down, true);
    window.addEventListener("keydown", key, true);
    document.addEventListener("focusout", out);
    return () => {
      document.removeEventListener("pointerdown", down, true);
      window.removeEventListener("keydown", key, true);
      document.removeEventListener("focusout", out);
      el.removeEventListener("focusin", into);
      el.removeEventListener("focusout", away);
      const b = button.current;
      if (within)
        window.setTimeout(() => {
          const at = document.activeElement;
          if (b?.isConnected && (!at || at === document.body)) b.focus({ preventScroll: true });
        });
    };
  }, [open]);
  return /* @__PURE__ */ jsxs("span", { ref: wrap, className: ["ui-clpc", className].filter(Boolean).join(" "), "data-size": size === "sm" ? "sm" : "md", children: [
    /* @__PURE__ */ jsx("style", { href: "ui-color-picker-clean", precedence: "default", children: css }),
    /* @__PURE__ */ jsxs(
      "button",
      {
        ...rest,
        ref: (el) => {
          button.current = el;
          if (typeof ref === "function") ref(el);
          else if (ref) ref.current = el;
        },
        type: "button",
        className: "ui-clpc__trigger",
        "data-bare": !showValue || void 0,
        disabled,
        "aria-haspopup": "dialog",
        "aria-expanded": open,
        "aria-controls": open ? `${uid}-card` : void 0,
        onClick: (e) => {
          onClick?.(e);
          if (!e.defaultPrevented) setOpen(!open);
        },
        children: [
          /* @__PURE__ */ jsx("span", { className: "ui-clpc__swatch", style: { "--ui-clpc-c": rgba ? paint(rgba) : value }, "aria-hidden": "true" }),
          /* @__PURE__ */ jsxs("span", { className: showValue ? "ui-clpc__value" : "ui-clpc__sr", children: [
            /* @__PURE__ */ jsxs("span", { className: "ui-clpc__sr", children: [
              label,
              ": "
            ] }),
            shown,
            opacity && /* @__PURE__ */ jsxs("span", { className: "ui-clpc__alpha", children: [
              " ",
              opacity
            ] })
          ] })
        ]
      }
    ),
    name && /* @__PURE__ */ jsx("input", { type: "hidden", name, value: rgba ? format(rgba, !!alpha) : value }),
    open && /* @__PURE__ */ jsx("div", { ref: card, id: `${uid}-card`, className: "ui-clpc__pop", role: "dialog", "aria-label": label, popover: "manual", "data-side": side, "data-align": align, children: /* @__PURE__ */ jsx(Panel, { value, onChange: setValue, alpha, presets }) })
  ] });
}
function ColorPickerPanel({ value: valueProp, defaultValue, onValueChange, alpha, presets, className, ...rest }) {
  const [value, setValue] = useControllable(valueProp, defaultValue ?? FALLBACK, onValueChange);
  return /* @__PURE__ */ jsxs("div", { ...rest, className: ["ui-clpc", "ui-clpc--inline", className].filter(Boolean).join(" "), children: [
    /* @__PURE__ */ jsx("style", { href: "ui-color-picker-clean", precedence: "default", children: css }),
    /* @__PURE__ */ jsx(Panel, { value, onChange: setValue, alpha, presets })
  ] });
}
function Panel({ value, onChange, alpha, presets }) {
  const [c, setC] = useState(() => toHsva(parse(value) ?? parse(FALLBACK), 0, alpha));
  const [seen, setSeen] = useState(value);
  const [draft, setDraft] = useState(null);
  const area = useRef(null);
  const hue = useRef(null);
  const opa = useRef(null);
  if (value !== seen) {
    setSeen(value);
    const p = parse(value);
    if (p && format(p, !!alpha) !== format(toRgba(c), !!alpha)) setC(toHsva(p, c.h, alpha, c.s));
  }
  const rgb = toRgba(c);
  const hex = format(rgb, !!alpha);
  const set = (next) => {
    setC(next);
    const out = format(toRgba(next), !!alpha);
    if (out !== value) onChange(out);
  };
  const S = Math.round(c.s * 100);
  const V = Math.round(c.v * 100);
  const H = Math.round(c.h);
  const A = Math.round(c.a * 100);
  const list = (presets ?? []).map((p) => typeof p === "string" ? { value: p, label: p.toUpperCase() } : p);
  const picked = list.findIndex((p) => {
    const q = parse(p.value);
    return !!q && format(q, !!alpha) === hex;
  });
  const [bad, setBad] = useState(false);
  const commit = (t) => {
    const p = parse(t);
    if (p) set(toHsva(alpha ? p : { ...p, a: 1 }, c.h, alpha, c.s));
    return !!p;
  };
  return /* @__PURE__ */ jsxs("div", { className: "ui-clpc__panel", style: { "--ui-clpc-c": paint(rgb), "--ui-clpc-solid": paint({ ...rgb, a: 1 }), "--ui-clpc-hue": `hsl(${H} 100% 50%)` }, children: [
    /* @__PURE__ */ jsx(
      "div",
      {
        ref: area,
        className: "ui-clpc__area",
        role: "slider",
        tabIndex: 0,
        dir: "ltr",
        "aria-label": "Saturation and brightness",
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": S,
        "aria-valuetext": `Saturation ${S}%, brightness ${V}%`,
        ...drag(area, (x, y) => set({ ...c, s: x, v: 1 - y }), true),
        onKeyDown: (e) => {
          const step = e.shiftKey ? 10 : 1;
          const moves = {
            ArrowRight: [step, 0],
            ArrowLeft: [-step, 0],
            ArrowUp: [0, step],
            ArrowDown: [0, -step],
            PageUp: [0, 10],
            PageDown: [0, -10],
            Home: [-100, 0],
            End: [100, 0]
          };
          const m = moves[e.key];
          if (!m) return;
          e.preventDefault();
          set({ ...c, s: clamp(S + m[0], 0, 100) / 100, v: clamp(V + m[1], 0, 100) / 100 });
        },
        children: /* @__PURE__ */ jsx("span", { className: "ui-clpc__thumb", style: { left: `${c.s * 100}%`, top: `${(1 - c.v) * 100}%` } })
      }
    ),
    /* @__PURE__ */ jsx(
      "div",
      {
        ref: hue,
        className: "ui-clpc__slider ui-clpc__slider--hue",
        role: "slider",
        tabIndex: 0,
        dir: "ltr",
        "aria-label": "Hue",
        "aria-orientation": "horizontal",
        "aria-valuemin": 0,
        "aria-valuemax": 360,
        "aria-valuenow": H,
        "aria-valuetext": `${H}\xB0, ${hueName(H)}`,
        ...drag(hue, (x) => set({ ...c, h: x * 360 })),
        onKeyDown: (e) => {
          const v = keyStep(e, H, 360);
          if (v != null) set({ ...c, h: v });
        },
        children: /* @__PURE__ */ jsx("span", { className: "ui-clpc__knob", style: { "--p": c.h / 360, background: `hsl(${H} 100% 50%)` } })
      }
    ),
    alpha && /* @__PURE__ */ jsx(
      "div",
      {
        ref: opa,
        className: "ui-clpc__slider ui-clpc__slider--alpha",
        role: "slider",
        tabIndex: 0,
        dir: "ltr",
        "aria-label": "Opacity",
        "aria-orientation": "horizontal",
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": A,
        "aria-valuetext": `${A}%`,
        ...drag(opa, (x) => set({ ...c, a: Math.round(x * 100) / 100 })),
        onKeyDown: (e) => {
          const v = keyStep(e, A, 100);
          if (v != null) set({ ...c, a: v / 100 });
        },
        children: /* @__PURE__ */ jsx("span", { className: "ui-clpc__knob", style: { "--p": c.a } })
      }
    ),
    /* @__PURE__ */ jsxs("div", { className: "ui-clpc__fields", children: [
      /* @__PURE__ */ jsx("span", { className: "ui-clpc__preview", "aria-hidden": "true" }),
      /* @__PURE__ */ jsxs("label", { className: "ui-clpc__hex", "data-invalid": bad || void 0, children: [
        /* @__PURE__ */ jsx("span", { className: "ui-clpc__hash", "aria-hidden": "true", children: "#" }),
        /* @__PURE__ */ jsx(
          "input",
          {
            className: "ui-clpc__input",
            value: draft ?? hex.slice(1).toUpperCase(),
            "aria-label": "Hex color",
            "aria-invalid": bad || void 0,
            spellCheck: false,
            autoComplete: "off",
            autoCapitalize: "off",
            onChange: (e) => {
              const t = e.target.value;
              setDraft(t);
              setBad(false);
              if (COMPLETE.test(t.trim())) commit(t);
            },
            onBlur: () => {
              if (draft != null) commit(draft);
              setDraft(null);
              setBad(false);
            },
            onKeyDown: (e) => {
              if (e.key !== "Enter" || draft == null) return;
              e.preventDefault();
              if (commit(draft)) setDraft(null);
              else setBad(true);
            }
          }
        )
      ] }),
      alpha && /* @__PURE__ */ jsxs("span", { className: "ui-clpc__pct", children: [
        A,
        "%"
      ] })
    ] }),
    list.length > 0 && /* @__PURE__ */ jsx("div", { className: "ui-clpc__presets", role: "radiogroup", "aria-label": "Presets", children: list.map((p, i) => /* @__PURE__ */ jsx(
      "button",
      {
        type: "button",
        role: "radio",
        className: "ui-clpc__preset",
        "aria-checked": i === picked,
        "aria-label": p.label,
        title: p.label,
        tabIndex: i === (picked >= 0 ? picked : 0) ? 0 : -1,
        style: { "--ui-clpc-p": p.value },
        onClick: () => {
          const q = parse(p.value);
          if (q) set(toHsva(alpha ? q : { ...q, a: 1 }, c.h, alpha, c.s));
        },
        onKeyDown: (e) => {
          const back = getComputedStyle(e.currentTarget).direction === "rtl";
          const d = { ArrowRight: back ? -1 : 1, ArrowDown: 1, ArrowLeft: back ? 1 : -1, ArrowUp: -1 }[e.key];
          const to = e.key === "Home" ? 0 : e.key === "End" ? list.length - 1 : d != null ? (i + d + list.length) % list.length : null;
          if (to == null) return;
          e.preventDefault();
          const next = e.currentTarget.parentElement?.children[to];
          next?.focus();
          next?.click();
        }
      },
      `${p.value}-${i}`
    )) })
  ] });
}
function drag(ref, to, area = false) {
  const at = (e) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const inset = area ? 0 : r.height / 2;
    const x = clamp((e.clientX - r.left - inset) / Math.max(1, r.width - inset * 2), 0, 1);
    const y = clamp((e.clientY - r.top) / Math.max(1, r.height), 0, 1);
    to(x, y);
  };
  return {
    onPointerDown: (e) => {
      if (e.button !== 0) return;
      ref.current?.setPointerCapture(e.pointerId);
      ref.current?.focus({ preventScroll: true });
      e.preventDefault();
      at(e);
    },
    onPointerMove: (e) => {
      if (ref.current?.hasPointerCapture(e.pointerId)) at(e);
    },
    onPointerUp: (e) => {
      if (ref.current?.hasPointerCapture(e.pointerId)) ref.current.releasePointerCapture(e.pointerId);
    }
  };
}
function keyStep(e, now, max) {
  const step = e.shiftKey ? 10 : 1;
  const next = {
    ArrowRight: now + step,
    ArrowUp: now + step,
    ArrowLeft: now - step,
    ArrowDown: now - step,
    PageUp: now + 10,
    PageDown: now - 10,
    Home: 0,
    End: max
  };
  if (!(e.key in next)) return null;
  e.preventDefault();
  return clamp(next[e.key], 0, max);
}
function useControllable(value, initial, onChange) {
  const [own, setOwn] = useState(initial);
  const controlled = value !== void 0;
  const set = (v) => {
    if (!controlled) setOwn(v);
    onChange?.(v);
  };
  return [controlled ? value : own, set];
}
function place(el, r, side, align) {
  const pad = 8;
  const gap = 6;
  const vw = document.documentElement.clientWidth || window.innerWidth;
  const vh = window.innerHeight;
  el.style.maxHeight = "";
  const w = el.offsetWidth;
  const h = el.offsetHeight;
  const room = { bottom: vh - r.bottom - gap - pad, top: r.top - gap - pad };
  let s = side;
  if (room[s] < h && room[s === "top" ? "bottom" : "top"] > room[s]) s = s === "top" ? "bottom" : "top";
  const fit = Math.min(h, Math.max(160, room[s]));
  const top = s === "bottom" ? r.bottom + gap : r.top - gap - fit;
  let a = align;
  let left = a === "start" ? r.left : r.right - w;
  if (a === "start" && left + w > vw - pad && r.right - w >= pad) a = "end", left = r.right - w;
  else if (a === "end" && left < pad && r.left + w <= vw - pad) a = "start", left = r.left;
  left = Math.min(Math.max(pad, left), vw - pad - w);
  if (h > fit) el.style.maxHeight = `${fit}px`;
  el.style.top = `${Math.round(top)}px`;
  el.style.left = `${Math.round(left)}px`;
  el.dataset.side = s;
  el.dataset.align = a;
}
const clamp = (n, lo, hi) => Math.min(hi, Math.max(lo, n));
const hex2 = (n) => Math.round(clamp(n, 0, 255)).toString(16).padStart(2, "0");
const COMPLETE = /^(#?([0-9a-f]{6}|[0-9a-f]{8})|rgba?\(.*\))$/i;
const NUM = /^-?(\d+\.?\d*|\.\d+)%?$/;
function parse(input) {
  const s = String(input ?? "").trim().toLowerCase();
  const h = /^#?([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/.exec(s)?.[1];
  if (h) {
    const full = h.length <= 4 ? [...h].map((ch2) => ch2 + ch2).join("") : h;
    const n = (i) => parseInt(full.slice(i, i + 2), 16);
    return { r: n(0), g: n(2), b: n(4), a: full.length === 8 ? n(6) / 255 : 1 };
  }
  const body = /^rgba?\(([^)]*)\)$/.exec(s)?.[1];
  if (body == null) return null;
  const parts = body.trim().split(/\s*[,/]\s*|\s+/).filter(Boolean);
  if (parts.length !== 3 && parts.length !== 4 || !parts.every((p) => NUM.test(p))) return null;
  const ch = (p) => clamp(Math.round(p.endsWith("%") ? parseFloat(p) * 2.55 : parseFloat(p)), 0, 255);
  const a = parts[3] == null ? 1 : clamp(parts[3].endsWith("%") ? parseFloat(parts[3]) / 100 : parseFloat(parts[3]), 0, 1);
  return { r: ch(parts[0]), g: ch(parts[1]), b: ch(parts[2]), a };
}
const format = (c, withAlpha) => `#${hex2(c.r)}${hex2(c.g)}${hex2(c.b)}${withAlpha && c.a < 1 ? hex2(c.a * 255) : ""}`;
const paint = (c) => `rgb(${Math.round(c.r)} ${Math.round(c.g)} ${Math.round(c.b)} / ${c.a})`;
function toRgba({ h, s, v, a }) {
  const f = (n) => {
    const k = (n + h / 60) % 6;
    return Math.round((v - v * s * Math.max(0, Math.min(k, 4 - k, 1))) * 255);
  };
  return { r: f(5), g: f(3), b: f(1), a };
}
function toHsva({ r, g, b, a }, keepH, alpha, keepS = 0) {
  const R = r / 255;
  const G = g / 255;
  const B = b / 255;
  const max = Math.max(R, G, B);
  const d = max - Math.min(R, G, B);
  let h = keepH;
  if (d > 0) {
    h = max === R ? (G - B) / d % 6 : max === G ? (B - R) / d + 2 : (R - G) / d + 4;
    h = (h * 60 + 360) % 360;
  }
  return { h, s: max === 0 ? keepS : d / max, v: max, a: alpha ? a : 1 };
}
const hueName = (h) => h < 15 ? "red" : h < 45 ? "orange" : h < 70 ? "yellow" : h < 165 ? "green" : h < 195 ? "cyan" : h < 255 ? "blue" : h < 290 ? "purple" : h < 335 ? "pink" : "red";
const css = (
  /* css */
  `
/* Colors and motion as variables \u2013 override them on .ui-clpc (see Theming in the docs) */
.ui-clpc {
  --ui-clpc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-clpc-strong: var(--aui-ink, #000000);
  --ui-clpc-muted: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-clpc-surface: var(--aui-surface, #ffffff);
  --ui-clpc-overlay: var(--aui-overlay, var(--aui-surface, #ffffff));
  --ui-clpc-hover: rgba(0, 0, 0, 0.04);
  --ui-clpc-hairline: rgba(0, 0, 0, 0.1);
  --ui-clpc-check: #e6e6e6;
  --ui-clpc-shadow: 0 0 0 0.5px var(--aui-border, rgba(0, 0, 0, 0.08)), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-clpc-shadow-hover: 0 0 0 0.5px var(--aui-border-strong, rgba(0, 0, 0, 0.14)), 0 1px 1px -1px rgba(0, 0, 0, 0.12), 0 1px 2px 0 rgba(0, 0, 0, 0.06);
  --ui-clpc-edge-focus: 0 0 0 1px var(--aui-border-strong, rgba(0, 0, 0, 0.28)), 0 1px 2px 0 rgba(0, 0, 0, 0.06);
  --ui-clpc-danger-edge: rgba(229, 72, 77, 0.8);
  --ui-clpc-pop-shadow: var(--aui-shadow-popover, 0 0 0 0.5px var(--aui-border-strong, rgba(0, 0, 0, 0.1)), 0 12px 32px -8px rgba(0, 0, 0, 0.16));
  --ui-clpc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-clpc-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  --ui-clpc-mono: ui-monospace, "SF Mono", SFMono-Regular, Menlo, Consolas, monospace;

  --h: 28px;
  --radius: var(--aui-radius, 6px);

  position: relative;
  display: inline-flex;
  min-width: 0;
  vertical-align: middle;
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  color: var(--ui-clpc-ink);
  -webkit-font-smoothing: antialiased;
}
.ui-clpc[data-size="sm"] { --h: 24px; }
.ui-clpc--inline { display: block; }
.ui-clpc *, .ui-clpc *::before, .ui-clpc *::after { box-sizing: border-box; }
.ui-clpc__sr { position: absolute; width: 1px; height: 1px; margin: -1px; padding: 0; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; border: 0; }

/* The button: a white tool with a hairline shadow, the swatch and the hex in a fixed-width face, so it never jumps */
.ui-clpc__trigger {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
  height: var(--h);
  margin: 0;
  padding: 0 10px 0 6px;
  border: 0;
  border-radius: var(--radius);
  background: var(--ui-clpc-surface);
  box-shadow: var(--ui-clpc-shadow);
  font: inherit;
  color: var(--ui-clpc-strong);
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: box-shadow 140ms ease;
}
.ui-clpc[data-size="sm"] .ui-clpc__trigger { padding: 0 8px 0 4px; }
.ui-clpc__trigger[data-bare] { justify-content: center; width: var(--h); padding: 0; }
.ui-clpc__trigger:hover:not(:disabled), .ui-clpc__trigger[aria-expanded="true"] { box-shadow: var(--ui-clpc-shadow-hover); }
.ui-clpc__trigger:disabled { opacity: 0.5; cursor: not-allowed; }
.ui-clpc__trigger:focus-visible { outline: 2px solid var(--ui-clpc-focus); outline-offset: 2px; }

/* A swatch over a checkerboard, so a see-through color reads as see-through */
.ui-clpc__swatch, .ui-clpc__preview {
  flex: none;
  background: linear-gradient(var(--ui-clpc-c), var(--ui-clpc-c)), repeating-conic-gradient(var(--ui-clpc-check) 0 25%, #fff 0 50%) 0 0 / 8px 8px;
  box-shadow: inset 0 0 0 0.5px var(--ui-clpc-hairline);
}
.ui-clpc__swatch { width: 16px; height: 16px; border-radius: 4px; }
.ui-clpc[data-size="sm"] .ui-clpc__swatch { width: 14px; height: 14px; border-radius: 3px; }
.ui-clpc__value { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-family: var(--ui-clpc-mono); font-size: 12px; font-weight: 500; letter-spacing: 0; }
.ui-clpc__alpha { color: var(--ui-clpc-muted); }

/* The card in the top layer: a 0.5px edge and a soft drop */
.ui-clpc__pop {
  position: fixed;
  inset: auto;
  z-index: 1000;
  box-sizing: border-box;
  max-width: calc(100vw - 16px);
  max-height: calc(100vh - 16px);
  margin: 0;
  padding: 12px;
  border: 0;
  border-radius: calc(var(--aui-radius-lg, 10px) + 2px);
  background: var(--ui-clpc-overlay);
  box-shadow: var(--ui-clpc-pop-shadow);
  color: var(--ui-clpc-ink);
  font: inherit;
  overflow: auto;
  overscroll-behavior: contain;
  transform-origin: top left;
  animation: ui-clpc-in 220ms var(--ui-clpc-ease) both;
}
.ui-clpc__pop::backdrop { display: none; }
.ui-clpc__pop[data-align="end"] { transform-origin: top right; }
.ui-clpc__pop[data-side="top"] { transform-origin: bottom left; animation-name: ui-clpc-in-up; }
.ui-clpc__pop[data-side="top"][data-align="end"] { transform-origin: bottom right; }

.ui-clpc__panel { display: grid; gap: 12px; width: 232px; max-width: 100%; }
.ui-clpc--inline .ui-clpc__panel { width: 100%; }

/* Saturation left to right, brightness bottom to top, over the hue */
.ui-clpc__area {
  position: relative;
  height: 148px;
  border-radius: var(--radius);
  background: linear-gradient(to top, #000, rgba(0, 0, 0, 0)), linear-gradient(to right, #fff, rgba(255, 255, 255, 0)), var(--ui-clpc-hue);
  box-shadow: inset 0 0 0 0.5px var(--ui-clpc-hairline);
  cursor: crosshair;
  touch-action: none;
  user-select: none;
  -webkit-user-select: none;
}
.ui-clpc__thumb, .ui-clpc__knob {
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
  box-shadow: 0 0 0 2px #fff, 0 0 0 2.5px rgba(0, 0, 0, 0.18), 0 1px 4px 1px rgba(0, 0, 0, 0.24);
}
.ui-clpc__thumb { width: 12px; height: 12px; margin: -6px 0 0 -6px; background: var(--ui-clpc-solid); }

/* The sliders: a 10px rail, the knob stops half its height from each end */
.ui-clpc__slider { position: relative; height: 10px; border-radius: 999px; cursor: pointer; touch-action: none; user-select: none; -webkit-user-select: none; box-shadow: inset 0 0 0 0.5px var(--ui-clpc-hairline); }
.ui-clpc__slider--hue { background: linear-gradient(to right, #f00 0%, #ff0 16.67%, #0f0 33.33%, #0ff 50%, #00f 66.67%, #f0f 83.33%, #f00 100%); }
.ui-clpc__slider--alpha { background: linear-gradient(to right, transparent, var(--ui-clpc-solid)), repeating-conic-gradient(var(--ui-clpc-check) 0 25%, #fff 0 50%) 0 0 / 8px 8px; }
.ui-clpc__knob { top: 50%; left: calc(5px + (100% - 10px) * var(--p)); width: 14px; height: 14px; margin: -7px 0 0 -7px; background: transparent; }
.ui-clpc__slider--alpha .ui-clpc__knob { background: linear-gradient(var(--ui-clpc-c), var(--ui-clpc-c)), repeating-conic-gradient(var(--ui-clpc-check) 0 25%, #fff 0 50%) 0 0 / 6px 6px; }
.ui-clpc__area:focus-visible, .ui-clpc__slider:focus-visible { outline: 2px solid var(--ui-clpc-focus); outline-offset: 2px; }

/* The hex field: no ring, only its edge firms up */
.ui-clpc__fields { display: flex; align-items: center; gap: 8px; min-width: 0; }
.ui-clpc__preview { width: 28px; height: 28px; border-radius: var(--radius); }
.ui-clpc__hex {
  display: flex;
  flex: 1 1 auto;
  align-items: center;
  gap: 2px;
  min-width: 0;
  height: 28px;
  padding: 0 8px;
  border-radius: var(--radius);
  background: var(--ui-clpc-surface);
  box-shadow: var(--ui-clpc-shadow);
  cursor: text;
  transition: box-shadow 140ms ease;
}
.ui-clpc__hex:hover { box-shadow: var(--ui-clpc-shadow-hover); }
.ui-clpc__hex:focus-within { box-shadow: var(--ui-clpc-edge-focus); }
.ui-clpc__hex[data-invalid] { box-shadow: 0 0 0 1px var(--ui-clpc-danger-edge); }
.ui-clpc__hash { flex: none; font-family: var(--ui-clpc-mono); font-size: 12px; color: var(--ui-clpc-muted); }
.ui-clpc__input {
  flex: 1 1 auto;
  width: 0;
  min-width: 0;
  height: 100%;
  margin: 0;
  padding: 0;
  border: 0;
  outline: 0;
  background: transparent;
  font-family: var(--ui-clpc-mono);
  font-size: 12px;
  font-weight: 500;
  color: var(--ui-clpc-strong);
}
.ui-clpc__pct { flex: none; width: 36px; font-size: 12px; line-height: 16px; text-align: end; font-variant-numeric: tabular-nums; color: var(--ui-clpc-muted); }

/* Presets: round swatches; the chosen one gets a ring in its own color */
.ui-clpc__presets { display: flex; flex-wrap: wrap; gap: 8px; padding: 2px; }
.ui-clpc__preset {
  flex: none;
  width: 20px;
  height: 20px;
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: linear-gradient(var(--ui-clpc-p), var(--ui-clpc-p)), repeating-conic-gradient(var(--ui-clpc-check) 0 25%, #fff 0 50%) 0 0 / 8px 8px;
  box-shadow: inset 0 0 0 0.5px var(--ui-clpc-hairline);
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: transform 140ms var(--ui-clpc-ease), box-shadow 140ms ease;
}
.ui-clpc__preset:hover { transform: scale(1.1); }
.ui-clpc__preset[aria-checked="true"] { box-shadow: inset 0 0 0 0.5px var(--ui-clpc-hairline), 0 0 0 2px var(--ui-clpc-overlay), 0 0 0 3.5px var(--ui-clpc-p); }
.ui-clpc__preset:focus-visible { outline: 2px solid var(--ui-clpc-focus); outline-offset: 2px; }

@keyframes ui-clpc-in { from { opacity: 0; transform: scale(0.96) translateY(-4px); } }
@keyframes ui-clpc-in-up { from { opacity: 0; transform: scale(0.96) translateY(4px); } }

/* Touch screens: a bigger button, thumbs and swatches, and 16px in the field so iOS doesn't zoom in */
@media (pointer: coarse) {
  .ui-clpc { --h: 36px; }
  .ui-clpc[data-size="sm"] { --h: 32px; }
  .ui-clpc__area { height: 168px; }
  .ui-clpc__slider { height: 14px; }
  .ui-clpc__knob { left: calc(7px + (100% - 14px) * var(--p)); width: 20px; height: 20px; margin: -10px 0 0 -10px; }
  .ui-clpc__thumb { width: 16px; height: 16px; margin: -8px 0 0 -8px; }
  .ui-clpc__panel { gap: 14px; }
  .ui-clpc__hex, .ui-clpc__preview { height: 36px; }
  .ui-clpc__preview { width: 36px; }
  .ui-clpc__input { font-size: 16px; }
  .ui-clpc__presets { gap: 10px; }
  .ui-clpc__preset { width: 28px; height: 28px; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-clpc__pop { animation-duration: 1ms; }
  .ui-clpc__preset { transition: none; }
  .ui-clpc__preset:hover { transform: none; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-clpc {
  --ui-clpc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-clpc-strong: var(--aui-ink, #ffffff);
  --ui-clpc-muted: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-clpc-surface: var(--aui-surface, #1f1f22);
  --ui-clpc-overlay: var(--aui-overlay, var(--aui-surface, #1b1b1e));
  --ui-clpc-hover: rgba(255, 255, 255, 0.06);
  --ui-clpc-hairline: rgba(255, 255, 255, 0.14);
  --ui-clpc-shadow: 0 0 0 0.5px var(--aui-border, rgba(255, 255, 255, 0.14)), 0 1px 2px rgba(0, 0, 0, 0.4);
  --ui-clpc-shadow-hover: 0 0 0 0.5px var(--aui-border-strong, rgba(255, 255, 255, 0.24)), 0 1px 2px rgba(0, 0, 0, 0.4);
  --ui-clpc-edge-focus: 0 0 0 1px var(--aui-border-strong, rgba(255, 255, 255, 0.34));
  --ui-clpc-danger-edge: rgba(255, 99, 105, 0.8);
  --ui-clpc-pop-shadow: var(--aui-shadow-popover, 0 0 0 0.5px var(--aui-border-strong, rgba(255, 255, 255, 0.14)), 0 12px 32px -8px rgba(0, 0, 0, 0.6));
  --ui-clpc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
  color-scheme: dark;
}
`
);
export {
  ColorPicker,
  ColorPickerPanel
};
