import { type ComponentPropsWithoutRef, type ReactNode, type Ref, type RefObject } from "react";
export type PopoverProps = Omit<ComponentPropsWithoutRef<"div">, "title" | "children"> & {
    open: boolean;
    /** Called on a press outside, Escape, or when the focus leaves – set open to false here */
    onClose: () => void;
    children?: ReactNode;
    /** Where it opens; it flips to the other side when there is no room */
    side?: "bottom" | "top" | "right" | "left";
    /** Which edges line up: start (left, or top beside it) · center · end */
    align?: "start" | "center" | "end";
    /** Gap to the trigger in px */
    offset?: number;
    /** The element it is attached to – by default its parent element (wrap trigger and Popover in one element) */
    anchor?: RefObject<HTMLElement | null>;
    /** A heading at the top – it also names the popover */
    title?: ReactNode;
    /** A quiet line under the title – read out with it */
    description?: ReactNode;
    /** The card's width – by default it fits its content */
    width?: number | string;
    /** Moves the focus to the first control inside when it opens (or onto the card when there is none) */
    focusOnOpen?: boolean;
    /** Only the placing and the open/close: no card, padding or type of its own – your className draws it */
    unstyled?: boolean;
    ref?: Ref<HTMLDivElement>;
};
export declare function Popover({ open, onClose, children, side, align, offset, anchor, title, description, width, focusOnOpen, unstyled, className, style, role, ref, ...rest }: PopoverProps): import("react").JSX.Element | null;
