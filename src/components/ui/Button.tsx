import React, { forwardRef } from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  href?: string;
  target?: string;
  rel?: string;
  download?: boolean | string;
}

export const buttonVariants = {
  base: 'inline-flex items-center justify-center font-medium rounded-xl transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none active:scale-[0.98] select-none cursor-pointer',
  variant: {
    primary:
      'bg-blue-600 hover:bg-blue-700 text-white shadow-xs',
    secondary:
      'border border-stone-300 dark:border-stone-700 hover:bg-stone-100 dark:hover:bg-stone-800 text-stone-800 dark:text-stone-200',
    ghost:
      'text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800',
  },
  size: {
    sm: 'text-xs px-3 py-1.5 gap-1.5',
    md: 'text-sm px-4 py-2 gap-2',
    lg: 'text-base px-5 py-2.5 sm:px-6 sm:py-3 gap-2.5',
  },
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = 'primary',
      size = 'md',
      href,
      target,
      rel,
      download,
      children,
      disabled,
      type = 'button',
      ...props
    },
    ref
  ) => {
    const computedClassName = cn(
      buttonVariants.base,
      buttonVariants.variant[variant],
      buttonVariants.size[size],
      className
    );

    if (href && !disabled) {
      const isExternal = href.startsWith('http://') || href.startsWith('https://');
      const safeRel = rel ?? (target === '_blank' || isExternal ? 'noopener noreferrer' : undefined);

      return (
        <Link
          href={href}
          target={target}
          rel={safeRel}
          download={download}
          className={computedClassName}
          {...(props as unknown as React.AnchorHTMLAttributes<HTMLAnchorElement>)}
        >
          {children}
        </Link>
      );
    }

    return (
      <button
        ref={ref}
        type={type}
        disabled={disabled}
        className={computedClassName}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';
