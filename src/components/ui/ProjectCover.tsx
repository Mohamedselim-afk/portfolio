'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Smartphone, Layers, Globe } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface ProjectCoverProps {
  title: string;
  category: string;
  className?: string;
  aspectRatio?: 'video' | 'square' | 'wide' | 'auto';
  hideHeader?: boolean;
}

interface ThemeConfig {
  bgGradient: string;
  glowGradient: string;
  badgeBg: string;
  badgeText: string;
  badgeBorder: string;
  accentStroke: string;
  accentColor: string;
}

const THEME_PALETTES: ThemeConfig[] = [
  // 0: Blue / Enterprise
  {
    bgGradient: 'from-slate-950 via-blue-950 to-zinc-950',
    glowGradient: 'radial-gradient(circle at 80% 20%, rgba(59, 130, 246, 0.28) 0%, transparent 60%)',
    badgeBg: 'bg-blue-500/15',
    badgeText: 'text-blue-300',
    badgeBorder: 'border-blue-400/30',
    accentStroke: 'rgba(59, 130, 246, 0.18)',
    accentColor: '#3B82F6',
  },
  // 1: Emerald / Pilgrim / Religious
  {
    bgGradient: 'from-slate-950 via-emerald-950 to-zinc-950',
    glowGradient: 'radial-gradient(circle at 80% 20%, rgba(160, 185, 129, 0.28) 0%, transparent 60%)',
    badgeBg: 'bg-emerald-500/15',
    badgeText: 'text-emerald-300',
    badgeBorder: 'border-emerald-400/30',
    accentStroke: 'rgba(16, 185, 129, 0.18)',
    accentColor: '#10B981',
  },
  // 2: Cyan / Logistics / Travel / Aviation
  {
    bgGradient: 'from-slate-950 via-cyan-950 to-zinc-950',
    glowGradient: 'radial-gradient(circle at 80% 20%, rgba(6, 182, 212, 0.28) 0%, transparent 60%)',
    badgeBg: 'bg-cyan-500/15',
    badgeText: 'text-cyan-300',
    badgeBorder: 'border-cyan-400/30',
    accentStroke: 'rgba(6, 182, 212, 0.18)',
    accentColor: '#06B6D4',
  },
  // 3: Rose / Healthcare / Pharmacy
  {
    bgGradient: 'from-slate-950 via-rose-950 to-zinc-950',
    glowGradient: 'radial-gradient(circle at 80% 20%, rgba(244, 63, 94, 0.28) 0%, transparent 60%)',
    badgeBg: 'bg-rose-500/15',
    badgeText: 'text-rose-300',
    badgeBorder: 'border-rose-400/30',
    accentStroke: 'rgba(244, 63, 94, 0.18)',
    accentColor: '#F43F5E',
  },
  // 4: Amber / Finance / Budget
  {
    bgGradient: 'from-slate-950 via-amber-950 to-zinc-950',
    glowGradient: 'radial-gradient(circle at 80% 20%, rgba(245, 158, 11, 0.28) 0%, transparent 60%)',
    badgeBg: 'bg-amber-500/15',
    badgeText: 'text-amber-300',
    badgeBorder: 'border-amber-400/30',
    accentStroke: 'rgba(245, 158, 11, 0.18)',
    accentColor: '#F59E0B',
  },
  // 5: Lime / Agriculture / Mazra3ty
  {
    bgGradient: 'from-slate-950 via-lime-950 to-zinc-950',
    glowGradient: 'radial-gradient(circle at 80% 20%, rgba(132, 204, 22, 0.28) 0%, transparent 60%)',
    badgeBg: 'bg-lime-500/15',
    badgeText: 'text-lime-300',
    badgeBorder: 'border-lime-400/30',
    accentStroke: 'rgba(132, 204, 22, 0.18)',
    accentColor: '#84CC16',
  },
  // 6: Purple / Automotive / Services
  {
    bgGradient: 'from-slate-950 via-purple-950 to-zinc-950',
    glowGradient: 'radial-gradient(circle at 80% 20%, rgba(168, 85, 247, 0.28) 0%, transparent 60%)',
    badgeBg: 'bg-purple-500/15',
    badgeText: 'text-purple-300',
    badgeBorder: 'border-purple-400/30',
    accentStroke: 'rgba(168, 85, 247, 0.18)',
    accentColor: '#A855F7',
  },
  // 7: Amber-Rose / E-commerce (Custom Rugs, Skincare)
  {
    bgGradient: 'from-slate-950 via-rose-950/70 to-amber-950/70',
    glowGradient: 'radial-gradient(circle at 80% 20%, rgba(244, 114, 182, 0.28) 0%, transparent 60%)',
    badgeBg: 'bg-rose-500/15',
    badgeText: 'text-rose-300',
    badgeBorder: 'border-rose-400/30',
    accentStroke: 'rgba(244, 114, 182, 0.2)',
    accentColor: '#F472B6',
  },
  // 8: Indigo-Violet / Web Platform & SaaS
  {
    bgGradient: 'from-slate-950 via-indigo-950 to-zinc-950',
    glowGradient: 'radial-gradient(circle at 80% 20%, rgba(99, 102, 241, 0.28) 0%, transparent 60%)',
    badgeBg: 'bg-indigo-500/15',
    badgeText: 'text-indigo-300',
    badgeBorder: 'border-indigo-400/30',
    accentStroke: 'rgba(99, 102, 241, 0.2)',
    accentColor: '#6366F1',
  },
];

