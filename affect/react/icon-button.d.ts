import { type ComponentPropsWithRef, type ReactNode } from "react";
/** An icon from Hugeicons (e.g. `import { Search01Icon } from "@hugeicons/core-free-icons"`) – drawn inline */
export type HugeIcon = readonly (readonly [string, {
    readonly [key: string]: string | number;
}])[];
export type IconButtonProps = Omit<ComponentPropsWithRef<"button">, "children"> & {
    /** The glyph: any element (an inline SVG) or a Hugeicons icon object */
    icon: ReactNode | HugeIcon;
    /** What the button does – read out by screen readers and shown as the tooltip */
    label: string;
    /** ghost: just the icon, a soft wash on hover · secondary: white with a hairline shadow · primary: a dark chip */
    variant?: "ghost" | "secondary" | "primary";
    /** sm: 24 × 24 · md: 28 × 28 – the hit area grows on touch screens */
    size?: "sm" | "md";
    /** Makes it a toggle: true or false sets aria-pressed and keeps it looking pressed while true */
    pressed?: boolean;
};
export declare function IconButton({ icon, label, variant, size, pressed, title, className, type, ...rest }: IconButtonProps): import("react").JSX.Element;
