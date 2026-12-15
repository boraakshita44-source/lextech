import React from 'react';

export function Button({
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  type = 'button',
  ...props
}) {
  return (
    <button
      type={type}
      className={`lt-btn lt-btn-${variant} lt-btn-${size} ${className}`.trim()}
      {...props}
    >
      {children}
    </button>
  );
}
