import { type ReactElement, type ReactNode } from "react";
/** An icon from Hugeicons (e.g. `import { Copy01Icon } from "@hugeicons/core-free-icons"`) – drawn inline */
export type HugeIcon = readonly (readonly [string, {
    readonly [key: string]: string | number;
}])[];
export type ContextMenuItem = {
    label: string;
    /** A second line in a lighter color */
    description?: string;
    /** A 16px glyph before the label: an inline SVG or a Hugeicons icon object */
    icon?: ReactNode | HugeIcon;
    /** A brand mark (Gmail, Slack …) in place of the icon, in its own colors */
    logo?: ReactNode;
    /** Shows a check – the item becomes a choice (true or false; leave it out for a plain action) */
    checked?: boolean;
    /** How a choice is announced: one of a set (radio, the default) or on/off on its own (checkbox) */
    type?: "radio" | "checkbox";
    /** Red text and icon, e.g. Delete */
    danger?: boolean;
    /** A keyboard shortcut on the right, e.g. "⌘C" – shown only, wire the keys up yourself */
    shortcut?: string;
    /** A line above this item, to group the ones after it */
    divider?: boolean;
    /** Shown, but can't be picked; the arrow keys skip it */
    disabled?: boolean;
    /** The menu stays open after a pick – for checkboxes you tick several of */
    keepOpen?: boolean;
    /** More items that open to the side on hover, →, Enter or Space */
    submenu?: ContextMenuItem[];
    onSelect?: () => void;
};
export type ContextMenuProps = {
    /** The area it opens on – exactly one element that takes a ref: a row, a card, a list, a canvas */
    children: ReactElement;
    /**
     * The items – or a function that builds them for the element under the pointer (or the focused one), so one menu
     * can cover a whole list: `(target) => target.closest("[data-file]") ? fileItems : listItems`. No items: the
     * browser's own menu shows
     */
    items: ContextMenuItem[] | ((target: HTMLElement) => ContextMenuItem[]);
    /** A small heading above the items – it also names the menu */
    title?: string;
    /** Names the menu when there is no title */
    "aria-label"?: string;
    /** Never opens – the browser's own menu shows */
    disabled?: boolean;
    /** Called when it opens (with the element it opened on) and when it closes – e.g. to mark the row it is about */
    onOpenChange?: (open: boolean, target: HTMLElement | null) => void;
    /** The menu's width – by default it fits its items (at least 168px) */
    width?: number | string;
    /** Classes on the menu panel */
    menuClassName?: string;
};
export declare function ContextMenu({ children, items, title, "aria-label": ariaLabel, disabled, onOpenChange, width, menuClassName, }: ContextMenuProps): import("react").JSX.Element;
