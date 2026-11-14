import type { ComponentPropsWithoutRef, ReactElement } from 'react';

export interface ButtonProps extends ComponentPropsWithoutRef<'button'> {
    variant?: 'primary' | 'secondary' | 'ghost' | 'destructive';
    size?: 'sm' | 'md' | 'lg';
    block?: boolean;
}

export function Button(props: ButtonProps): ReactElement;
