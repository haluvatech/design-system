import { type ComponentPropsWithRef, type Ref, type UIEventHandler } from "react";
export type ScrollAreaProps = Omit<ComponentPropsWithRef<"div">, "onScroll"> & {
    /** Which way it scrolls – vertical, horizontal or both */
    orientation?: "vertical" | "horizontal" | "both";
    /** When the scrollbar shows: on hover and while scrolling · only while scrolling · always (when there is more) */
    type?: "hover" | "scroll" | "always";
    /** Soft fades at the edges where there is more to scroll */
    fade?: boolean;
    /** The most it grows before it scrolls – or give it a height with className / style */
    maxHeight?: number | string;
    /** The element that scrolls – for scrollTo, scrollTop or an observer */
    viewportRef?: Ref<HTMLDivElement>;
    /** Fires on the element that scrolls */
    onScroll?: UIEventHandler<HTMLDivElement>;
};
export declare function ScrollArea({ orientation, type, fade, maxHeight, viewportRef, onScroll, className, style, children, "aria-label": ariaLabel, "aria-labelledby": ariaLabelledby, ref, ...rest }: ScrollAreaProps): import("react").JSX.Element;
