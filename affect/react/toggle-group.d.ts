import { type ReactNode } from "react";
export type ToggleGroupItem<T extends string = string> = {
    value: T;
    label?: ReactNode;
    icon?: ReactNode;
    /** Accessible name and tooltip – needed when the item only shows an icon */
    ariaLabel?: string;
    disabled?: boolean;
};
type Shared<T extends string> = {
    items: ToggleGroupItem<T>[];
    /** sm 24 · md 28 · lg 32 high – bigger on touch screens */
    size?: "sm" | "md" | "lg";
    /** "buttons" = separate chips with a hairline that wrap · "tray" = a compact light-gray track, pressed items raised */
    variant?: "buttons" | "tray";
    /** Disables every item */
    disabled?: boolean;
    "aria-label"?: string;
    "aria-labelledby"?: string;
    className?: string;
};
export type ToggleGroupProps<T extends string = string> = Shared<T> & ({
    /** Any number of items can be on */
    type?: "multiple";
    value?: T[];
    defaultValue?: T[];
    onChange?: (value: T[]) => void;
} | {
    /** At most one item is on; pressing it again turns it off (null) */
    type: "single";
    value?: T | null;
    defaultValue?: T | null;
    onChange?: (value: T | null) => void;
});
export declare function ToggleGroup<T extends string = string>(props: ToggleGroupProps<T>): import("react").JSX.Element;
export {};
