'use client';

import { createElement, useEffect, useRef } from 'react';
import { enhanceSelect } from '../styles/select.js';

export function SelectEnhancement({ children }) {
    const host = useRef(null);
    const controller = useRef(null);
    const eligible = !children.props.multiple && !(Number(children.props.size) > 1);
    useEffect(() => {
        const select = host.current.querySelector('select');
        controller.current = eligible ? enhanceSelect(select) : null;
        return () => { controller.current?.destroy(); };
    }, [eligible]);
    useEffect(() => { controller.current?.sync(); });
    return createElement('div', { className: 'haluva-select', ref: host }, children);
}
