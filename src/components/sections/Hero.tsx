'use client';

import Image from 'next/image';
import Link from 'next/link';
import { AtSign, Download, GalleryHorizontalEnd } from 'lucide-react';
import { siteConfig } from '@/data/siteConfig';
import { withBasePath } from '@/lib/utils';

export function Hero() {
  return (
    <div className="bg-square-pattern bg-repeat bg-50 text-start w-full relative">
      <div className="flex justify-center items-center p-6 min-h-[calc(100vh-80px)] mx-auto mesh-gradient-center overflow-hidden">
        <div className="grid grid-cols-1 relative z-10">
          {/* Avatar + Headline Row (Side by side on md screens) */}
          <div className="flex flex-col md:flex-row md:items-center gap-8 sm:gap-10 pb-8">
            <div className="relative group shrink-0 w-fit">
              <div className="absolute -inset-1.5 bg-gradient-to-r from-purple-600/30 via-pink-500/20 to-blue-500/30 rounded-full blur-xl opacity-70 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              <Image
                alt="Photo of Mohamed Selim"
                width={160}
                height={160}
                priority
                className="relative w-28 h-28 sm:w-32 sm:h-32 md:w-36 md:h-36 object-contain drop-shadow-2xl transition-transform duration-300 group-hover:scale-105"
                src={withBasePath('/avatar.png')}
              />
            </div>
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight">
              Hey, I&apos;m <span className="gradient-text">Mohamed</span>
              <span className="inline-block ml-2">✨</span>
              <br />
              A <span className="gradient-text">Software Developer</span>
            </h1>
          </div>

          {/* Bio paragraph with bold keywords */}
          <p className="text-lg md:text-xl max-w-[750px] text-stone-700 dark:text-stone-300 leading-relaxed">
            A <span className="font-bold text-stone-900 dark:text-white">fullstack developer</span> with solid foundations in{' '}
            <span className="font-bold tracking-[-0.04px] text-stone-900 dark:text-white">mobile architecture.</span>
            <br />
            Passionate about crafting seamless user experiences, I thrive at the intersection of creativity and functionality.
          </p>

          {/* Action dock */}
          <div className="flex flex-col gap-6 lg:gap-0 lg:flex-row lg:items-center justify-between max-w-[750px] mt-8">
            <div className="flex flex-wrap sm:flex-nowrap gap-2.5 sm:gap-4">
              <a
                className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium border border-stone-200 dark:border-white/10 bg-background hover:bg-stone-100 dark:hover:bg-white/10 h-10 px-4 py-2 shadow-xl transition-colors flex-1 sm:flex-initial"
                href={`mailto:${siteConfig.email}`}
              >
                <AtSign className="mr-2 h-5 w-5" />
                Contact Me
              </a>
              <Link
                className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium border border-stone-200 dark:border-white/10 bg-background hover:bg-stone-100 dark:hover:bg-white/10 h-10 px-4 py-2 shadow-xl transition-colors flex-1 sm:flex-initial"
                href="#projects"
              >
                <GalleryHorizontalEnd className="mr-2 h-5 w-5" />
                View Projects
              </Link>
              <a
                className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium border border-stone-200 dark:border-white/10 bg-background hover:bg-stone-100 dark:hover:bg-white/10 h-10 px-4 py-2 shadow-xl transition-colors flex-1 sm:flex-initial"
                href={withBasePath('/Mohamed_Selim_CV.pdf')}
                download="Mohamed_Selim_CV.pdf"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Download className="mr-2 h-5 w-5" />
                Download CV
              </a>
            </div>

            <div className="shrink-0 w-[1px] bg-stone-300 dark:bg-white/20 h-4 hidden lg:block" />

            {/* Social Icons row */}
            <div className="flex items-center justify-center sm:justify-start pb-6 sm:pb-0 px-2 sm:px-5 gap-6 sm:gap-8 text-xl text-stone-600 dark:text-stone-300">
              <a
                href={siteConfig.social.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="hover:text-black dark:hover:text-white transition-colors"
                title="GitHub Profile"
              >
                <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 16 16" height="1.2em" width="1.2em" xmlns="http://www.w3.org/2000/svg">
                  <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8" />
                </svg>
              </a>

              <a
                href={siteConfig.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                title="LinkedIn Profile"
              >
                <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 16 16" height="1.2em" width="1.2em" xmlns="http://www.w3.org/2000/svg">
                  <path d="M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854zm4.943 12.248V6.169H2.542v7.225zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248S2.4 3.226 2.4 3.934c0 .694.521 1.248 1.327 1.248zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016l.016-.025V6.169h-2.4c.03.678 0 7.225 0 7.225z" />
                </svg>
              </a>

              <a
                href={`mailto:${siteConfig.email}`}
                aria-label="Direct Email"
                className="hover:text-purple-600 dark:hover:text-purple-400 transition-colors"
                title="Send Email"
              >
                <AtSign className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
