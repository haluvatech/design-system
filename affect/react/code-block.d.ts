import { type CSSProperties } from "react";
export type CodeBlockProps = {
    /** The code – copied exactly as given */
    code: string;
    /** ts, tsx, js, jsx, json, bash, sh, python … – colors the code when known, otherwise plain text */
    language?: string;
    /** Shown in the header, e.g. "agent.config.ts" – without it the header names the language */
    filename?: string;
    /** Numbers in front of every line, they stay in place while the code scrolls sideways */
    showLineNumbers?: boolean;
    /** Lines to mark, counted from 1 – e.g. [3, 4, 5] */
    highlightLines?: number[];
    /** Long lines wrap instead of scrolling sideways */
    wrap?: boolean;
    /** After this height the code scrolls inside, e.g. 320 or "40vh" */
    maxHeight?: number | string;
    /** The copy button in the header */
    copyable?: boolean;
    /** Called after the code was copied – e.g. for a toast */
    onCopy?: (code: string) => void;
    className?: string;
    style?: CSSProperties;
};
export declare function CodeBlock({ code, language, filename, showLineNumbers, highlightLines, wrap, maxHeight, copyable, onCopy, className, style, }: CodeBlockProps): import("react").JSX.Element;