function getThemeForCategory(category: string): ThemeConfig {
  const norm = category.toLowerCase();
  if (norm.includes('e-commerce') || norm.includes('skincare') || norm.includes('rug')) return THEME_PALETTES[7];
  if (norm.includes('web') || norm.includes('platform') || norm.includes('solutions')) return THEME_PALETTES[8];
  if (norm.includes('enterprise') || norm.includes('mashariq')) return THEME_PALETTES[0];
  if (norm.includes('pilgrim') || norm.includes('hajj')) return THEME_PALETTES[1];
  if (norm.includes('airport') || norm.includes('travel') || norm.includes('delivery') || norm.includes('route')) return THEME_PALETTES[2];
  if (norm.includes('vet') || norm.includes('pharmacy') || norm.includes('health')) return THEME_PALETTES[3];
  if (norm.includes('budget') || norm.includes('couple') || norm.includes('fin')) return THEME_PALETTES[4];
  if (norm.includes('farm') || norm.includes('mazra') || norm.includes('agri')) return THEME_PALETTES[5];
  if (norm.includes('wash') || norm.includes('auto') || norm.includes('car')) return THEME_PALETTES[6];

  let hash = 0;
  for (let i = 0; i < category.length; i++) {
    hash = category.charCodeAt(i) + ((hash << 5) - hash);
  }
  return THEME_PALETTES[Math.abs(hash) % THEME_PALETTES.length];
}

const aspectRatioClasses = {
  video: 'aspect-[16/9]',
  wide: 'aspect-[16/10]',
  square: 'aspect-square',
  auto: 'h-full min-h-[220px]',
};

export function ProjectCover({
  title,
  category,
  className,
  aspectRatio = 'auto',
  hideHeader = false,
}: ProjectCoverProps) {
  const theme = getThemeForCategory(category);
  const isWeb =
    category.toLowerCase().includes('commerce') ||
    category.toLowerCase().includes('web') ||
    category.toLowerCase().includes('platform');

  return (
    <div
      className={cn(
        'relative overflow-hidden rounded-2xl bg-gradient-to-br border border-stone-800/80 p-6 sm:p-7 flex flex-col justify-between select-none group',
        theme.bgGradient,
        aspectRatioClasses[aspectRatio],
        className
      )}
      style={{
        backgroundImage: `${theme.glowGradient}, linear-gradient(135deg, rgba(255,255,255,0.03) 0%, transparent 100%)`,
      }}
    >
      {/* Geometric SVG Background Pattern */}
      <svg
        className="absolute inset-0 h-full w-full pointer-events-none opacity-40 transition-opacity duration-300 group-hover:opacity-60"
        xmlns="http://www.w3.org/2000/svg"
        width="100%"
        height="100%"
      >
        <defs>
          <pattern
            id={`grid-pattern-${category.replace(/\s+/g, '-').toLowerCase()}`}
            width="32"
            height="32"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 32 0 L 0 0 0 32"
              fill="none"
              stroke={theme.accentStroke}
              strokeWidth="0.75"
            />
            <circle cx="0" cy="0" r="1.5" fill={theme.accentColor} fillOpacity="0.35" />
          </pattern>
        </defs>
        <rect
          width="100%"
          height="100%"
          fill={`url(#grid-pattern-${category.replace(/\s+/g, '-').toLowerCase()})`}
        />
      </svg>

      {/* Decorative Geometric Rings */}
      <div
        className="absolute -right-12 -bottom-12 w-48 h-48 rounded-full border border-white/5 pointer-events-none transition-transform duration-700 ease-out group-hover:scale-110"
        aria-hidden="true"
      />
      <div
        className="absolute -right-20 -bottom-20 w-64 h-64 rounded-full border border-white/5 pointer-events-none transition-transform duration-700 ease-out group-hover:scale-105"
        aria-hidden="true"
      />

      {/* Top Bar: Category Pill & Platform Indicator (hidden if parent renders floating badges) */}
      {!hideHeader && (
        <div className="relative z-10 flex items-center justify-between gap-3">
          <span
            className={cn(
              'inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold uppercase tracking-wider backdrop-blur-md border shadow-xs transition-colors',
              theme.badgeBg,
              theme.badgeText,
              theme.badgeBorder
            )}
          >
            <span
              className="w-1.5 h-1.5 rounded-full"
              style={{ backgroundColor: theme.accentColor }}
            />
            {category}
          </span>

          <div className="flex items-center gap-1.5 text-stone-400/80 bg-white/5 backdrop-blur-xs px-2.5 py-1 rounded-lg border border-white/5 text-xs font-mono">
            {isWeb ? (
              <>
                <Globe className="w-3.5 h-3.5 text-indigo-400" />
                <span className="hidden xs:inline">Next.js & Web</span>
              </>
            ) : (
              <>
                <Smartphone className="w-3.5 h-3.5 text-stone-400" />
                <span className="hidden xs:inline">Flutter</span>
              </>
            )}
          </div>
        </div>
      )}

      {/* Bottom Content: Project Title & Architecture Type */}
      <div className="relative z-10 mt-8">
        <motion.h3
          className="text-2xl sm:text-3xl font-bold tracking-tight text-white leading-tight text-balance group-hover:text-blue-100 transition-colors"
          layout="position"
        >
          {title}
        </motion.h3>
        <div className="mt-3 flex items-center gap-2 text-stone-400 text-xs font-medium">
          <Layers className="w-3.5 h-3.5 text-stone-500" />
          <span>
            {isWeb ? 'Full-Stack Web Architecture' : 'Mobile Application Architecture'}
          </span>
        </div>
      </div>
    </div>
  );
}

