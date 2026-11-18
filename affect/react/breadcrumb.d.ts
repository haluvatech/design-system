import { type ComponentPropsWithRef, type MouseEvent, type ReactNode } from "react";
/** An icon from Hugeicons (e.g. `import { Folder01Icon } from "@hugeicons/core-free-icons"`) – drawn inline */
export type HugeIcon = readonly (readonly [string, {
    readonly [key: string]: string | number;
}])[];
export type BreadcrumbItem = {
    label: string;
    /** Makes the crumb a link */
    href?: string;
    /** Makes the crumb a button when there is no href – or runs before a link navigates (e.g. a router's navigate) */
    onClick?: (event: MouseEvent<HTMLElement>) => void;
    /** A 14px glyph before the label: an inline SVG or a Hugeicons icon object */
    icon?: ReactNode | HugeIcon;
};
export type BreadcrumbProps = Omit<ComponentPropsWithRef<"nav">, "children"> & {
    /** From the top down; the last one is the page you are on */
    items: BreadcrumbItem[];
    /** What sits between the crumbs */
    separator?: "slash" | "chevron" | ReactNode;
    /** The most crumbs shown before the middle folds into … (the first and the last ones stay) */
    maxItems?: number;
};
export declare function Breadcrumb({ items, separator, maxItems, className, "aria-label": ariaLabel, ref, ...rest }: BreadcrumbProps): import("react").JSX.Element | null;
