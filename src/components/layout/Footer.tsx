import Link from 'next/link';
import { siteConfig } from '@/data/siteConfig';
import { LogoIcon, GithubIcon, LinkedinIcon, XIcon, GlobeIcon } from '@/components/ui';

export function Footer() {
  const currentYear = 2026;

  return (
    <footer className="w-full border-t border-stone-200/60 dark:border-white/5 bg-stone-50/50 dark:bg-[#070709] py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-stone-200/60 dark:border-white/5">
          {/* Identity & location */}
          <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 text-center sm:text-left">
            <Link href="/" className="flex items-center gap-2 font-bold text-base text-stone-900 dark:text-white">
              <LogoIcon className="w-5 h-5" />
              <span>Mohamed Selim</span>
            </Link>
            <span className="hidden sm:inline text-stone-300 dark:text-white/20">&middot;</span>
            <div className="flex items-center gap-1.5 text-xs text-stone-500 dark:text-stone-400">
              <span>🇪🇬</span>
              <span>Based in Cairo, Egypt & KSA</span>
            </div>
          </div>

          {/* Credits */}
          <div className="text-xs text-stone-500 dark:text-stone-400 text-center md:text-right">
            Website Built with Next.js, TypeScript and Tailwind CSS.
          </div>
        </div>

        {/* Bottom copyright & social icons */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-400">
          <p>© {currentYear} Mohamed Selim. All rights reserved.</p>

          <div className="flex items-center gap-3">
            <a
              href={siteConfig.social.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="w-8 h-8 rounded-lg flex items-center justify-center text-stone-500 hover:text-stone-900 dark:hover:text-white hover:bg-stone-100 dark:hover:bg-white/5 transition-colors"
            >
              <GithubIcon className="w-4 h-4" />
            </a>

            <a
              href={siteConfig.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="w-8 h-8 rounded-lg flex items-center justify-center text-stone-500 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-stone-100 dark:hover:bg-white/5 transition-colors"
            >
              <LinkedinIcon className="w-4 h-4" />
            </a>

            <a
              href={`mailto:${siteConfig.email}`}
              aria-label="Direct Email"
              className="w-8 h-8 rounded-lg flex items-center justify-center text-stone-500 hover:text-purple-600 dark:hover:text-purple-400 hover:bg-stone-100 dark:hover:bg-white/5 transition-colors"
            >
              <GlobeIcon className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
