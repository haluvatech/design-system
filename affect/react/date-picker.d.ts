import { type ReactNode, type Ref } from "react";
export type DatePickerProps = {
    /** The chosen day – makes it controlled; null shows the placeholder */
    value?: Date | null;
    /** Starting day when uncontrolled */
    defaultValue?: Date | null;
    /** Called with the picked day (local midnight) */
    onChange?: (date: Date) => void;
    /** Days before this can't be picked */
    min?: Date;
    /** Days after this can't be picked */
    max?: Date;
    /** Rules out single days, e.g. weekends – they stay visible but can't be picked */
    isDateDisabled?: (date: Date) => boolean;
    /** BCP 47 locale for month names, weekdays and the shown value – defaults to the browser's */
    locale?: string;
    /** 0 = Sunday … 6 = Saturday – defaults to the locale's first day of the week */
    weekStartsOn?: 0 | 1 | 2 | 3 | 4 | 5 | 6;
    /** Shown while nothing is chosen */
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
    /** Sends the day as YYYY-MM-DD with a form, through a hidden input */
    name?: string;
    required?: boolean;
    /** "Today" for the marker – defaults to the real today */
    today?: Date;
    /** Open the calendar right away (it doesn't take the focus) – nice for previews */
    defaultOpen?: boolean;
    id?: string;
    className?: string;
    "aria-label"?: string;
    ref?: Ref<HTMLButtonElement>;
};
export declare function DatePicker({ value: valueProp, defaultValue, onChange, min, max, isDateDisabled, locale, weekStartsOn, placeholder, label, hint, error, optional, size, disabled, name, required, today: todayProp, defaultOpen, id, className, "aria-label": ariaLabel, ref, }: DatePickerProps): import("react").JSX.Element;
