import { type ComponentPropsWithRef } from "react";
type Base = Omit<ComponentPropsWithRef<"div">, "defaultValue" | "onChange" | "children"> & {
    /** Only shows the value – no buttons, read out as one picture ("4.5 out of 5"); stars show halves */
    readOnly?: boolean;
    disabled?: boolean;
    /** Stars 14 · 18 · 24 px, thumbs 24 · 28 · 32 px buttons */
    size?: "sm" | "md" | "lg";
    /** Pressing the chosen one again (or Delete) clears it */
    allowClear?: boolean;
    /** Sends the value with a form ("" when nothing is chosen) */
    name?: string;
};
export type StarRatingProps = Base & {
    variant?: "stars";
    /** 1 to max, or null for none. Read-only it may be a fraction – shown to the nearest half */
    value?: number | null;
    defaultValue?: number | null;
    onValueChange?: (value: number | null) => void;
    /** How many stars */
    max?: number;
    /** How a value is read out – "3 out of 5" by default */
    getValueLabel?: (value: number, max: number) => string;
};
export type ThumbsRatingProps = Base & {
    variant: "thumbs";
    value?: "up" | "down" | null;
    defaultValue?: "up" | "down" | null;
    onValueChange?: (value: "up" | "down" | null) => void;
    /** The two buttons' names – "Good response" and "Bad response" by default */
    labels?: {
        up?: string;
        down?: string;
    };
};
export type RatingProps = StarRatingProps | ThumbsRatingProps;
export declare function Rating(props: RatingProps): import("react").JSX.Element;
export {};
