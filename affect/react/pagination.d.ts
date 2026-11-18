import { type ComponentPropsWithRef } from "react";
export type PaginationProps = Omit<ComponentPropsWithRef<"nav">, "children" | "onChange"> & {
    /** The page shown, from 1 */
    page: number;
    onPageChange: (page: number) => void;
    /** All rows – shows the range ("1–20 of 1,284") and works out the pages */
    total?: number;
    /** Rows on a page */
    pageSize?: number;
    /** The number of pages, when you don't know the total rows */
    pageCount?: number;
    /** Shows a rows-per-page choice with these sizes, e.g. [10, 20, 50] */
    pageSizes?: number[];
    /** A new size; the page that holds the first row you saw is passed to onPageChange as well */
    onPageSizeChange?: (pageSize: number) => void;
    /** Page numbers on each side of the current one */
    siblings?: number;
    /** Only the range and the arrows – no page numbers, e.g. under a small table */
    compact?: boolean;
    /** While rows load: shown, but nothing can be pressed */
    disabled?: boolean;
};
export declare function Pagination({ page: pageProp, onPageChange, total, pageSize, pageCount, pageSizes, onPageSizeChange, siblings, compact, disabled, className, "aria-label": ariaLabel, ref, ...rest }: PaginationProps): import("react").JSX.Element;
