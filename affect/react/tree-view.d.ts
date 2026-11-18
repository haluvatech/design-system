import { type ReactNode } from "react";
export type TreeNode = {
    /** Unique in the whole tree */
    id: string;
    /** The name – one line, long ones end in … with the full name on hover; also what typing jumps to */
    label: string;
    /** A glyph before the name, e.g. a folder or file icon (16px) */
    icon?: ReactNode;
    /** A glyph for while the branch is open, e.g. an open folder – falls back to icon */
    openIcon?: ReactNode;
    /** Quiet text at the end of the row, e.g. a count or a size */
    meta?: ReactNode;
    disabled?: boolean;
    /** Its children – any list (even an empty one) makes it a branch that opens and closes */
    children?: TreeNode[];
};
export type TreeViewProps = {
    items: TreeNode[];
    /** Controlled: the ids of the open branches */
    expanded?: string[];
    /** Uncontrolled: the branches open at the start */
    defaultExpanded?: string[];
    onExpandedChange?: (expanded: string[]) => void;
    /** Controlled: the id of the selected row, or null for none */
    selected?: string | null;
    /** Uncontrolled: the row selected at the start */
    defaultSelected?: string | null;
    /** A row was picked – by a click, Enter or Space */
    onSelect?: (id: string, node: TreeNode) => void;
    /** Thin vertical lines that show each level – on by default */
    guides?: boolean;
    /** Shown inside an open branch without children */
    emptyText?: string;
    "aria-label"?: string;
    "aria-labelledby"?: string;
    className?: string;
};
export declare function TreeView({ items, expanded: expandedProp, defaultExpanded, onExpandedChange, selected: selectedProp, defaultSelected, onSelect, guides, emptyText, "aria-label": ariaLabel, "aria-labelledby": ariaLabelledby, className, }: TreeViewProps): import("react").JSX.Element;
