import { type ComponentPropsWithRef, type ReactElement, type ReactNode } from "react";
/** What the field hands its control – spread it onto the element that takes focus */
export type FormFieldControlProps = {
    id: string;
    "aria-describedby"?: string;
    "aria-invalid"?: true;
    "aria-required"?: true;
    /** The label's id – for controls a <label> can't name, like a radio group: pass it as aria-labelledby */
    labelId: string;
    disabled?: boolean;
};
export type FormFieldProps = Omit<ComponentPropsWithRef<"div">, "children"> & {
    /** Shown above the control and tied to it */
    label?: ReactNode;
    /** A quiet line under the control – the error takes its place while there is one */
    hint?: ReactNode;
    /** Marks the control invalid and shows this under it, in place of the hint; true marks it without a message */
    error?: ReactNode;
    /** A small mark after the label, and aria-required on the control */
    required?: boolean;
    /** "Optional" next to the label – for forms where most fields are required */
    optional?: boolean;
    /** Under the control at the end, e.g. "12/40" – read out with the hint */
    counter?: ReactNode;
    /** Dims the field and disables the control */
    disabled?: boolean;
    /** The control's id – it keeps its own id if it has one, otherwise one is made up */
    htmlFor?: string;
    /** One control element – it gets the ids and aria attributes – or a function that spreads them where they belong */
    children: ReactElement | ((control: FormFieldControlProps) => ReactNode);
};
export declare function FormField({ label, hint, error, required, optional, counter, disabled, htmlFor, className, children, ...rest }: FormFieldProps): import("react").JSX.Element;
