import type { ComponentPropsWithoutRef, ReactElement, ReactNode } from 'react';

export interface ButtonProps extends ComponentPropsWithoutRef<'button'> {
    variant?: 'primary' | 'secondary' | 'ghost' | 'destructive';
    size?: 'sm' | 'md' | 'lg';
    block?: boolean;
}

export function Button(props: ButtonProps): ReactElement;


export function Text(props: ComponentPropsWithoutRef<'p'> & {
    as?: 'p' | 'span' | 'div' | 'label' | 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
    variant?: 'body' | 'caption' | 'label' | 'title' | 'display';
    muted?: boolean;
    htmlFor?: string;
}): ReactElement;

export function Badge(props: ComponentPropsWithoutRef<'span'> & {
    variant?: 'neutral' | 'success' | 'warning' | 'caution' | 'danger' | 'info';
    appearance?: 'soft' | 'solid' | 'outline';
}): ReactElement;

export function Card(props: ComponentPropsWithoutRef<'section'> & {
    header?: ReactNode;
    footer?: ReactNode;
}): ReactElement;

interface FieldProps {
    label?: string;
    hint?: string;
    error?: string;
    fieldClassName?: string;
}

export function Input(props: Omit<ComponentPropsWithoutRef<'input'>, 'children'> & FieldProps & { leading?: ReactNode; trailing?: ReactNode }): ReactElement;
export function Select(props: ComponentPropsWithoutRef<'select'> & FieldProps & { leading?: ReactNode; trailing?: ReactNode }): ReactElement;
export function Textarea(props: ComponentPropsWithoutRef<'textarea'> & FieldProps): ReactElement;

export function AppShell(props: ComponentPropsWithoutRef<'div'> & {
    variant?: 'flat' | 'inset';
    workArea?: ReactNode;
    workAreaLabel?: string;
    brand?: ReactNode;
    brandActions?: ReactNode;
    actions?: ReactNode;
    navigation?: ReactNode;
    contextNavigation?: ReactNode;
    mobileNavigation?: ReactNode;
    heading?: ReactNode;
    breadcrumbs?: ReactNode;
    contentId?: string;
    navigationLabel?: string;
    contextLabel?: string;
    menuLabel?: string;
    skipLabel?: string;
    sidebarCollapsed?: boolean;
    onSidebarCollapsedChange?: (collapsed: boolean) => void;
    sidebarCollapseLabel?: string;
    sidebarExpandLabel?: string;
    sidebarFooter?: ReactNode;
    mobileSidebarFooter?: ReactNode;
    mobileOpen?: boolean;
    onMobileOpenChange?: (open: boolean) => void;
    drawerHeader?: ReactNode;
}): ReactElement;

export function NavItem(props: ComponentPropsWithoutRef<'a'> & {
    href: string;
    icon?: ReactNode;
    active?: boolean;
}): ReactElement;

export function NavGroup(props: ComponentPropsWithoutRef<'div'> & {
    label?: ReactNode;
}): ReactElement;

export function Checkbox(props: Omit<ComponentPropsWithoutRef<'input'>, 'children' | 'type'> & {
    label: ReactNode;
    description?: ReactNode;
    error?: ReactNode;
    variant?: 'plain' | 'card';
    indeterminate?: boolean;
}): ReactElement;

export function DataGrid(props: ComponentPropsWithoutRef<'div'> & {
    label: string;
    footer?: ReactNode;
}): ReactElement;

export function Switch(props: Omit<ComponentPropsWithoutRef<'input'>, 'type' | 'children'> & {
    label: ReactNode;
    description?: ReactNode;
    placement?: 'start' | 'end';
}): ReactElement;

export function Separator(props: Omit<ComponentPropsWithoutRef<'div'>, 'children'> & {
    orientation?: 'horizontal' | 'vertical';
    decorative?: boolean;
    label?: ReactNode;
}): ReactElement;

export function Skeleton(props: Omit<ComponentPropsWithoutRef<'span'>, 'children'> & {
    variant?: 'line' | 'circle';
}): ReactElement;

export function EmptyState(props: Omit<ComponentPropsWithoutRef<'div'>, 'title' | 'children'> & {
    title: ReactNode;
    description?: ReactNode;
    icon?: ReactNode;
    action?: ReactNode;
    framed?: boolean;
    heading?: 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
}): ReactElement;
