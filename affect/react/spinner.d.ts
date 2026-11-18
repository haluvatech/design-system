import type { ComponentPropsWithRef } from "react";
export type SpinnerProps = Omit<ComponentPropsWithRef<"svg">, "children" | "width" | "height" | "viewBox"> & {
    /** Width and height in px */
    size?: number;
    /** Announced to screen readers as a status – leave it out when text next to it already says what happens */
    label?: string;
};
export declare function Spinner({ size, label, className, ...rest }: SpinnerProps): import("react").JSX.Element;
