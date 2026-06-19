import clsx from 'clsx';
import type { ReactNode } from 'react';

interface BadgeProps {
  variant?: 'default' | 'green' | 'red';
  children: ReactNode;
  className?: string;
}

export function Badge({ variant = 'default', children, className }: BadgeProps) {
  return (
    <span
      className={clsx(
        'chip',
        variant === 'green' && 'chip-green',
        variant === 'red' && 'chip-red',
        className,
      )}
    >
      {children}
    </span>
  );
}