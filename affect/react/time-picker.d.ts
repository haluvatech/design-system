import { type ReactNode, type Ref } from "react";
export type TimePickerProps = {
    /** The chosen time as "HH:mm" (24 h) – makes it controlled; null shows the placeholder */
    value?: string | null;
    /** Starting time when uncontrolled */
    defaultValue?: string | null;
    /** Called with "HH:mm", or null when the field is cleared */
    onChange?: (value: string | null) => void;
    /** Minutes between the times in the list – typing can still set any minute */
    step?: number;
    /** The earliest time, "HH:mm" – the list starts here */
    min?: string;
    /** The latest time, "HH:mm" */
    max?: string;
    /** 12 (9:30 PM) or 24 (21:30) hours – defaults to the locale's */
    hourCycle?: 12 | 24;
    /** BCP 47 locale for how times are written – defaults to the browser's */
    locale?: string;
    /** Shown while nothing is chosen – defaults to an example time in the right format */
    placeholder?: string;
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
    disabled?: boolean;
    /** Sends "HH:mm" with a form, through a hidden input */
    name?: string;
    required?: boolean;
    id?: string;
    className?: string;
    "aria-label"?: string;
    ref?: Ref<HTMLInputElement>;
};
export declare function TimePicker({ value: valueProp, defaultValue, onChange, step: stepProp, min, max, hourCycle, locale, placeholder, label, hint, error, optional, size, disabled, name, required, id, className, "aria-label": ariaLabel, ref, }: TimePickerProps): import("react").JSX.Element;
