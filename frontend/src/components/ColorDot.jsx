import React from 'react';
import { getStoneColorSwatch } from '../utils/stoneColors';

/**
 * Renders a small circular swatch beside a stone color name.
 */
export default function ColorDot({ color, size = 12, className = '', style = {} }) {
  const swatch = getStoneColorSwatch(color);
  if (!swatch) return null;

  return (
    <span
      aria-hidden="true"
      className={className ? `km-color-dot ${className}` : 'km-color-dot'}
      style={{
        display: 'inline-block',
        width: `${size}px`,
        height: `${size}px`,
        borderRadius: '50%',
        background: swatch.background,
        border: `1px solid ${swatch.border}`,
        flexShrink: 0,
        verticalAlign: 'middle',
        boxShadow: '0 1px 2px rgba(0, 0, 0, 0.08)',
        ...style,
      }}
    />
  );
}
