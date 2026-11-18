import { type ReactElement, type ReactNode } from "react";
export type TooltipProps = {
    /** The label – a few words; it wraps at about 240px. Empty or null: only the child is rendered */
    content: ReactNode;
    /** A keyboard shortcut shown after the label, e.g. "⌘K" */
    shortcut?: string;
    /** Exactly one element that takes a ref and focus – a button, a link, an Icon Button */
    children: ReactElement;
    /** Where it shows; it flips to the other side when there is no room */
    side?: "top" | "bottom" | "left" | "right";
    /** Which edges line up: start · center · end (start is the left, or the right in RTL) */
    align?: "start" | "center" | "end";
    /** Gap to the trigger in px */
    offset?: number;
    /** How long the pointer rests on the trigger before it shows, in ms – keyboard focus shows it at once */
    delay?: number;
    /** Never shows it, e.g. when a label is not cut off */
    disabled?: boolean;
    /** Controls it from outside (with onOpenChange); leave it out and it opens on its own */
    open?: boolean;
    onOpenChange?: (open: boolean) => void;
    /** A class for the label */
    className?: string;
};
export declare function Tooltip({ content, shortcut, children, side, align, offset, delay, disabled, open: openProp, onOpenChange, className, }: TooltipProps): import("react").JSX.Element;
