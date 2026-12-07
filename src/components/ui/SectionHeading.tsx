import React from 'react';
import { cn } from '@/lib/utils';

export interface SectionHeadingProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  className?: string;
}

export function SectionHeading({
  title,
  subtitle,
  align = 'left',
  className,
  ...props
}: SectionHeadingProps) {
  const isCentered = align === 'center';

  return (
    <div
      className={cn(
        'mb-12 sm:mb-16',
        isCentered && 'mx-auto text-center',
        className
      )}
      {...props}
    >
      <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-stone-900 dark:text-stone-50">
        {title}
      </h2>
      {subtitle && (
        <p
          className={cn(
            'text-lg text-stone-500 dark:text-stone-400 mt-4 max-w-2xl',
            isCentered && 'mx-auto text-center'
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
