import { type ComponentPropsWithRef, type ReactNode } from "react";
export type NumberInputProps = Omit<ComponentPropsWithRef<"input">, "type" | "size" | "prefix" | "value" | "defaultValue" | "onChange" | "min" | "max" | "step"> & {
    /** The number; null is an empty field. Pass it with onValueChange to control the field */
    value?: number | null;
    /** The starting number when the field keeps its own value */
    defaultValue?: number | null;
    /** Called with the new number after a step, or when typing is done (blur or Enter) – null when emptied */
    onValueChange?: (value: number | null) => void;
    /** The lowest value – typing less is raised to it, − stops there */
    min?: number;
    /** The highest value – typing more is lowered to it, + stops there */
    max?: number;
    /** How much − / + and the arrow keys change the value */
    step?: number;
    /** How much Page Up / Page Down change it – 10 steps by default */
    largeStep?: number;
    /** Text after the value – e.g. "tokens" or "%" */
    unit?: ReactNode;
    /** Text or an icon before the value – e.g. "$" */
    prefix?: ReactNode;
    /** The locale the value is shown and read in – the browser's by default */
    locale?: string;
    /** How the value is shown, e.g. { maximumFractionDigits: 2 } or { style: "percent" } */
    formatOptions?: Intl.NumberFormatOptions;
    /** Shown above the field and tied to it */
    label?: ReactNode;
    /** A quiet line under the field – the error takes its place while there is one */
    hint?: ReactNode;
    /** Marks the field invalid and shows this under it, in place of the hint */
    error?: ReactNode;
    /** "Optional" next to the label */
    optional?: boolean;
    /** sm 28 · md 32 · lg 36 high */
    size?: "sm" | "md" | "lg";
    /** Extra class on the input itself; className goes on the wrapper */
    inputClassName?: string;
};
export declare function NumberInput({ value, defaultValue, onValueChange, min, max, step, largeStep, unit, prefix, locale, formatOptions, label, hint, error, optional, size, className, inputClassName, id, name, form, disabled, readOnly, placeholder, onKeyDown, onBlur, ref, "aria-describedby": describedBy, ...rest }: NumberInputProps): import("react").JSX.Element;
