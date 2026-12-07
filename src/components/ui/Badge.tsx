import React from 'react';
import { cn } from '@/lib/utils';

export type BadgeVariant = 'default' | 'accent' | 'outline';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  children: React.ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

const badgeVariants: Record<BadgeVariant, string> = {
  default: 'bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300',
  accent: 'bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-300',
  outline: 'border border-stone-200 dark:border-stone-700 text-stone-600 dark:text-stone-400',
};

export function Badge({
  children,
  variant = 'default',
  className,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-3 py-1 text-xs font-medium transition-colors select-none',
        badgeVariants[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
