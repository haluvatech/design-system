import { type ComponentPropsWithRef, type ReactNode } from "react";
/** An icon from Hugeicons (e.g. `import { Clock01Icon } from "@hugeicons/core-free-icons"`) – drawn inline */
export type HugeIcon = readonly (readonly [string, {
    readonly [key: string]: string | number;
}])[];
export type BadgeTone = "neutral" | "info" | "success" | "warning" | "danger" | "purple";
export type BadgeProps = ComponentPropsWithRef<"span"> & {
    /** neutral: gray, the default · info: blue, running · success: green, done · warning: orange, needs you · danger: red, failed · purple: a kind, like Beta */
    tone?: BadgeTone;
    /** sm: 18px high, 11px text · md: 20px high, 12px text */
    size?: "sm" | "md";
    /** A small dot in the tone's color before the text */
    dot?: boolean;
    /** The dot pulses softly – for running, live and recording states */
    live?: boolean;
    /** An icon before the text: any element (an inline SVG) or a Hugeicons icon object */
    icon?: ReactNode | HugeIcon;
    /** Makes it a round count: the number in place of the text, "99+" above max */
    count?: number;
    /** The highest count shown in full – above it the badge reads max+ */
    max?: number;
};
export declare function Badge({ tone, size, dot, live, icon, count, max, className, children, ...rest }: BadgeProps): import("react").JSX.Element | null;
