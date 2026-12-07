'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { MSLogoIcon } from '@/components/ui';
import { navLinks } from '@/data/navigation';
import { ThemeToggle } from './ThemeToggle';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const isLinkActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  return (
    <header className="flex place-items-center sticky top-0 z-50 py-4 h-[80px] bg-background/80 backdrop-blur-md border-b border-stone-200/40 dark:border-white/5" role="banner">
      <div className="w-full mx-auto flex justify-between items-center px-5 sm:px-12 xl:px-40">
        <div className="flex items-center gap-8 lg:gap-12">
          {/* Logo with MS Monogram */}
          <Link className="flex items-center gap-2.5 group" aria-label="Home" href="/">
            <MSLogoIcon className="w-8 h-8 group-hover:scale-105 transition-transform shrink-0" />
            <div className="text-xl sm:text-2xl font-bold gradient-text truncate">Mohamed.dev</div>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex gap-4 lg:gap-6 items-center" role="navigation">
            {navLinks.map((link) => {
              const active = isLinkActive(link.href);
              return (
                <Link
                  key={link.href}
                  className={`inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm transition-colors h-9 px-3 py-1.5 ${
                    active
                      ? 'text-stone-900 dark:text-white font-semibold bg-stone-100 dark:bg-white/10'
                      : 'text-stone-600 dark:text-stone-400 font-medium hover:text-stone-900 dark:hover:text-white hover:bg-stone-50 dark:hover:bg-white/5'
                  }`}
                  href={link.href}
                  aria-current={active ? 'page' : undefined}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Theme Toggle & Mobile Menu Trigger */}
        <div className="flex items-center gap-3">
          <ThemeToggle />

          <button
            className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium border border-stone-200 dark:border-white/10 h-10 w-10 md:hidden bg-gradient-gray focus:outline-none focus:ring-2 focus:ring-purple-500"
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isOpen}
            type="button"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="absolute top-[80px] left-0 w-full bg-background/95 backdrop-blur-xl border-b border-stone-200 dark:border-white/10 p-5 flex flex-col gap-2 md:hidden shadow-xl animate-in slide-in-from-top-2 duration-150">
          {navLinks.map((link) => {
            const active = isLinkActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`px-4 py-2.5 rounded-lg text-sm transition-colors ${
                  active
                    ? 'text-stone-900 dark:text-white font-semibold bg-stone-100 dark:bg-white/10'
                    : 'text-stone-600 dark:text-stone-400 font-medium hover:bg-stone-100 dark:hover:bg-white/5'
                }`}
                aria-current={active ? 'page' : undefined}
              >
                {link.label}
              </Link>
            );
          })}
        </div>
      )}
    </header>
  );
}

