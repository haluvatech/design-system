import { type ComponentPropsWithRef } from "react";
export type KbdPlatform = "mac" | "other";
export type KbdProps = ComponentPropsWithRef<"kbd"> & {
    /**
     * One key or a combo, e.g. "esc" or ["mod", "K"]. Named keys: mod, cmd, ctrl, alt (option), shift, enter, esc, tab,
     * space, backspace, delete, up, down, left, right, pageup, pagedown, home, end – anything else is shown as it is.
     * Leave it out to show the children as one plain key.
     */
    keys?: string | readonly string[];
    /** sm: 16px high, 10.5px text – in menus and hints · md: 20px high, 12px text – in lists and help */
    size?: "sm" | "md";
    /** Draw the keys for a Mac (⌘ ⌥ ⇧) or for Windows and Linux (Ctrl, Alt, Shift) – found out on its own when left out */
    platform?: KbdPlatform;
};
export declare function Kbd({ keys, size, platform, className, children, ...rest }: KbdProps): import("react").JSX.Element | null;
