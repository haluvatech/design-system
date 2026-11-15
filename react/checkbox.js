'use client';

import { createElement, useId } from 'react';

export function Checkbox({
    label, description, error, variant = 'plain', indeterminate = false,
    className, 'aria-describedby': describedBy, 'aria-invalid': invalid, ...props
}) {
    const id = useId();
    const descriptionId = description != null ? id + '-description' : undefined;
    const errorId = error != null ? id + '-error' : undefined;
    const descriptions = [describedBy, descriptionId, errorId].filter(Boolean).join(' ');
    return createElement('label', {
        className: ['haluva-checkbox', className].filter(Boolean).join(' '),
        'data-variant': variant,
    },
    createElement('span', { className: 'haluva-checkbox__control' },
        createElement('input', {
            ...props, type: 'checkbox', className: 'haluva-checkbox__input',
            ref: node => { if (node) node.indeterminate = indeterminate; },
            'aria-describedby': descriptions || undefined,
            'aria-invalid': errorId ? true : invalid,
        }),
        createElement('span', { className: 'haluva-checkbox__box', 'aria-hidden': true })),
    createElement('span', null,
        createElement('span', { className: 'haluva-checkbox__label' }, label),
        descriptionId && createElement('span', { className: 'haluva-checkbox__description', id: descriptionId }, description),
        errorId && createElement('span', { className: 'haluva-checkbox__error', id: errorId }, error)));
}
