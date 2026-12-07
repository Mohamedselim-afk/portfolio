'use client';

import { useState, useRef, useEffect } from 'react';
import { Sun, Moon, Monitor, Check } from 'lucide-react';
import { useTheme, type Theme } from '@/components/theme/ThemeProvider';

export function ThemeToggle() {
  const { theme, resolvedTheme, setTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // Close dropdown on click outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const handleSelect = (mode: Theme) => {
    setTheme(mode);
    setIsOpen(false);
  };

  return (
    <div className="relative inline-block text-left" ref={menuRef}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-haspopup="true"
        aria-expanded={isOpen}
        aria-label="Select theme: Light, Dark, or System"
        className="relative inline-flex items-center justify-center whitespace-nowrap rounded-lg text-sm font-medium border border-stone-200 dark:border-white/10 hover:bg-stone-100 dark:hover:bg-white/10 h-10 w-10 bg-gradient-gray transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
      >
        {theme === 'system' ? (
          <Monitor className="h-[1.15rem] w-[1.15rem] text-stone-700 dark:text-stone-300 transition-transform duration-200" />
        ) : resolvedTheme === 'dark' ? (
          <Moon className="h-[1.15rem] w-[1.15rem] text-stone-200 transition-transform duration-200" />
        ) : (
          <Sun className="h-[1.15rem] w-[1.15rem] text-stone-700 transition-transform duration-200" />
        )}
        <span className="sr-only">Toggle theme menu</span>
      </button>

      {isOpen && (
        <div
          role="menu"
          aria-orientation="vertical"
          className="absolute right-0 mt-2 w-36 rounded-xl bg-white/95 dark:bg-stone-900/95 backdrop-blur-md border border-stone-200 dark:border-white/10 shadow-xl py-1.5 z-50 animate-in fade-in zoom-in-95 duration-150"
        >
          <button
            type="button"
            role="menuitem"
            onClick={() => handleSelect('light')}
            className={`w-full flex items-center justify-between px-3 py-2 text-xs font-medium transition-colors ${
              theme === 'light'
                ? 'text-primary dark:text-primary font-semibold bg-stone-100/70 dark:bg-white/10'
                : 'text-stone-700 dark:text-stone-300 hover:bg-stone-100/50 dark:hover:bg-white/5'
            }`}
          >
            <span className="flex items-center gap-2.5">
              <Sun className="w-4 h-4 text-amber-500" />
              <span>Light</span>
            </span>
            {theme === 'light' && <Check className="w-3.5 h-3.5 text-primary" />}
          </button>

          <button
            type="button"
            role="menuitem"
            onClick={() => handleSelect('dark')}
            className={`w-full flex items-center justify-between px-3 py-2 text-xs font-medium transition-colors ${
              theme === 'dark'
                ? 'text-primary dark:text-primary font-semibold bg-stone-100/70 dark:bg-white/10'
                : 'text-stone-700 dark:text-stone-300 hover:bg-stone-100/50 dark:hover:bg-white/5'
            }`}
          >
            <span className="flex items-center gap-2.5">
              <Moon className="w-4 h-4 text-purple-400" />
              <span>Dark</span>
            </span>
            {theme === 'dark' && <Check className="w-3.5 h-3.5 text-primary" />}
          </button>

          <button
            type="button"
            role="menuitem"
            onClick={() => handleSelect('system')}
            className={`w-full flex items-center justify-between px-3 py-2 text-xs font-medium transition-colors ${
              theme === 'system'
                ? 'text-primary dark:text-primary font-semibold bg-stone-100/70 dark:bg-white/10'
                : 'text-stone-700 dark:text-stone-300 hover:bg-stone-100/50 dark:hover:bg-white/5'
            }`}
          >
            <span className="flex items-center gap-2.5">
              <Monitor className="w-4 h-4 text-blue-400" />
              <span>System</span>
            </span>
            {theme === 'system' && <Check className="w-3.5 h-3.5 text-primary" />}
          </button>
        </div>
      )}
    </div>
  );
}
