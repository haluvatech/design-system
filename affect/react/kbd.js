"use client";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { useSyncExternalStore } from "react";
function Kbd({ keys, size = "sm", platform, className, children, ...rest }) {
  const detected = usePlatform();
  const os = platform === "mac" || platform === "other" ? platform : detected;
  const list = keys == null ? [] : (typeof keys === "string" ? [keys] : [...keys]).filter((k) => typeof k === "string" && k.trim() !== "");
  const parts = list.map((k) => describe(k, os));
  if (!parts.length && (children == null || children === false || children === "")) return null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "ui-kbd-clean", precedence: "default", children: css }),
    /* @__PURE__ */ jsx(
      "kbd",
      {
        className: ["ui-kbdc", className].filter(Boolean).join(" "),
        "data-size": size === "md" ? "md" : "sm",
        "data-os": os,
        ...rest,
        children: parts.length ? /* @__PURE__ */ jsxs(Fragment, { children: [
          /* @__PURE__ */ jsx("span", { className: "ui-kbdc__keys", "aria-hidden": "true", children: parts.map((p, i) => /* @__PURE__ */ jsx("span", { className: "ui-kbdc__key", "data-glyph": p.glyph ? "" : void 0, children: p.label }, i)) }),
          /* @__PURE__ */ jsx("span", { className: "ui-kbdc__sr", children: parts.map((p) => p.spoken).join(" ") })
        ] }) : children
      }
    )
  ] });
}
const NAMED = {
  mod: { mac: "\u2318", other: "Ctrl", spoken: ["Command", "Control"], glyph: true },
  cmd: { mac: "\u2318", other: "\u2318", spoken: ["Command", "Command"], glyph: true },
  ctrl: { mac: "\u2303", other: "Ctrl", spoken: ["Control", "Control"], glyph: true },
  alt: { mac: "\u2325", other: "Alt", spoken: ["Option", "Alt"], glyph: true },
  shift: { mac: "\u21E7", other: "Shift", spoken: ["Shift", "Shift"], glyph: true },
  enter: { mac: "\u21B5", other: "Enter", spoken: ["Return", "Enter"], glyph: true },
  esc: { mac: "Esc", other: "Esc", spoken: ["Escape", "Escape"] },
  tab: { mac: "Tab", other: "Tab", spoken: ["Tab", "Tab"] },
  space: { mac: "Space", other: "Space", spoken: ["Space", "Space"] },
  backspace: { mac: "\u232B", other: "Backspace", spoken: ["Delete", "Backspace"], glyph: true },
  delete: { mac: "\u2326", other: "Del", spoken: ["Forward delete", "Delete"], glyph: true },
  up: { mac: "\u2191", other: "\u2191", spoken: ["Up arrow", "Up arrow"], glyph: true },
  down: { mac: "\u2193", other: "\u2193", spoken: ["Down arrow", "Down arrow"], glyph: true },
  left: { mac: "\u2190", other: "\u2190", spoken: ["Left arrow", "Left arrow"], glyph: true },
  right: { mac: "\u2192", other: "\u2192", spoken: ["Right arrow", "Right arrow"], glyph: true },
  pageup: { mac: "PgUp", other: "PgUp", spoken: ["Page up", "Page up"] },
  pagedown: { mac: "PgDn", other: "PgDn", spoken: ["Page down", "Page down"] },
  home: { mac: "Home", other: "Home", spoken: ["Home", "Home"] },
  end: { mac: "End", other: "End", spoken: ["End", "End"] }
};
const ALIAS = {
  command: "cmd",
  meta: "cmd",
  "\u2318": "cmd",
  control: "ctrl",
  option: "alt",
  opt: "alt",
  return: "enter",
  escape: "esc",
  del: "delete",
  arrowup: "up",
  arrowdown: "down",
  arrowleft: "left",
  arrowright: "right",
  pgup: "pageup",
  pgdn: "pagedown"
};
const SPOKEN = {
  ".": "Period",
  ",": "Comma",
  "/": "Slash",
  "\\": "Backslash",
  "?": "Question mark",
  "[": "Left bracket",
  "]": "Right bracket",
  "-": "Minus",
  "+": "Plus",
  "=": "Equals",
  ";": "Semicolon",
  "'": "Quote",
  "`": "Backtick"
};
const describe = (raw, os) => {
  const key = raw.trim();
  const id = ALIAS[key.toLowerCase()] ?? key.toLowerCase();
  const named = NAMED[id];
  if (named) {
    const mac = os === "mac";
    const label2 = mac ? named.mac : named.other;
    return { label: label2, spoken: named.spoken[mac ? 0 : 1], glyph: !!named.glyph && label2.length === 1 };
  }
  const label = key.length === 1 ? key.toUpperCase() : key;
  return { label, spoken: SPOKEN[key] ?? label, glyph: false };
};
const noop = () => () => {
};
const isMac = () => {
  if (typeof navigator === "undefined") return false;
  const nav = navigator;
  return /mac|iphone|ipad|ipod/i.test(nav.userAgentData?.platform || nav.platform || nav.userAgent || "");
};
const usePlatform = () => useSyncExternalStore(noop, isMac, () => false) ? "mac" : "other";
const css = (
  /* css */
  `
/* Colors as variables \u2013 override them on .ui-kbdc (see Theming in the docs). The chip takes its tint from the text
   around it, so it reads on white, in dark mode and on a dark button alike */
.ui-kbdc {
  --ui-kbdc-bg: color-mix(in srgb, currentColor 7%, transparent);
  --ui-kbdc-edge: color-mix(in srgb, currentColor 6%, transparent);
  --h: 16px;
  --pad: 4px;

  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  min-width: var(--h);
  height: var(--h);
  margin: 0;
  padding: 0 var(--pad);
  border-radius: calc(var(--aui-radius-sm, 5px) - 1px);
  background: var(--ui-kbdc-bg);
  box-shadow: inset 0 0 0 0.5px var(--ui-kbdc-edge);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 10.5px;
  font-weight: 500;
  font-style: normal;
  line-height: 1;
  letter-spacing: 0.02em;
  white-space: nowrap;
  vertical-align: middle;
  font-variant-numeric: tabular-nums;
  -webkit-font-smoothing: antialiased;
  user-select: none;
}
.ui-kbdc[data-size="md"] {
  --h: 20px;
  --pad: 5px;
  border-radius: var(--aui-radius-sm, 5px);
  font-size: 12px;
}

/* A combo sits in one chip: \u2318K close together, "Ctrl K" with a small space \u2013 left to right even in RTL text, like
   the keys are pressed */
.ui-kbdc__keys {
  display: inline-flex;
  align-items: center;
  gap: 1px;
  direction: ltr;
  unicode-bidi: isolate;
}
.ui-kbdc[data-os="other"] .ui-kbdc__keys { gap: 3px; }
/* \u2318 \u21E7 \u2325 and arrows look small next to letters in most fonts \u2013 a touch larger */
.ui-kbdc__key[data-glyph] { font-size: 1.1em; }

/* Read by screen readers, not drawn */
.ui-kbdc__sr {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
  border: 0;
}
.ui-kbdc:has(.ui-kbdc__sr) { position: relative; }

/* Windows high contrast: the tint is dropped, an edge keeps the chip visible */
@media (forced-colors: active) {
  .ui-kbdc { border: 1px solid CanvasText; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> \u2013 the tint follows the light text */
:where(.dark, [data-theme="dark"]) .ui-kbdc {
  --ui-kbdc-bg: color-mix(in srgb, currentColor 10%, transparent);
  --ui-kbdc-edge: color-mix(in srgb, currentColor 8%, transparent);
}
`
);
export {
  Kbd
};
