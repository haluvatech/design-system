import type { ComponentPropsWithRef, ReactNode } from "react";
export type SeparatorProps = Omit<ComponentPropsWithRef<"div">, "children"> & {
    /** horizontal: a line across, as wide as its container · vertical: an upright line, 16px high in a row */
    orientation?: "horizontal" | "vertical";
    /**
     * true (the default): only a visual line, hidden from screen readers · false: a real separator (role="separator")
     * that splits content into sections screen readers announce
     */
    decorative?: boolean;
    /** A short word in the middle of a horizontal line – "or", "Earlier", "Today" */
    label?: ReactNode;
};
export declare function Separator({ orientation, decorative, label, className, ...rest }: SeparatorProps): import("react").JSX.Element;
