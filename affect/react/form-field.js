"use client";
import { jsx, jsxs } from "react/jsx-runtime";
import { cloneElement, isValidElement, useId } from "react";
function FormField({
  label,
  hint,
  error,
  required = false,
  optional = false,
  counter,
  disabled = false,
  htmlFor,
  className,
  children,
  ...rest
}) {
  const autoId = useId();
  const child = typeof children === "function" ? null : isValidElement(children) ? children : null;
  const childProps = child?.props ?? {};
  const controlId = typeof childProps.id === "string" && childProps.id || htmlFor || `${autoId}-control`;
  const labelId = `${autoId}-label`;
  const messageId = `${autoId}-message`;
  const counterId = `${autoId}-count`;
  const invalid = Boolean(error);
  const message = shows(error) ? error : shows(hint) ? hint : null;
  const hasCounter = shows(counter);
  const describedBy = [typeof childProps["aria-describedby"] === "string" ? childProps["aria-describedby"] : null, message ? messageId : null, hasCounter ? counterId : null].filter(Boolean).join(" ") || void 0;
  const control = {
    id: controlId,
    "aria-describedby": describedBy,
    "aria-invalid": invalid || void 0,
    "aria-required": required || void 0,
    labelId,
    disabled: disabled || void 0
  };
  let body = null;
  if (typeof children === "function") body = children(control);
  else if (child) {
    const tag = typeof child.type === "string" ? child.type : null;
    const native = tag !== null && NATIVE.includes(tag);
    const named = childProps["aria-label"] != null || childProps["aria-labelledby"] != null;
    body = cloneElement(child, {
      id: controlId,
      "aria-describedby": describedBy,
      "aria-invalid": invalid || childProps["aria-invalid"] || void 0,
      "aria-required": required || childProps["aria-required"] || void 0,
      // A native control also gets required, so the browser checks it on submit
      ...native && required ? { required: true } : null,
      // A <div role="radiogroup"> and the like can't be named by a <label> – point at it instead
      ...tag !== null && !native && !named && label != null ? { "aria-labelledby": labelId } : null,
      ...disabled ? { disabled: true } : null
    });
  }
  return /* @__PURE__ */ jsxs(
    "div",
    {
      ...rest,
      className: ["ui-fldc", className].filter(Boolean).join(" "),
      "data-invalid": invalid || void 0,
      "data-disabled": disabled || void 0,
      children: [
        /* @__PURE__ */ jsx("style", { href: "ui-form-field-clean", precedence: "default", children: css }),
        label != null && /* @__PURE__ */ jsxs("div", { className: "ui-fldc__head", children: [
          /* @__PURE__ */ jsxs("label", { className: "ui-fldc__label", id: labelId, htmlFor: controlId, children: [
            label,
            required && /* @__PURE__ */ jsx("span", { className: "ui-fldc__required", "aria-hidden": "true", children: "*" })
          ] }),
          optional && !required && /* @__PURE__ */ jsx("span", { className: "ui-fldc__optional", children: "Optional" })
        ] }),
        body,
        (message || hasCounter) && /* @__PURE__ */ jsxs("div", { className: "ui-fldc__foot", children: [
          /* @__PURE__ */ jsx("p", { className: "ui-fldc__message", id: messageId, dir: "auto", "aria-live": shows(error) ? "polite" : void 0, children: message }, shows(error) ? "error" : "hint"),
          hasCounter && /* @__PURE__ */ jsx("span", { className: "ui-fldc__count", id: counterId, children: counter })
        ] })
      ]
    }
  );
}
const NATIVE = ["input", "select", "textarea"];
const shows = (v) => v != null && typeof v !== "boolean" && v !== "";
const css = (
  /* css */
  `
/* Colors and motion as variables \u2013 override them on .ui-fldc (see Theming in the docs) */
.ui-fldc {
  --ui-fldc-title: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-fldc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-fldc-muted: var(--aui-muted, rgba(0, 0, 0, 0.61));
  --ui-fldc-subtle: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-fldc-faint: var(--aui-placeholder, rgba(0, 0, 0, 0.3));
  --ui-fldc-danger: var(--aui-danger, #c4320a);
  --ui-fldc-ease: cubic-bezier(0.22, 1, 0.36, 1);

  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  color: var(--ui-fldc-ink);
  -webkit-font-smoothing: antialiased;
}
.ui-fldc[data-disabled] { opacity: 0.55; }

.ui-fldc__head { display: flex; align-items: baseline; gap: 6px; min-width: 0; }
.ui-fldc__label { min-width: 0; font-weight: 500; color: var(--ui-fldc-title); overflow-wrap: anywhere; cursor: default; }
/* The required mark: quiet, right after the last word, never alone on a line */
.ui-fldc__required { margin-inline-start: 2px; color: var(--ui-fldc-subtle); font-weight: 400; white-space: nowrap; }
.ui-fldc__optional { flex: none; font-size: 12px; line-height: 16px; color: var(--ui-fldc-subtle); }

/* Under the control: the hint, or the error in its place, and the count */
.ui-fldc__foot { display: flex; align-items: flex-start; gap: 12px; min-width: 0; }
.ui-fldc__message {
  flex: 1;
  min-width: 0;
  margin: 0;
  font-size: 12px;
  line-height: 16px;
  color: var(--ui-fldc-subtle);
  overflow-wrap: anywhere;
  animation: ui-fldc-message 260ms var(--ui-fldc-ease);
}
.ui-fldc[data-invalid] .ui-fldc__message { color: var(--ui-fldc-danger); }
.ui-fldc__count { flex: none; margin-inline-start: auto; font-size: 12px; line-height: 16px; font-variant-numeric: tabular-nums; color: var(--ui-fldc-faint); white-space: nowrap; }

@keyframes ui-fldc-message {
  from { opacity: 0; transform: translateY(-3px); filter: blur(2px); }
}
@media (prefers-reduced-motion: reduce) {
  .ui-fldc__message { animation-duration: 1ms; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-fldc {
  --ui-fldc-title: var(--aui-ink, rgba(255, 255, 255, 0.92));
  --ui-fldc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-fldc-muted: var(--aui-muted, rgba(255, 255, 255, 0.62));
  --ui-fldc-subtle: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-fldc-faint: var(--aui-placeholder, rgba(255, 255, 255, 0.3));
  --ui-fldc-danger: var(--aui-danger, #ff8a7a);
}
`
);
export {
  FormField
};
