import { type ReactNode } from "react";
/** An icon from Hugeicons (e.g. `import { Copy01Icon } from "@hugeicons/core-free-icons"`) – drawn inline */
export type HugeIcon = readonly (readonly [string, {
    readonly [key: string]: string | number;
}])[];
export type DropdownMenuItem = {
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
    /** A keyboard shortcut on the right, e.g. "⌥⌘R" – shown only, wire the keys up yourself */
    shortcut?: string;
    /** A line above this item, to group the ones after it */
    divider?: boolean;
    /** Shown, but can't be picked; the arrow keys skip it */
    disabled?: boolean;
    /** The menu stays open after a pick – for checkboxes you tick several of */
    keepOpen?: boolean;
    /** More items that open to the side on hover, →, Enter or Space */
    submenu?: DropdownMenuItem[];
    onSelect?: () => void;
};
/** Spread these on the trigger: they wire up its name, state and the click */
export type DropdownMenuTriggerProps = {
    id: string;
    "aria-haspopup": "menu";
    "aria-expanded": boolean;
    "aria-controls"?: string;
    onClick: (event?: {
        detail?: number;
    }) => void;
};
export type DropdownMenuProps = {
    /** Draws the trigger – it gets the open state, a toggle and the props to spread on it */
    trigger: (props: {
        open: boolean;
        toggle: (event?: {
            detail?: number;
        }) => void;
        triggerProps: DropdownMenuTriggerProps;
    }) => ReactNode;
    items: DropdownMenuItem[];
    /** start: the menu's left edge on the trigger's · end: the right edges line up */
    align?: "start" | "end";
    /** Where it opens; it flips when there is no room */
    side?: "bottom" | "top";
    /** A small heading above the items – it also names the menu */
    title?: string;
    /** Anything above the items, e.g. who is signed in */
    header?: ReactNode;
    /** Makes it controlled */
    open?: boolean;
    defaultOpen?: boolean;
    onOpenChange?: (open: boolean) => void;
    /** Classes on the menu panel itself (className goes on the wrapper around trigger and menu) */
    menuClassName?: string;
    /** The menu's width – by default it fits its items (at least 168px) */
    width?: number | string;
    /** Shown when there are no items */
    empty?: ReactNode;
    /** On the wrapper around the trigger */
    className?: string;
    /** Names the menu when there is no title */
    "aria-label"?: string;
};
export declare function DropdownMenu({ trigger, items, align, side, title, header, open: openProp, defaultOpen, onOpenChange, menuClassName, width, empty, className, "aria-label": ariaLabel, }: DropdownMenuProps): import("react").JSX.Element;
