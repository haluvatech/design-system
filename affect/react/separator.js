"use client";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
function Separator({ orientation = "horizontal", decorative = true, label, className, ...rest }) {
  const vertical = orientation === "vertical";
  const hasLabel = !vertical && label != null && label !== false && label !== "";
  const name = hasLabel && (typeof label === "string" || typeof label === "number") ? String(label) : void 0;
  const a11y = decorative ? (
    // A decorative line with a label: the label stays readable as plain text, only the lines are hidden
    hasLabel ? {} : { role: "none" }
  ) : {
    role: "separator",
    "aria-orientation": vertical ? "vertical" : void 0,
    "aria-label": name
  };
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "ui-separator-clean", precedence: "default", children: css }),
    /* @__PURE__ */ jsx(
      "div",
      {
        className: ["ui-sepc", className].filter(Boolean).join(" "),
        "data-orientation": vertical ? "vertical" : "horizontal",
        "data-label": hasLabel ? "" : void 0,
        ...a11y,
        ...rest,
        children: hasLabel && /* @__PURE__ */ jsxs(Fragment, { children: [
          /* @__PURE__ */ jsx("span", { className: "ui-sepc__line", "aria-hidden": "true" }),
          /* @__PURE__ */ jsx("span", { className: "ui-sepc__label", children: label }),
          /* @__PURE__ */ jsx("span", { className: "ui-sepc__line", "aria-hidden": "true" })
        ] })
      }
    )
  ] });
}
const css = (
  /* css */
  `
/* Colors as variables \u2013 override them on .ui-sepc (see Theming in the docs) */
.ui-sepc {
  --ui-sepc-line: var(--aui-border, rgba(0, 0, 0, 0.06));
  --ui-sepc-text: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-sepc-weight: 0.5px;
  flex: none;
  box-sizing: border-box;
}

/* A line across: a border, so it stays one crisp device pixel on any screen */
.ui-sepc[data-orientation="horizontal"]:not([data-label]) {
  width: 100%;
  height: 0;
  border-top: var(--ui-sepc-weight) solid var(--ui-sepc-line);
}

/* Upright between tools: 16px high, centred in its row \u2013 set height to change it */
.ui-sepc[data-orientation="vertical"] {
  display: inline-block;
  align-self: center;
  width: 0;
  vertical-align: middle;
  height: 16px;
  border-inline-start: var(--ui-sepc-weight) solid var(--ui-sepc-line);
}

/* With a label: line \xB7 word \xB7 line, the word in the middle */
.ui-sepc[data-label] {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  min-width: 0;
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 12px;
  line-height: 16px;
  color: var(--ui-sepc-text);
  -webkit-font-smoothing: antialiased;
}
.ui-sepc__line {
  flex: 1 1 0;
  min-width: 12px;
  height: 0;
  border-top: var(--ui-sepc-weight) solid var(--ui-sepc-line);
}
/* A long label wraps inside the middle rather than pushing the lines out */
.ui-sepc__label {
  flex: 0 1 auto;
  min-width: 0;
  max-width: 80%;
  text-align: center;
  overflow-wrap: anywhere;
}

/* Windows high contrast: the line keeps a system color */
@media (forced-colors: active) {
  .ui-sepc { --ui-sepc-line: CanvasText; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-sepc {
  --ui-sepc-line: var(--aui-border, rgba(255, 255, 255, 0.08));
  --ui-sepc-text: var(--aui-muted, rgba(255, 255, 255, 0.45));
}
`
);
export {
  Separator
};
