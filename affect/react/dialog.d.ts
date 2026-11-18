import { type ComponentPropsWithoutRef, type MouseEvent as ReactMouseEvent, type ReactElement, type ReactNode, type RefObject } from "react";
type TriggerProps = {
    onClick?: (e: ReactMouseEvent<HTMLElement>) => void;
    "aria-haspopup"?: "dialog";
    "aria-expanded"?: boolean;
};
type Shared = Omit<ComponentPropsWithoutRef<"dialog">, "title" | "open" | "children" | "onCancel" | "onClose"> & {
    /** Shows it – pass it with onOpenChange to control it, or leave it out and use trigger */
    open?: boolean;
    /** Open from the start when it isn't controlled */
    defaultOpen?: boolean;
    /** Called with false on Escape, a backdrop press, the × or an action – and with true from the trigger */
    onOpenChange?: (open: boolean) => void;
    /** A button that opens it – it gets the click, aria-haspopup and aria-expanded, and the focus back on close */
    trigger?: ReactElement<TriggerProps>;
    /** The heading – it also names the dialog */
    title: ReactNode;
    /** A quiet line under the title – read out with it */
    description?: ReactNode;
    /** sm: 400px · md: 480px · lg: 720px – never wider than the window */
    size?: "sm" | "md" | "lg";
    /** Any width instead of a size, e.g. 560 or "40rem" */
    width?: number | string;
    /** The control that gets the focus on open – by default the first one in the content, then in the footer */
    initialFocus?: RefObject<HTMLElement | null>;
    /** Stays inside its nearest positioned parent (an app frame, a preview) instead of covering the window */
    contained?: boolean;
};
export type DialogProps = Shared & {
    /** The content – it scrolls when it is taller than the window */
    children?: ReactNode;
    /** The actions, aligned to the end – they stay in view while the content scrolls */
    footer?: ReactNode;
    /** A press on the backdrop closes it */
    closeOnBackdrop?: boolean;
    /** Shows the close × in the corner */
    closeButton?: boolean;
    /** The ×'s accessible name and tooltip */
    closeLabel?: string;
};
export declare function Dialog({ open, defaultOpen, onOpenChange, trigger, title, description, size, width, initialFocus, contained, children, footer, closeOnBackdrop, closeButton, closeLabel, ...rest }: DialogProps): import("react").JSX.Element;
export type AlertDialogProps = Shared & {
    /** More than the description – a list of what goes, a checkbox */
    children?: ReactNode;
    /** The confirm button's label – say what happens, e.g. "Delete agent" */
    confirmLabel?: ReactNode;
    /** The safe button's label – it gets the focus */
    cancelLabel?: ReactNode;
    /** Confirmed – return a promise to keep it open with a busy button until it settles (it stays open if it fails) */
    onConfirm?: () => void | Promise<unknown>;
    /** Cancelled – by the button, Escape or the trigger again */
    onCancel?: () => void;
    /** A red confirm button – for things that can't be undone */
    danger?: boolean;
};
export declare function AlertDialog({ open, defaultOpen, onOpenChange, trigger, title, description, size, width, initialFocus, contained, children, confirmLabel, cancelLabel, onConfirm, onCancel, danger, ...rest }: AlertDialogProps): import("react").JSX.Element;
export {};
