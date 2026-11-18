"use client";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
function Spinner({ size = 14, label, className, ...rest }) {
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "ui-spinner-clean", precedence: "default", children: css }),
    /* @__PURE__ */ jsxs(
      "svg",
      {
        ...rest,
        className: ["ui-spnc", className].filter(Boolean).join(" "),
        viewBox: "0 0 16 16",
        width: size,
        height: size,
        ...label ? { role: "status", "aria-label": label } : { "aria-hidden": true },
        children: [
          /* @__PURE__ */ jsx("circle", { cx: "8", cy: "8", r: "6", fill: "none", stroke: "currentColor", strokeOpacity: "0.18", strokeWidth: "1.8" }),
          /* @__PURE__ */ jsx("path", { d: "M8 2a6 6 0 0 1 6 6", fill: "none", stroke: "currentColor", strokeWidth: "1.8", strokeLinecap: "round" })
        ]
      }
    )
  ] });
}
const css = (
  /* css */
  `
/* One turn every --ui-spnc-speed \u2013 override it on .ui-spnc (see Theming in the docs) */
.ui-spnc {
  --ui-spnc-speed: 800ms;
  display: inline-block;
  flex: none;
  vertical-align: middle;
  animation: ui-spnc-turn var(--ui-spnc-speed) linear infinite;
}
@keyframes ui-spnc-turn { to { rotate: 360deg; } }

/* Reduced motion: it still turns \u2013 it is the only sign that work goes on \u2013 but slowly */
@media (prefers-reduced-motion: reduce) {
  .ui-spnc { --ui-spnc-speed: 2400ms; }
}
`
);
export {
  Spinner
};
