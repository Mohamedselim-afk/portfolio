'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, ArrowUpRight, Smartphone, CheckCircle, Shield, Globe } from 'lucide-react';
import { projects } from '@/data/projects';
import { Container } from '@/components/ui';

export function FeaturedProjectSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const [touchEndX, setTouchEndX] = useState<number | null>(null);
  const project = projects[currentIndex];
  const isWebProject = project.category === 'E-commerce' || project.category === 'Web Platform';

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : projects.length - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev < projects.length - 1 ? prev + 1 : 0));
  };

  const onTouchStart = (e: React.TouchEvent) => {
    setTouchEndX(null);
    setTouchStartX(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e: React.TouchEvent) => {
    setTouchEndX(e.targetTouches[0].clientX);
  };

  const onTouchEnd = () => {
    if (touchStartX === null || touchEndX === null) return;
    const distance = touchStartX - touchEndX;
    const minSwipeDistance = 45;
    if (distance > minSwipeDistance) {
      handleNext();
    } else if (distance < -minSwipeDistance) {
      handlePrev();
    }
  };

  return (
    <section id="projects" className="py-16 sm:py-24 border-t border-stone-200/60 dark:border-white/5 relative">
      <Container>
        {/* Nadhir.dev Showcase Card Layout */}
        <div
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEnd}
          className="rounded-3xl border border-stone-200 dark:border-white/10 bg-stone-100/40 dark:bg-[#0c0c11] p-5 sm:p-10 lg:p-12 shadow-2xl transition-all"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Mockup Viewport */}
            <div className="lg:col-span-7 flex flex-col items-center">
              <div className="relative w-full aspect-16/10 rounded-2xl overflow-hidden border border-stone-200/80 dark:border-white/10 bg-white dark:bg-[#14141d] p-4 sm:p-6 flex items-center justify-center shadow-inner group">
                {/* Background artistic mesh wave */}
                <div className="absolute inset-0 bg-gradient-to-tr from-purple-500/10 via-pink-500/5 to-blue-500/10 pointer-events-none" />

                {/* Device Screen UI Mockup (Simulating realistic mobile & web interfaces) */}
                <div className="relative w-full h-full rounded-xl border border-stone-200/70 dark:border-white/10 bg-stone-50 dark:bg-[#1a1a24] p-4 flex flex-col justify-between overflow-hidden shadow-lg">
                  {/* Top Bar */}
                  <div className="flex items-center justify-between pb-3 border-b border-stone-200 dark:border-white/10">
                    <div className="flex items-center gap-2">
                      <div className="w-2.5 h-2.5 rounded-full bg-red-400/80" />
                      <div className="w-2.5 h-2.5 rounded-full bg-yellow-400/80" />
                      <div className="w-2.5 h-2.5 rounded-full bg-green-400/80" />
                      <span className="text-xs font-mono text-stone-500 dark:text-stone-400 ml-2">
                        {project.slug}.{isWebProject ? 'web.app' : 'flutter.app'}
                      </span>
                    </div>
                    <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-600 dark:text-purple-400 border border-purple-500/30">
                      {project.status}
                    </span>
                  </div>

                  {/* Body UI Mockup Preview */}
                  <div className="grid grid-cols-3 gap-1.5 sm:gap-2.5 my-2.5 sm:my-3">
                    <div className="p-2 sm:p-3 rounded-lg bg-white dark:bg-white/5 border border-stone-200/50 dark:border-white/5 space-y-1 sm:space-y-1.5">
                      <div className="w-5 h-5 sm:w-6 sm:h-6 rounded bg-purple-500/20 flex items-center justify-center text-purple-600 dark:text-purple-400">
                        {isWebProject ? (
                          <Globe className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                        ) : (
                          <Smartphone className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                        )}
                      </div>
                      <div className="text-[10px] sm:text-[11px] font-bold text-stone-800 dark:text-white truncate">
                        {project.title}
                      </div>
                      <div className="text-[8px] sm:text-[9px] text-stone-500 dark:text-stone-400 line-clamp-1">
                        {project.role}
                      </div>
                    </div>

                    <div className="p-2 sm:p-3 rounded-lg bg-white dark:bg-white/5 border border-stone-200/50 dark:border-white/5 space-y-1 sm:space-y-1.5">
                      <div className="w-5 h-5 sm:w-6 sm:h-6 rounded bg-pink-500/20 flex items-center justify-center text-pink-600 dark:text-pink-400">
                        <CheckCircle className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                      </div>
                      <div className="text-[10px] sm:text-[11px] font-bold text-stone-800 dark:text-white truncate">
                        Production
                      </div>
                      <div className="text-[8px] sm:text-[9px] text-stone-500 dark:text-stone-400 truncate">
                        {project.category}
                      </div>
                    </div>

                    <div className="p-2 sm:p-3 rounded-lg bg-white dark:bg-white/5 border border-stone-200/50 dark:border-white/5 space-y-1 sm:space-y-1.5">
                      <div className="w-5 h-5 sm:w-6 sm:h-6 rounded bg-blue-500/20 flex items-center justify-center text-blue-600 dark:text-blue-400">
                        <Shield className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                      </div>
                      <div className="text-[10px] sm:text-[11px] font-bold text-stone-800 dark:text-white truncate">
                        Architecture
                      </div>
                      <div className="text-[8px] sm:text-[9px] text-stone-500 dark:text-stone-400 truncate">
                        {isWebProject ? 'Next.js & Cloud' : 'BLoC & Clean'}
                      </div>
                    </div>
                  </div>

                  {/* Feature preview row */}
                  <div className="p-2 sm:p-2.5 rounded-lg bg-white dark:bg-white/5 border border-stone-200/50 dark:border-white/5 flex items-center justify-between text-xs text-stone-600 dark:text-stone-300">
                    <span className="text-[10px] sm:text-[11px] font-medium truncate max-w-[170px] sm:max-w-[300px]">
                      {project.features[0] || project.shortDescription}
                    </span>
                    <span className="text-[9px] sm:text-[10px] font-mono text-purple-600 dark:text-purple-400 font-bold shrink-0">
                      LIVE
                    </span>
                  </div>
                </div>
              </div>

              {/* Slider Controls (Arrow Left/Right + Dots) */}
              <div className="flex items-center justify-center gap-3 sm:gap-6 mt-6 w-full">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous project"
                  className="w-10 h-10 rounded-full border border-stone-300 dark:border-white/10 flex items-center justify-center text-stone-700 dark:text-stone-300 hover:bg-stone-200 dark:hover:bg-white/10 hover:scale-105 active:scale-95 transition-all shrink-0"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>

                {/* Dots with overflow protection */}
                <div className="flex items-center gap-1 sm:gap-1.5 overflow-x-auto max-w-[200px] sm:max-w-none py-1 scrollbar-none px-1">
                  {projects.map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setCurrentIndex(idx)}
                      aria-label={`Go to slide ${idx + 1}`}
                      className={`h-2 rounded-full transition-all duration-300 shrink-0 ${
                        idx === currentIndex
                          ? 'w-5 sm:w-6 bg-purple-600 dark:bg-purple-500'
                          : 'w-2 bg-stone-300 dark:bg-white/20 hover:bg-stone-400 dark:hover:bg-white/40'
                      }`}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next project"
                  className="w-10 h-10 rounded-full border border-stone-300 dark:border-white/10 flex items-center justify-center text-stone-700 dark:text-stone-300 hover:bg-stone-200 dark:hover:bg-white/10 hover:scale-105 active:scale-95 transition-all shrink-0"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              {/* Mobile Swipe Hint */}
              <p className="text-[11px] text-stone-400 dark:text-stone-500 text-center lg:hidden mt-2 font-medium">
                ← Swipe card horizontally to switch projects →
              </p>
            </div>

            {/* Right Project Details (Matching Nadhir.dev Image 3) */}
            <div className="lg:col-span-5 space-y-5 sm:space-y-6">
              <div>
                <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-stone-900 dark:text-white mb-1.5">
                  {project.title}
                </h3>
                <p className="text-sm font-medium text-purple-600 dark:text-purple-400">
                  {project.category} &middot; {project.role}
                </p>
              </div>

              <div className="space-y-2">
                <h4 className="text-base sm:text-lg font-bold text-stone-900 dark:text-white">
                  What Is It ?
                </h4>
                <p className="text-sm text-stone-600 dark:text-stone-300 leading-relaxed">
                  {project.shortDescription}
                </p>
              </div>

              <div className="space-y-2.5">
                <h4 className="text-xs font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                  Tools & Technologies
                </h4>
                <div className="flex flex-wrap gap-1.5 sm:gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs font-medium px-2.5 sm:px-3 py-1 rounded-full border border-stone-200 dark:border-white/15 bg-white dark:bg-white/5 text-stone-800 dark:text-stone-200 shadow-2xs"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-2.5 sm:gap-3">
                <Link
                  href={`/projects/${project.slug}`}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium border border-stone-300 dark:border-white/15 bg-stone-900 dark:bg-white text-white dark:text-stone-950 hover:bg-stone-800 dark:hover:bg-stone-200 hover:scale-102 transition-all shadow-md"
                >
                  <ArrowUpRight className="w-4 h-4" />
                  <span>View Case Study</span>
                </Link>

                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-medium border border-purple-500/30 bg-purple-600/10 hover:bg-purple-600/20 text-purple-600 dark:text-purple-400 transition-all shadow-xs"
                  >
                    <span>Live Platform</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
