import { type ComponentPropsWithRef } from "react";
export type ResizablePanelGroupProps = ComponentPropsWithRef<"div"> & {
    /** horizontal: panes side by side · vertical: stacked */
    direction?: "horizontal" | "vertical";
    /** Called with every pane's size in % (in order) after the user resizes – store it to bring the layout back */
    onLayout?: (sizes: number[]) => void;
    /** How far an arrow key moves a handle, in % (Shift: 2 ×) */
    keyboardStep?: number;
};
export type ResizablePanelProps = ComponentPropsWithRef<"div"> & {
    /** The size it starts at, in % of the group; panes without one share what is left */
    defaultSize?: number;
    /** The smallest it gets, in % */
    minSize?: number;
    /** The largest it gets, in % */
    maxSize?: number;
    /** Snaps to collapsedSize when dragged past half its minimum – Enter on its handle folds it and brings it back */
    collapsible?: boolean;
    /** Its size when folded, in % – 0 hides it; a little more keeps an icon rail */
    collapsedSize?: number;
};
export type ResizableHandleProps = ComponentPropsWithRef<"div"> & {
    /** A small grip on the line, so it reads as draggable */
    withHandle?: boolean;
};
export declare function ResizablePanelGroup({ direction, onLayout, keyboardStep, className, style, children, ref, ...rest }: ResizablePanelGroupProps): import("react").JSX.Element;
export declare function ResizablePanel({ defaultSize, minSize, maxSize, collapsible, collapsedSize, id, className, style, children, ...rest }: ResizablePanelProps): import("react").JSX.Element;
export declare function ResizableHandle({ withHandle, className, "aria-label": ariaLabel, ...rest }: ResizableHandleProps): import("react").JSX.Element | null;
