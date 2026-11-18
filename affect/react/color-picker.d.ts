import { type ComponentPropsWithRef } from "react";
/** A preset: a color, or a color with a name ("Blue") that is read out and shown as its tooltip */
export type ColorPreset = string | {
    value: string;
    label: string;
};
type ValueProps = {
    /** The color as hex – "#0190fe", or "#0190fecc" with opacity. Also takes #rgb and rgb() from outside */
    value?: string;
    /** The starting color when value isn't controlled */
    defaultValue?: string;
    /** Called on every change – while dragging too – with a lowercase hex string */
    onValueChange?: (value: string) => void;
    /** Shows the opacity slider; below 100% the value gets two more digits (#rrggbbaa) */
    alpha?: boolean;
    /** Swatches under the sliders – one press picks one */
    presets?: ColorPreset[];
};
export type ColorPickerPanelProps = Omit<ComponentPropsWithRef<"div">, "defaultValue" | "onChange" | "children"> & ValueProps;
export type ColorPickerProps = Omit<ComponentPropsWithRef<"button">, "value" | "defaultValue" | "onChange" | "children" | "name"> & ValueProps & {
    /** Whether the card is open – leave it out to let the picker handle it */
    open?: boolean;
    /** Open from the start, without taking the focus */
    defaultOpen?: boolean;
    onOpenChange?: (open: boolean) => void;
    /** What the color is for – names the button and the card for screen readers */
    label?: string;
    /** Shows the hex next to the swatch; off: only the swatch */
    showValue?: boolean;
    /** sm 24 · md 28 high */
    size?: "sm" | "md";
    /** Where the card opens; it flips when there is no room */
    side?: "bottom" | "top";
    /** Which edges line up with the button */
    align?: "start" | "end";
    /** Sends the hex with a form */
    name?: string;
};
export declare function ColorPicker({ value: valueProp, defaultValue, onValueChange, alpha, presets, open: openProp, defaultOpen, onOpenChange, label, showValue, size, side, align, name, className, disabled, ref, onClick, ...rest }: ColorPickerProps): import("react").JSX.Element;
export declare function ColorPickerPanel({ value: valueProp, defaultValue, onValueChange, alpha, presets, className, ...rest }: ColorPickerPanelProps): import("react").JSX.Element;
export {};
