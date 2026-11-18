import { type ComponentPropsWithRef, type ReactNode } from "react";
/** An icon from Hugeicons (e.g. `import { Plug01Icon } from "@hugeicons/core-free-icons"`) – drawn inline */
export type HugeIcon = readonly (readonly [string, {
    readonly [key: string]: string | number;
}])[];
export type EmptyStateProps = Omit<ComponentPropsWithRef<"div">, "title"> & {
    /** What's empty, e.g. "No schedules yet" */
    title: ReactNode;
    /** One line on what will show up here, or how to get there */
    text?: ReactNode;
    /** The first step – usually a small secondary Button; several buttons sit in a row */
    action?: ReactNode;
    /** The glyph on the tile: an inline SVG or a Hugeicons icon object. Defaults to a file; null shows no tile */
    icon?: ReactNode | HugeIcon;
    /** Without the frame – for a panel or page where it is the only content */
    bare?: boolean;
    /** Fills its parent's height and centres itself in it – for a list or table area that keeps its size */
    tall?: boolean;
};
export declare function EmptyState({ title, text, action, icon, bare, tall, className, ...rest }: EmptyStateProps): import("react").JSX.Element;
