import type { ReactNode } from 'react';
import clsx from 'clsx';

interface CardProps {
  title?: string;
  subtitle?: string;
  className?: string;
  children: ReactNode;
  action?: ReactNode;
}

export function Card({ title, subtitle, className, children, action }: CardProps) {
  return (
    <div className={clsx('panel p-5', className)}>
      {(title || action) && (
        <div className="flex items-center justify-between mb-4">
          <div>
            {title && <h3 className="font-display text-sm text-text-primary tracking-tightish">{title}</h3>}
            {subtitle && <p className="text-xs text-text-secondary mt-1">{subtitle}</p>}
          </div>
          {action}
        </div>
      )}
      {children}
    </div>
  );
}