import { createElement } from 'react';

export function Button({
    variant = 'primary',
    size = 'md',
    block = false,
    type = 'button',
    className,
    ...props
}) {
    const classes = ['haluva-button', block && 'haluva-button--block', className]
        .filter(Boolean)
        .join(' ');

    return createElement('button', {
        ...props,
        type,
        className: classes,
        'data-variant': variant,
        'data-size': size,
    });
}
