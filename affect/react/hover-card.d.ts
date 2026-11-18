import { type ReactElement, type ReactNode } from "react";
export type HoverCardProps = {
    /** What the card shows – a name, a line, a few facts, a link to the full page */
    content: ReactNode;
    /** Exactly one element that takes a ref and focus – usually a link or a button with a name */
    children: ReactElement;
    /** Where it opens; it flips to the other side when there is no room */
    side?: "bottom" | "top" | "right" | "left";
    /** Which edges line up: start (left, or top beside it) · center · end – start and end follow the reading direction */
    align?: "start" | "center" | "end";
    /** Gap to the trigger in px */
    offset?: number;
    /** How long the pointer rests (or the keyboard focus stays) before it opens, in ms */
    openDelay?: number;
    /** How long it stays after the pointer leaves trigger and card, in ms */
    closeDelay?: number;
    /** The card's width – by default it fits its content, up to 320px */
    width?: number | string;
    /** Never opens */
    disabled?: boolean;
    /** Controls it from outside (with onOpenChange); leave it out and it opens on its own */
    open?: boolean;
    onOpenChange?: (open: boolean) => void;
    /** A class for the card */
    className?: string;
};
export declare function HoverCard({ content, children, side, align, offset, openDelay, closeDelay, width, disabled, open: openProp, onOpenChange, className, }: HoverCardProps): import("react").JSX.Element;
