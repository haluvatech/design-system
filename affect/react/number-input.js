"use client";
import { jsx, jsxs } from "react/jsx-runtime";
import { useEffect, useId, useMemo, useRef, useState } from "react";
function NumberInput({
  value,
  defaultValue = null,
  onValueChange,
  min,
  max,
  step = 1,
  largeStep,
  unit,
  prefix,
  locale,
  formatOptions,
  label,
  hint,
  error,
  optional = false,
  size = "md",
  className,
  inputClassName,
  id,
  name,
  form,
  disabled,
  readOnly,
  placeholder,
  onKeyDown,
  onBlur,
  ref,
  "aria-describedby": describedBy,
  ...rest
}) {
  const autoId = useId();
  const inputId = id ?? `${autoId}-input`;
  const messageId = `${autoId}-message`;
  const input = useRef(null);
  const [own, setOwn] = useState(defaultValue);
  const controlled = value !== void 0;
  const current = controlled ? value : own;
  const num = current != null && Number.isFinite(current) ? current : null;
  const [draft, setDraft] = useState(null);
  const stepSize = step > 0 && Number.isFinite(step) ? step : 1;
  const bigStep = largeStep && largeStep > 0 ? largeStep : stepSize * 10;
  const lo = min ?? -Infinity;
  const hi = max ?? Infinity;
  const fmt = useMemo(() => {
    try {
      return new Intl.NumberFormat(locale, formatOptions);
    } catch {
      return new Intl.NumberFormat(void 0, formatOptions);
    }
  }, [locale, formatOptions]);
  const percent = formatOptions?.style === "percent";
  const marks = useMemo(() => separators(fmt), [fmt]);
  const shown = draft ?? (num === null ? "" : fmt.format(num));
  const invalid = Boolean(error) || rest["aria-invalid"] === true || rest["aria-invalid"] === "true";
  const message = shows(error) ? error : shows(hint) ? hint : null;
  const scale = SIZES.includes(size) ? size : "md";
  const fallbackName = label == null && !rest["aria-label"] && !rest["aria-labelledby"] && typeof placeholder === "string" ? placeholder : void 0;
  const clamp = (v) => Math.min(hi, Math.max(lo, v));
  const set = (next) => {
    if (!controlled) setOwn(next);
    if (next !== num) onValueChange?.(next);
  };
  const read = (text) => {
    let t = text.replace(/[\s  ]/g, "");
    if (t === "") return null;
    if (marks.group) t = t.split(marks.group).join("");
    if (marks.decimal !== ".") t = t.split(marks.decimal).join(".");
    const negative = /^[-−]|[-−]$|^\(.*\)$/.test(t);
    t = t.replace(/[^\d.]/g, "");
    if (t === "" || t === "." || (t.match(/\./g)?.length ?? 0) > 1) return NaN;
    const n = Number(t) * (negative ? -1 : 1);
    return percent ? n / 100 : n;
  };
  const commit = () => {
    if (draft === null) return;
    const parsed = read(draft);
    setDraft(null);
    if (parsed === null) return set(null);
    if (!Number.isFinite(parsed)) return;
    set(clamp(round(parsed, stepSize)));
  };
  const nudge = (dir, by = stepSize) => {
    if (disabled || readOnly) return;
    const typed = draft !== null ? read(draft) : num;
    const base = typed !== null && Number.isFinite(typed) ? typed : null;
    const origin = Number.isFinite(lo) ? lo : 0;
    let next;
    if (base === null) next = clamp(Number.isFinite(lo) ? lo : 0);
    else if (by !== stepSize) next = clamp(round(origin + Math.round((base + dir * by - origin) / stepSize) * stepSize, stepSize));
    else {
      const k = (base - origin) / by;
      const snapped = dir > 0 ? Math.floor(k + 1e-9) + 1 : Math.ceil(k - 1e-9) - 1;
      next = clamp(round(origin + snapped * by, by));
    }
    setDraft(null);
    if (next === base) {
      if (draft !== null) set(next);
      return;
    }
    set(next);
    roll(input.current, dir);
  };
  const atMin = num !== null && num <= lo;
  const atMax = num !== null && num >= hi;
  const hold = useRef(null);
  const stop = () => {
    if (hold.current) window.clearTimeout(hold.current.timer);
    hold.current = null;
  };
  const nudgeRef = useRef(nudge);
  nudgeRef.current = nudge;
  const press = (dir) => {
    stop();
    nudgeRef.current(dir);
    const tick = (delay) => {
      hold.current = {
        dir,
        timer: window.setTimeout(() => {
          nudgeRef.current(dir);
          tick(delay >= 400 ? 120 : Math.max(40, delay * 0.9));
        }, delay)
      };
    };
    tick(400);
  };
  useEffect(() => stop, []);
  useEffect(() => {
    if (hold.current && (hold.current.dir > 0 && atMax || hold.current.dir < 0 && atMin)) stop();
  }, [atMax, atMin]);
  const unitText = typeof unit === "string" ? unit : "";
  const valueText = num === null ? void 0 : `${typeof prefix === "string" ? prefix : ""}${fmt.format(num)}${unitText ? ` ${unitText}` : ""}`;
  const stepper = (dir) => {
    const blocked = disabled || readOnly || (dir > 0 ? atMax : atMin);
    return /* @__PURE__ */ jsx(
      "button",
      {
        type: "button",
        className: "ui-nmic__step",
        tabIndex: -1,
        "aria-label": dir > 0 ? "Increase" : "Decrease",
        "aria-controls": inputId,
        "aria-disabled": blocked || void 0,
        disabled,
        onPointerDown: (e) => {
          if (e.button !== 0) return;
          e.preventDefault();
          if (!blocked) press(dir);
        },
        onPointerUp: stop,
        onPointerLeave: stop,
        onPointerCancel: stop,
        onContextMenu: (e) => e.preventDefault(),
        onClick: (e) => {
          if (e.detail === 0 && !blocked) nudge(dir);
        },
        children: dir > 0 ? /* @__PURE__ */ jsx(PlusIcon, {}) : /* @__PURE__ */ jsx(MinusIcon, {})
      }
    );
  };
  return /* @__PURE__ */ jsxs(
    "div",
    {
      className: ["ui-nmic", className].filter(Boolean).join(" "),
      "data-size": scale,
      "data-invalid": invalid || void 0,
      "data-disabled": disabled || void 0,
      "data-readonly": readOnly || void 0,
      children: [
        /* @__PURE__ */ jsx("style", { href: "ui-number-input-clean", precedence: "default", children: css }),
        label != null && /* @__PURE__ */ jsxs("div", { className: "ui-nmic__head", children: [
          /* @__PURE__ */ jsx("label", { className: "ui-nmic__label", htmlFor: inputId, children: label }),
          optional && /* @__PURE__ */ jsx("span", { className: "ui-nmic__optional", children: "Optional" })
        ] }),
        /* @__PURE__ */ jsxs(
          "div",
          {
            className: "ui-nmic__box",
            onPointerDown: (e) => {
              if (e.target === input.current || e.target.closest("button")) return;
              e.preventDefault();
              input.current?.focus();
            },
            children: [
              prefix != null && /* @__PURE__ */ jsx("span", { className: "ui-nmic__affix", "data-side": "start", children: prefix }),
              /* @__PURE__ */ jsx(
                "input",
                {
                  ...rest,
                  ref: (el) => {
                    input.current = el;
                    if (typeof ref === "function") ref(el);
                    else if (ref) ref.current = el;
                  },
                  id: inputId,
                  className: ["ui-nmic__input", inputClassName].filter(Boolean).join(" "),
                  type: "text",
                  inputMode: lo < 0 ? "text" : !Number.isInteger(stepSize) || marks.decimals || percent ? "decimal" : "numeric",
                  role: "spinbutton",
                  autoComplete: "off",
                  autoCorrect: "off",
                  spellCheck: false,
                  value: shown,
                  placeholder,
                  disabled,
                  readOnly,
                  form,
                  "aria-label": rest["aria-label"] ?? fallbackName,
                  "aria-valuenow": num ?? void 0,
                  "aria-valuemin": Number.isFinite(lo) ? lo : void 0,
                  "aria-valuemax": Number.isFinite(hi) ? hi : void 0,
                  "aria-valuetext": valueText,
                  "aria-invalid": invalid || void 0,
                  "aria-describedby": [describedBy, message ? messageId : null].filter(Boolean).join(" ") || void 0,
                  style: { width: `calc(${Math.max(2, (shown || placeholder || "").length)}ch + 2px)`, ...rest.style },
                  onChange: (e) => setDraft(e.target.value.replace(ALLOWED, "")),
                  onBlur: (e) => {
                    commit();
                    onBlur?.(e);
                  },
                  onKeyDown: (e) => {
                    onKeyDown?.(e);
                    if (e.defaultPrevented || e.nativeEvent.isComposing) return;
                    const keys = {
                      ArrowUp: () => nudge(1),
                      ArrowDown: () => nudge(-1),
                      PageUp: () => nudge(1, bigStep),
                      PageDown: () => nudge(-1, bigStep),
                      Enter: () => commit(),
                      Escape: () => setDraft(null)
                    };
                    if (Number.isFinite(lo)) keys.Home = () => (setDraft(null), set(lo), roll(input.current, -1));
                    if (Number.isFinite(hi)) keys.End = () => (setDraft(null), set(hi), roll(input.current, 1));
                    const run = keys[e.key];
                    if (!run || readOnly) return;
                    if (e.key === "Escape" && draft === null) return;
                    if (e.key !== "Enter") e.preventDefault();
                    run();
                  }
                }
              ),
              unit != null && /* @__PURE__ */ jsx("span", { className: "ui-nmic__affix", "data-side": "end", children: unit }),
              /* @__PURE__ */ jsxs("span", { className: "ui-nmic__steps", children: [
                stepper(-1),
                stepper(1)
              ] })
            ]
          }
        ),
        name && /* @__PURE__ */ jsx("input", { type: "hidden", name, form, value: num ?? "", disabled }),
        message && /* @__PURE__ */ jsx("p", { className: "ui-nmic__message", id: messageId, dir: "auto", "aria-live": shows(error) ? "polite" : void 0, children: message }, shows(error) ? "error" : "hint")
      ]
    }
  );
}
const SIZES = ["sm", "md", "lg"];
const ALLOWED = /[^\d.,'’\s  \-−%]/g;
const shows = (v) => v != null && typeof v !== "boolean" && v !== "";
function separators(fmt) {
  const parts = fmt.formatToParts(-12345.6789);
  return {
    group: parts.find((p) => p.type === "group")?.value ?? "",
    decimal: parts.find((p) => p.type === "decimal")?.value ?? ".",
    // Shown with decimals on purpose (minimumFractionDigits), so a decimal key is needed
    decimals: (fmt.resolvedOptions().minimumFractionDigits ?? 0) > 0
  };
}
function round(v, step) {
  const places = Math.max(10, (String(step).split(".")[1] ?? "").length);
  return Number(v.toFixed(Math.min(places, 15)));
}
function roll(el, dir) {
  if (!el || typeof el.animate !== "function") return;
  if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
  el.animate(
    [
      { transform: `translateY(${dir * 5}px)`, opacity: 0.35, filter: "blur(1.5px)" },
      { transform: "none", opacity: 1, filter: "none" }
    ],
    { duration: 220, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }
  );
}
function MinusIcon() {
  return /* @__PURE__ */ jsx("svg", { viewBox: "0 0 24 24", width: "16", height: "16", fill: "none", stroke: "currentColor", strokeWidth: "1.8", strokeLinecap: "round", "aria-hidden": "true", children: /* @__PURE__ */ jsx("path", { d: "M20 12H4" }) });
}
function PlusIcon() {
  return /* @__PURE__ */ jsx("svg", { viewBox: "0 0 24 24", width: "16", height: "16", fill: "none", stroke: "currentColor", strokeWidth: "1.8", strokeLinecap: "round", "aria-hidden": "true", children: /* @__PURE__ */ jsx("path", { d: "M12 4v16M20 12H4" }) });
}
const css = (
  /* css */
  `
/* Colors and motion as variables \u2013 override them on .ui-nmic (see Theming in the docs) */
.ui-nmic {
  --ui-nmic-title: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-nmic-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-nmic-subtle: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-nmic-faint: var(--aui-placeholder, rgba(0, 0, 0, 0.3));
  --ui-nmic-icon: var(--aui-muted, rgba(0, 0, 0, 0.447));
  --ui-nmic-surface: var(--aui-surface, #ffffff);
  --ui-nmic-wash: rgba(0, 0, 0, 0.04);
  --ui-nmic-press: rgba(0, 0, 0, 0.07);
  --ui-nmic-readonly: rgba(0, 0, 0, 0.02);
  --ui-nmic-shadow: 0 0 0 0.5px var(--aui-border, rgba(0, 0, 0, 0.08)), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-nmic-shadow-hover: 0 0 0 0.5px var(--aui-border-strong, rgba(0, 0, 0, 0.13)), 0 1px 1px -1px rgba(0, 0, 0, 0.12), 0 1px 2px 0 rgba(0, 0, 0, 0.06);
  --ui-nmic-shadow-focus: 0 0 0 1px var(--aui-border-strong, rgba(0, 0, 0, 0.28)), 0 1px 2px 0 rgba(0, 0, 0, 0.06);
  --ui-nmic-danger: var(--aui-danger, #c4320a);
  --ui-nmic-danger-edge: color-mix(in srgb, var(--aui-red, #f04438) 55%, transparent);
  --ui-nmic-danger-edge-focus: rgba(229, 72, 77, 0.8);
  --ui-nmic-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-nmic-ease: cubic-bezier(0.22, 1, 0.36, 1);

  --h: 32px;
  --px: 10px;
  --fs: 13px;
  --radius: var(--aui-radius, 7px);

  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  color: var(--ui-nmic-ink);
  -webkit-font-smoothing: antialiased;
}
.ui-nmic[data-size="sm"] { --h: 28px; --px: 8px; --radius: calc(var(--aui-radius, 7px) - 1px); }
.ui-nmic[data-size="lg"] { --h: 36px; --px: 12px; --fs: 14px; --radius: calc(var(--aui-radius, 7px) + 1px); }
/* Touch screens: a comfortable tap height, and 16px text so iOS doesn't zoom in on focus */
@media (pointer: coarse) {
  .ui-nmic { --fs: 16px; }
  .ui-nmic[data-size="sm"] { --h: 36px; }
  .ui-nmic[data-size="md"] { --h: 40px; }
  .ui-nmic[data-size="lg"] { --h: 44px; }
}

.ui-nmic__head { display: flex; align-items: baseline; gap: 6px; min-width: 0; }
.ui-nmic__label { min-width: 0; font-weight: 500; color: var(--ui-nmic-title); overflow-wrap: anywhere; cursor: default; }
.ui-nmic__optional { flex: none; font-size: 12px; line-height: 16px; color: var(--ui-nmic-subtle); }

/* The box: white, a hairline shadow as its edge; hover and focus only make that edge firmer \u2013 no ring */
.ui-nmic__box {
  display: flex;
  align-items: center;
  gap: 4px;
  box-sizing: border-box;
  height: var(--h);
  min-width: 0;
  padding-inline: var(--px) 4px;
  border-radius: var(--radius);
  background: var(--ui-nmic-surface);
  box-shadow: var(--ui-nmic-shadow);
  cursor: text;
  transition: box-shadow 140ms ease, background-color 140ms ease;
}
.ui-nmic__box:hover { box-shadow: var(--ui-nmic-shadow-hover); }
.ui-nmic__box:has(.ui-nmic__input:focus) { box-shadow: var(--ui-nmic-shadow-focus); }
.ui-nmic[data-invalid] .ui-nmic__box { box-shadow: 0 0 0 1px var(--ui-nmic-danger-edge), 0 1px 2px 0 rgba(0, 0, 0, 0.05); }
.ui-nmic[data-invalid] .ui-nmic__box:has(.ui-nmic__input:focus) { box-shadow: 0 0 0 1px var(--ui-nmic-danger-edge-focus), 0 1px 2px 0 rgba(0, 0, 0, 0.05); }
.ui-nmic[data-readonly] .ui-nmic__box { background: var(--ui-nmic-readonly); box-shadow: 0 0 0 0.5px rgba(0, 0, 0, 0.08); cursor: default; }
.ui-nmic[data-disabled] .ui-nmic__box { background: var(--ui-nmic-readonly); box-shadow: 0 0 0 0.5px rgba(0, 0, 0, 0.06); cursor: not-allowed; }
.ui-nmic[data-disabled] { opacity: 0.55; }

/* The value: as wide as its text (set inline), so the unit follows it; it shrinks before the buttons do */
.ui-nmic__input {
  flex: 0 1 auto;
  min-width: 2ch;
  max-width: 100%;
  height: 100%;
  margin: 0;
  padding: 0;
  border: 0;
  outline: 0;
  background: transparent;
  font: inherit;
  font-size: var(--fs);
  font-variant-numeric: tabular-nums;
  color: var(--ui-nmic-ink);
  text-overflow: ellipsis;
  -webkit-appearance: none;
  appearance: none;
}
.ui-nmic__input::placeholder { color: var(--ui-nmic-faint); opacity: 1; }
.ui-nmic__input:disabled { cursor: not-allowed; }

/* Prefix and unit: quiet text right against the value */
.ui-nmic__affix {
  display: inline-flex;
  flex: 0 1 auto;
  align-items: center;
  min-width: 0;
  max-width: 40%;
  font-size: var(--fs);
  color: var(--ui-nmic-subtle);
  white-space: nowrap;
  user-select: none;
  overflow: hidden;
  text-overflow: ellipsis;
}
.ui-nmic__affix[data-side="start"] { margin-inline-end: -2px; }
.ui-nmic__affix > svg { display: block; width: 16px; height: 16px; flex: none; color: var(--ui-nmic-icon); }

/* \u2212 and +: two small ghost buttons at the end */
.ui-nmic__steps { display: flex; flex: none; gap: 2px; margin-inline-start: auto; padding-inline-start: 4px; }
.ui-nmic__step {
  display: grid;
  place-items: center;
  position: relative;
  width: calc(var(--h) - 8px);
  height: calc(var(--h) - 8px);
  max-width: 26px;
  max-height: 26px;
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: calc(var(--radius) - 3px);
  background: transparent;
  color: var(--ui-nmic-icon);
  cursor: pointer;
  touch-action: manipulation;
  user-select: none;
  -webkit-user-select: none;
  -webkit-tap-highlight-color: transparent;
  transition: background-color 140ms ease, color 140ms ease;
}
.ui-nmic__step:hover:not([aria-disabled]):not(:disabled) { background: var(--ui-nmic-wash); color: var(--ui-nmic-ink); }
.ui-nmic__step:active:not([aria-disabled]):not(:disabled) { background: var(--ui-nmic-press); }
.ui-nmic__step:focus-visible { outline: 2px solid var(--ui-nmic-focus); outline-offset: -2px; }
.ui-nmic__step[aria-disabled], .ui-nmic__step:disabled { opacity: 0.35; cursor: default; }
.ui-nmic__step svg { display: block; transition: transform 120ms var(--ui-nmic-ease); }
.ui-nmic__step:active:not([aria-disabled]):not(:disabled) svg { transform: scale(0.86); }
.ui-nmic[data-readonly] .ui-nmic__steps { display: none; }
/* Touch screens: bigger buttons and a hit area that reaches past them */
@media (pointer: coarse) {
  .ui-nmic__step { width: 32px; height: 32px; max-width: none; max-height: none; }
  .ui-nmic__step::before { content: ""; position: absolute; inset: -4px 0; }
}

/* Under the field: the hint, or the error in its place */
.ui-nmic__message {
  margin: 0;
  font-size: 12px;
  line-height: 16px;
  color: var(--ui-nmic-subtle);
  overflow-wrap: anywhere;
  animation: ui-nmic-message 260ms var(--ui-nmic-ease);
}
.ui-nmic[data-invalid] .ui-nmic__message { color: var(--ui-nmic-danger); }

@keyframes ui-nmic-message {
  from { opacity: 0; transform: translateY(-3px); filter: blur(2px); }
}

@media (prefers-reduced-motion: reduce) {
  .ui-nmic * { animation-duration: 1ms !important; transition-duration: 1ms !important; }
  .ui-nmic__box { transition-duration: 1ms; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-nmic {
  --ui-nmic-title: var(--aui-ink, rgba(255, 255, 255, 0.92));
  --ui-nmic-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-nmic-subtle: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-nmic-faint: var(--aui-placeholder, rgba(255, 255, 255, 0.3));
  --ui-nmic-icon: var(--aui-muted, rgba(255, 255, 255, 0.5));
  --ui-nmic-surface: var(--aui-surface, #1c1c1e);
  --ui-nmic-wash: rgba(255, 255, 255, 0.07);
  --ui-nmic-press: rgba(255, 255, 255, 0.11);
  --ui-nmic-readonly: rgba(255, 255, 255, 0.03);
  --ui-nmic-shadow: 0 0 0 0.5px var(--aui-border, rgba(255, 255, 255, 0.14)), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-nmic-shadow-hover: 0 0 0 0.5px var(--aui-border-strong, rgba(255, 255, 255, 0.2)), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-nmic-shadow-focus: 0 0 0 1px var(--aui-border-strong, rgba(255, 255, 255, 0.3)), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-nmic-danger: var(--aui-danger, #ff8a7a);
  --ui-nmic-danger-edge: color-mix(in srgb, var(--aui-red, #ff6b5f) 50%, transparent);
  --ui-nmic-danger-edge-focus: rgba(255, 99, 105, 0.75);
  --ui-nmic-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
:where(.dark, [data-theme="dark"]) .ui-nmic[data-readonly] .ui-nmic__box,
:where(.dark, [data-theme="dark"]) .ui-nmic[data-disabled] .ui-nmic__box { box-shadow: 0 0 0 0.5px rgba(255, 255, 255, 0.12); }
`
);
export {
  NumberInput
};
