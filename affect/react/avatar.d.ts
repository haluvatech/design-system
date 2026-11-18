import { type ComponentPropsWithRef } from "react";
export type AvatarSize = 20 | 24 | 32 | 40;
export type AvatarProps = Omit<ComponentPropsWithRef<"span">, "children"> & {
    /** Who it is – the initials, the accessible name and the color come from it */
    name?: string;
    /** The picture; while it loads, and when it fails, the initials show instead */
    src?: string;
    /** 20, 24, 32 or 40 pixels */
    size?: AvatarSize;
    /** circle: people · square: a rounded square for workspaces, teams and agents */
    shape?: "circle" | "square";
    /** A dot on the corner: online green, away amber, busy red – also read out after the name */
    status?: "online" | "away" | "busy";
    /** person: picture or initials · agent: the agent's pixel mark, never initials */
    kind?: "person" | "agent";
    /** What the color and an agent's pattern are made from, e.g. a user or agent id – the name when left out */
    seed?: string;
    /** agent: the mark's color – blue when left out */
    color?: string;
    /** agent: the mark twinkles in a wave while the agent works */
    working?: boolean;
};
export declare function Avatar({ name, src, size, shape, status, kind, seed, color, working, className, style, ...rest }: AvatarProps): import("react").JSX.Element;
export type AvatarGroupProps = ComponentPropsWithRef<"div"> & {
    /** How many avatars show before the rest becomes +N */
    max?: number;
    /** The size of every avatar in the group and of the +N */
    size?: AvatarSize;
    /** How many there are in all, when you pass only the first few – +N counts from it */
    total?: number;
};
/** Avatars that overlap, each cut out of the one before by a ring in the background color, ending in +N */
export declare function AvatarGroup({ max, size, total, className, children, ...rest }: AvatarGroupProps): import("react").JSX.Element;
