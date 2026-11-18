"use client";
import { jsx, jsxs } from "react/jsx-runtime";
import { useEffect, useId, useMemo, useRef, useState } from "react";
function TreeView({
  items,
  expanded: expandedProp,
  defaultExpanded,
  onExpandedChange,
  selected: selectedProp,
  defaultSelected = null,
  onSelect,
  guides = true,
  emptyText = "Empty",
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledby,
  className
}) {
  const uid = useId();
  const root = useRef(null);
  const els = useRef(/* @__PURE__ */ new Map());
  const { roots, byId } = useMemo(() => normalize(items), [items]);
  const [innerOpen, setInnerOpen] = useState(() => Array.isArray(defaultExpanded) ? defaultExpanded : []);
  const openList = expandedProp !== void 0 ? Array.isArray(expandedProp) ? expandedProp : [] : innerOpen;
  const open = useMemo(() => new Set(openList.map(String)), [openList]);
  const [innerSel, setInnerSel] = useState(defaultSelected);
  const selected = selectedProp !== void 0 ? selectedProp : innerSel;
  const [focused, setFocused] = useState(null);
  const seen = useRef(/* @__PURE__ */ new Set());
  const visible = useMemo(() => {
    const out = [];
    const walk = (list) => {
      for (const e of list) {
        out.push(e);
        if (e.kids && open.has(e.id)) walk(e.kids);
      }
    };
    walk(roots);
    return out;
  }, [roots, open]);
  const nav = visible.filter((e) => !e.node.disabled);
  const setOpen = (id, to) => {
    if (open.has(id) === to) return;
    const next = to ? [...openList, id] : openList.filter((x) => String(x) !== id);
    if (expandedProp === void 0) setInnerOpen(next);
    onExpandedChange?.(next);
  };
  const openMany = (ids) => {
    const add = ids.filter((id) => !open.has(id));
    if (!add.length) return;
    const next = [...openList, ...add];
    if (expandedProp === void 0) setInnerOpen(next);
    onExpandedChange?.(next);
  };
  const select = (e) => {
    if (e.node.disabled) return;
    if (selectedProp === void 0) setInnerSel(e.id);
    onSelect?.(e.id, e.node);
  };
  const focusId = (id) => {
    if (id) els.current.get(id)?.focus();
  };
  const stop = (nav.find((e) => e.id === focused) ?? nav.find((e) => e.id === selected) ?? nav[0])?.id;
  useEffect(() => {
    const active = document.activeElement;
    if (!active || !root.current?.contains(active) || active.getAttribute("role") !== "treeitem") return;
    let id = active.dataset.id;
    const shown = new Set(visible.map((e) => e.id));
    if (id && shown.has(id)) return;
    while (id && !shown.has(id)) id = byId.get(id)?.parent;
    if (id) focusId(id);
  }, [visible, byId]);
  const typed = useRef({ text: "", at: 0 });
  const typeAhead = (key, from) => {
    const now = Date.now();
    const t = typed.current;
    t.text = now - t.at > 700 ? key : t.text + key;
    t.at = now;
    const q = t.text.toLocaleLowerCase();
    const same = [...q].every((c) => c === q[0]);
    const needle = same ? q[0] : q;
    const start = same ? from + 1 : from;
    for (let k = 0; k < nav.length; k++) {
      const e = nav[(start + k + nav.length) % nav.length];
      if (String(e.node.label ?? "").trimStart().toLocaleLowerCase().startsWith(needle)) return focusId(e.id);
    }
  };
  const onKeyDown = (ev) => {
    const el = ev.target;
    if (el.getAttribute("role") !== "treeitem" || ev.ctrlKey || ev.metaKey || ev.altKey) return;
    const e = byId.get(el.dataset.id ?? "");
    if (!e) return;
    const at = nav.indexOf(e);
    const rtl = root.current ? getComputedStyle(root.current).direction === "rtl" : false;
    const inward = rtl ? "ArrowLeft" : "ArrowRight";
    const outward = rtl ? "ArrowRight" : "ArrowLeft";
    const isOpen = e.kids !== null && open.has(e.id);
    let done = true;
    switch (ev.key) {
      case "ArrowDown":
        focusId(nav[at + 1]?.id);
        break;
      case "ArrowUp":
        focusId(at > 0 ? nav[at - 1].id : void 0);
        break;
      case "Home":
        focusId(nav[0]?.id);
        break;
      case "End":
        focusId(nav[nav.length - 1]?.id);
        break;
      case inward:
        if (e.kids && !e.node.disabled) {
          if (!isOpen) setOpen(e.id, true);
          else focusId(e.kids.find((k) => !k.node.disabled)?.id);
        }
        break;
      case outward:
        if (isOpen) setOpen(e.id, false);
        else focusId(e.parent ?? void 0);
        break;
      case "Enter":
        select(e);
        if (e.kids && !e.node.disabled) setOpen(e.id, !isOpen);
        break;
      case " ":
        select(e);
        break;
      case "*": {
        const siblings = e.parent ? byId.get(e.parent)?.kids ?? [] : roots;
        openMany(siblings.filter((s) => s.kids && !s.node.disabled).map((s) => s.id));
        break;
      }
      default:
        if (ev.key.length === 1 && /\S/.test(ev.key)) typeAhead(ev.key, at);
        else done = false;
    }
    if (done) ev.preventDefault();
  };
  const level = (list) => list.map((e) => {
    const branch = e.kids !== null;
    const isOpen = branch && open.has(e.id);
    if (isOpen) seen.current.add(e.id);
    const disabled = !!e.node.disabled;
    const labelId = `${uid}-l${e.n}`;
    const metaId = `${uid}-m${e.n}`;
    const icon = isOpen && e.node.openIcon != null ? e.node.openIcon : e.node.icon;
    return /* @__PURE__ */ jsxs(
      "li",
      {
        ref: (el) => {
          if (el) els.current.set(e.id, el);
          else els.current.delete(e.id);
        },
        role: "treeitem",
        className: "ui-tvc__item",
        "data-id": e.id,
        "aria-level": e.depth + 1,
        "aria-posinset": e.pos,
        "aria-setsize": e.size,
        "aria-expanded": branch ? isOpen : void 0,
        "aria-selected": e.id === selected,
        "aria-disabled": disabled || void 0,
        "aria-labelledby": labelId,
        "aria-describedby": e.node.meta != null ? metaId : void 0,
        tabIndex: e.id === stop ? 0 : -1,
        onFocus: (ev) => {
          if (ev.target === ev.currentTarget) setFocused(e.id);
        },
        children: [
          /* @__PURE__ */ jsxs(
            "div",
            {
              className: "ui-tvc__row",
              style: { ["--ui-tvc-d"]: e.depth },
              onMouseDown: disabled ? (ev) => ev.preventDefault() : void 0,
              onClick: () => {
                if (disabled) return;
                select(e);
                if (branch) setOpen(e.id, !isOpen);
              },
              children: [
                /* @__PURE__ */ jsx(
                  "span",
                  {
                    className: "ui-tvc__chev",
                    "aria-hidden": "true",
                    onClick: branch ? (ev) => {
                      ev.stopPropagation();
                      if (!disabled) setOpen(e.id, !isOpen);
                    } : void 0,
                    children: branch && /* @__PURE__ */ jsx(Chevron, {})
                  }
                ),
                icon != null && /* @__PURE__ */ jsx("span", { className: "ui-tvc__icon", "aria-hidden": "true", children: icon }),
                /* @__PURE__ */ jsx("span", { className: "ui-tvc__label", id: labelId, dir: "auto", title: e.node.label, children: e.node.label }),
                e.node.meta != null && /* @__PURE__ */ jsx("span", { className: "ui-tvc__meta", id: metaId, dir: "auto", children: e.node.meta })
              ]
            }
          ),
          branch && /* @__PURE__ */ jsx("div", { className: "ui-tvc__fold", "data-open": isOpen || void 0, children: /* @__PURE__ */ jsx("ul", { role: "group", className: "ui-tvc__group", style: { ["--ui-tvc-d"]: e.depth + 1 }, children: (isOpen || seen.current.has(e.id)) && (e.kids.length ? level(e.kids) : /* @__PURE__ */ jsx("li", { role: "none", className: "ui-tvc__empty", style: { ["--ui-tvc-d"]: e.depth + 1 }, children: emptyText })) }) })
        ]
      },
      e.id
    );
  });
  return /* @__PURE__ */ jsxs(
    "ul",
    {
      ref: root,
      role: "tree",
      "aria-label": ariaLabel,
      "aria-labelledby": ariaLabelledby,
      className: ["ui-tvc", className].filter(Boolean).join(" "),
      "data-guides": guides || void 0,
      onKeyDown,
      children: [
        /* @__PURE__ */ jsx("style", { href: "ui-tree-view-clean", precedence: "default", children: css }),
        level(roots)
      ]
    }
  );
}
function normalize(items) {
  const byId = /* @__PURE__ */ new Map();
  let n = 0;
  const walk = (list, depth, parent) => {
    const out = [];
    for (const node of Array.isArray(list) ? list : []) {
      if (!node || node.id == null) continue;
      const id = String(node.id);
      if (byId.has(id)) continue;
      const e = { node, id, n: n++, depth, parent, pos: 0, size: 0, kids: null };
      byId.set(id, e);
      out.push(e);
    }
    out.forEach((e, i) => {
      e.pos = i + 1;
      e.size = out.length;
      e.kids = Array.isArray(e.node.children) ? walk(e.node.children, depth + 1, e.id) : null;
    });
    return out;
  };
  return { roots: walk(items, 0, null), byId };
}
const Chevron = () => /* @__PURE__ */ jsx("svg", { width: "12", height: "12", viewBox: "0 0 24 24", fill: "none", "aria-hidden": "true", children: /* @__PURE__ */ jsx("path", { d: "M9 6c0 0 6 4.42 6 6s-6 6-6 6", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }) });
const css = (
  /* css */
  `
/* Colors and motion as variables \u2013 override them on .ui-tvc (see Theming in the docs) */
.ui-tvc {
  --ui-tvc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-tvc-icon: var(--aui-muted, rgba(0, 0, 0, 0.447));
  --ui-tvc-meta: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-tvc-faint: var(--aui-placeholder, rgba(0, 0, 0, 0.27));
  --ui-tvc-wash: rgba(0, 0, 0, 0.03);
  --ui-tvc-fill: rgba(0, 0, 0, 0.06);
  --ui-tvc-guide: rgba(0, 0, 0, 0.07);
  --ui-tvc-guide-on: rgba(0, 0, 0, 0.2);
  --ui-tvc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-tvc-ease: var(--aui-ease, cubic-bezier(0.25, 0.9, 0.3, 1));
  /* Sizes: 28px rows, 16px per level */
  --ui-tvc-h: 28px;
  --ui-tvc-pad: 6px;
  --ui-tvc-indent: 16px;
  --ui-tvc-chev: 16px;
  --ui-tvc-r: var(--aui-radius, 6px);

  display: block;
  box-sizing: border-box;
  min-width: 0;
  margin: 0;
  padding: 0;
  list-style: none;
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  font-weight: 400;
  line-height: 20px;
  color: var(--ui-tvc-ink);
  -webkit-font-smoothing: antialiased;
}
.ui-tvc *, .ui-tvc *::before, .ui-tvc *::after { box-sizing: border-box; }
.ui-tvc__group { position: relative; min-height: 0; margin: 0; padding: 0; list-style: none; overflow: hidden; }
.ui-tvc__item { display: block; margin: 0; padding: 0; }

/* A row: chevron, glyph, name, meta \u2013 one fixed height; deeper levels indent (at most to 45% of the width) */
.ui-tvc__row {
  display: flex;
  align-items: center;
  gap: 4px;
  height: var(--ui-tvc-h);
  padding-inline: calc(var(--ui-tvc-pad) + min(var(--ui-tvc-d, 0) * var(--ui-tvc-indent), 45%)) var(--ui-tvc-pad);
  overflow: hidden;
  border-radius: var(--ui-tvc-r);
  cursor: pointer;
  -webkit-user-select: none;
  user-select: none;
  -webkit-tap-highlight-color: transparent;
  transition: background-color 90ms ease;
}
.ui-tvc__item[aria-selected="true"] > .ui-tvc__row { background: var(--ui-tvc-fill); }
@media (hover: hover) {
  .ui-tvc__item:not([aria-selected="true"]):not([aria-disabled="true"]) > .ui-tvc__row:hover { background: var(--ui-tvc-wash); }
  .ui-tvc__row:hover .ui-tvc__chev { color: var(--ui-tvc-meta); }
}
.ui-tvc__item[aria-disabled="true"] > .ui-tvc__row { opacity: 0.4; cursor: not-allowed; }

/* The ring sits on the row, inside it \u2013 never around the open branch below */
.ui-tvc__item:focus { outline: none; }
.ui-tvc__item:focus-visible > .ui-tvc__row { outline: 2px solid var(--ui-tvc-focus); outline-offset: -2px; }

.ui-tvc__chev {
  display: grid;
  flex: none;
  place-items: center;
  width: var(--ui-tvc-chev);
  height: var(--ui-tvc-chev);
  color: var(--ui-tvc-faint);
  transition: transform 200ms var(--ui-tvc-ease), color 90ms ease;
}
.ui-tvc__chev svg { display: block; }
.ui-tvc__chev:dir(rtl) svg { transform: scaleX(-1); }
.ui-tvc__item[aria-expanded="true"] > .ui-tvc__row > .ui-tvc__chev { transform: rotate(90deg); }
.ui-tvc__item[aria-expanded="true"] > .ui-tvc__row > .ui-tvc__chev:dir(rtl) { transform: rotate(-90deg); }

.ui-tvc__icon { display: grid; flex: none; place-items: center; width: 16px; height: 16px; margin-inline-end: 4px; overflow: hidden; color: var(--ui-tvc-icon); }
.ui-tvc__icon svg, .ui-tvc__icon img { display: block; width: 100%; height: 100%; object-fit: contain; }
.ui-tvc__item[aria-selected="true"] > .ui-tvc__row .ui-tvc__icon { color: var(--ui-tvc-ink); }

/* Long names end in \u2026 \u2013 the full name on hover */
.ui-tvc__label { flex: 1 1 auto; min-width: 0; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
.ui-tvc__meta {
  flex: none;
  max-width: 45%;
  margin-inline-start: 8px;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  font-size: 12px;
  line-height: 16px;
  color: var(--ui-tvc-meta);
  font-variant-numeric: tabular-nums;
}

/* A branch grows and shrinks in height; closed, its rows are hidden from the keyboard and screen readers too */
.ui-tvc__fold {
  display: grid;
  grid-template-rows: 0fr;
  visibility: hidden;
  transition: grid-template-rows 220ms var(--ui-tvc-ease), visibility 0s linear 220ms;
}
.ui-tvc__fold[data-open] { grid-template-rows: 1fr; visibility: visible; transition: grid-template-rows 220ms var(--ui-tvc-ease), visibility 0s; }

/* Guides: a thin line under each open branch's chevron \u2013 darker where the selected row is */
.ui-tvc[data-guides] .ui-tvc__group::before {
  content: "";
  position: absolute;
  top: 2px;
  bottom: 2px;
  inset-inline-start: calc(var(--ui-tvc-pad) + min((var(--ui-tvc-d) - 1) * var(--ui-tvc-indent), 45%) + var(--ui-tvc-chev) / 2 - 0.5px);
  width: 1px;
  background: var(--ui-tvc-guide);
  pointer-events: none;
  transition: background-color 160ms ease;
}
.ui-tvc[data-guides] .ui-tvc__group:has(> .ui-tvc__item[aria-selected="true"])::before { background: var(--ui-tvc-guide-on); }

.ui-tvc__empty {
  display: flex;
  align-items: center;
  height: var(--ui-tvc-h);
  padding-inline: calc(var(--ui-tvc-pad) + min(var(--ui-tvc-d, 0) * var(--ui-tvc-indent), 45%) + var(--ui-tvc-chev) + 4px) var(--ui-tvc-pad);
  font-size: 12px;
  color: var(--ui-tvc-faint);
  white-space: nowrap;
}

/* Touch screens: rows at least 36px tall */
@media (pointer: coarse) {
  .ui-tvc { --ui-tvc-h: 36px; --ui-tvc-indent: 18px; }
}
@media (prefers-reduced-motion: reduce) {
  .ui-tvc__row, .ui-tvc__chev, .ui-tvc__fold, .ui-tvc__fold[data-open], .ui-tvc[data-guides] .ui-tvc__group::before { transition: none; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-tvc {
  --ui-tvc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-tvc-icon: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-tvc-meta: var(--aui-muted, rgba(255, 255, 255, 0.45));
  --ui-tvc-faint: var(--aui-placeholder, rgba(255, 255, 255, 0.28));
  --ui-tvc-wash: rgba(255, 255, 255, 0.04);
  --ui-tvc-fill: rgba(255, 255, 255, 0.08);
  --ui-tvc-guide: rgba(255, 255, 255, 0.08);
  --ui-tvc-guide-on: rgba(255, 255, 255, 0.24);
  --ui-tvc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
`
);
export {
  TreeView
};
