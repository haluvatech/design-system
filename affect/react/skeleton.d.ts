import type { ComponentPropsWithRef } from "react";
type Length = number | string;
export type SkeletonProps = Omit<ComponentPropsWithRef<"span">, "children"> & {
    /** px or any CSS length */
    width?: Length;
    /** The shape's own height – px or any CSS length */
    height?: Length;
    /** Corner radius – px, "50%" for a circle */
    radius?: Length;
    /**
     * Sits the shape in a box as tall as the text line it replaces (true = 1lh, or a length), centered in it –
     * a 10px bar in a 20px line, so the row is exactly as tall as it will be with text
     */
    line?: boolean | Length;
};
export declare function Skeleton({ width, height, radius, line, className, style, ...rest }: SkeletonProps): import("react").JSX.Element;
export type LoadingProps = Omit<ComponentPropsWithRef<"div">, "role"> & {
    /** What loads, for screen readers – "Loading runs" */
    label?: string;
};
/**
 * Wraps the skeletons that stand in for one area: role="status" with aria-busy, and a fade-in after 150ms.
 * Give it the real layout's class, so the grid or list is the same one the data fills.
 */
export declare function Loading({ label, className, children, ...rest }: LoadingProps): import("react").JSX.Element;
export {};
