import React from 'react';
import { cn } from '@/lib/utils';

export type ContainerSize = 'default' | 'narrow' | 'wide';

export interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  size?: ContainerSize;
  as?: React.ElementType;
}

const containerSizes: Record<ContainerSize, string> = {
  narrow: 'max-w-4xl',
  default: 'max-w-6xl',
  wide: 'max-w-7xl',
};

export function Container({
  children,
  className,
  size = 'default',
  as: Component = 'div',
  ...props
}: ContainerProps) {
  return (
    <Component
      className={cn(
        'mx-auto px-4 sm:px-6 lg:px-8 w-full',
        containerSizes[size],
        className
      )}
      {...props}
    >
      {children}
    </Component>
  );
}
