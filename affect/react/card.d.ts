import type { ComponentPropsWithRef, ReactNode } from "react";
type CardElement = "div" | "section" | "article" | "li";
export type CardProps = ComponentPropsWithRef<"div"> & {
    /** The element it renders as – section or article for a landmark-like card, li inside a list of cards */
    as?: CardElement;
    /**
     * The whole card is a click target: it lifts on hover, and a link or button in its title (CardHeader's title)
     * covers the card – other buttons inside stay clickable on their own
     */
    interactive?: boolean;
    /** Shown as picked: a gray fill and a firmer edge. Put aria-pressed or aria-current on the title's button or link */
    selected?: boolean;
};
export declare function Card({ as, interactive, selected, className, children, ...rest }: CardProps): import("react").JSX.Element;
export type CardHeaderProps = Omit<ComponentPropsWithRef<"div">, "title"> & {
    /** The title – text, or a link / button that makes the whole card clickable when the Card is interactive */
    title?: ReactNode;
    /** A quiet line or two under the title */
    description?: ReactNode;
    /** Something small at the start: an icon, a logo, an agent's mark */
    icon?: ReactNode;
    /** Something at the end of the title line: an icon button, a menu, a badge */
    action?: ReactNode;
    /** The title's element – h3 by default; pick the level that fits the page's outline */
    titleAs?: "h2" | "h3" | "h4" | "p";
};
export declare function CardHeader({ title, description, icon, action, titleAs, className, children, ...rest }: CardHeaderProps): import("react").JSX.Element;
export type CardContentProps = ComponentPropsWithRef<"div">;
export declare function CardContent({ className, ...rest }: CardContentProps): import("react").JSX.Element;
export type CardFooterProps = ComponentPropsWithRef<"div">;
/** A row at the bottom: a status or meta on the start, buttons on the end (give the first button margin-inline-start: auto) */
export declare function CardFooter({ className, ...rest }: CardFooterProps): import("react").JSX.Element;
export {};
