import Link from 'next/link';
import { Code2, Layers, Palette, ArrowUpRight } from 'lucide-react';
import { Container } from '@/components/ui';

export function DigitalExperiences() {
  return (
    <section className="py-20 sm:py-28 border-t border-stone-200/60 dark:border-white/5 relative">
      <Container>
        {/* Section Header */}
        <div className="mb-14 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-stone-900 dark:text-white mb-3">
            Building Digital Experiences
          </h2>
          <p className="text-base sm:text-lg text-stone-600 dark:text-stone-400 max-w-2xl">
            I specialize in engineering high-performance mobile systems, resilient architectures, and intuitive digital interfaces that stand out.
          </p>
        </div>

        {/* 3 Glassmorphic Cards (Matching Image 4) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {/* Card 1: What I can do */}
          <div className="rounded-3xl border border-stone-200 dark:border-white/10 bg-white/70 dark:bg-[#0d0d12]/90 backdrop-blur-xl p-7 sm:p-8 flex flex-col justify-between shadow-lg dark:shadow-stone-950/40 hover:border-purple-500/40 transition-colors">
            <div className="space-y-5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-purple-500/15 text-purple-600 dark:text-purple-400 flex items-center justify-center border border-purple-500/20">
                  <Code2 className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-stone-900 dark:text-white">
                  What I can do
                </h3>
              </div>

              <p className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed">
                I help design and develop end-to-end software solutions that solve genuine operational challenges:
              </p>

              <ul className="space-y-2 text-xs text-stone-700 dark:text-stone-300">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-500 shrink-0" />
                  <span>Enterprise Mobile App Development</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-500 shrink-0" />
                  <span>Fullstack Web Platforms & Dashboards</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-500 shrink-0" />
                  <span>RESTful API & Backend Integration</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-500 shrink-0" />
                  <span>Offline-First Queues & Local Databases</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-500 shrink-0" />
                  <span>Performance Optimization & Audits</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Card 2: Tools I Use */}
          <div className="rounded-3xl border border-stone-200 dark:border-white/10 bg-white/70 dark:bg-[#0d0d12]/90 backdrop-blur-xl p-7 sm:p-8 flex flex-col justify-between shadow-lg dark:shadow-stone-950/40 hover:border-pink-500/40 transition-colors">
            <div className="space-y-5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-pink-500/15 text-pink-600 dark:text-pink-400 flex items-center justify-center border border-pink-500/20">
                  <Layers className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-stone-900 dark:text-white">
                  Tools I Use
                </h3>
              </div>

              <p className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed">
                I leverage proven tools and architectures to build reliable, maintainable software products:
              </p>

              <div className="space-y-3 text-xs">
                <div>
                  <span className="font-semibold text-stone-900 dark:text-stone-200 block mb-1">
                    Mobile & Frontend:
                  </span>
                  <p className="text-stone-600 dark:text-stone-400">
                    Flutter, Dart, BLoC, Cubit, Next.js, React, TypeScript
                  </p>
                </div>
                <div>
                  <span className="font-semibold text-stone-900 dark:text-stone-200 block mb-1">
                    Backend & Storage:
                  </span>
                  <p className="text-stone-600 dark:text-stone-400">
                    ASP.NET Core Web API, Entity Framework, PostgreSQL, SQLite, Hive
                  </p>
                </div>
                <div>
                  <span className="font-semibold text-stone-900 dark:text-stone-200 block mb-1">
                    Practices & Ecosystem:
                  </span>
                  <p className="text-stone-600 dark:text-stone-400">
                    Git, GitHub, Postman, Agile/Scrum, Firebase FCM
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Card 3: UI/UX & Architecture */}
          <div className="rounded-3xl border border-stone-200 dark:border-white/10 bg-white/70 dark:bg-[#0d0d12]/90 backdrop-blur-xl p-7 sm:p-8 flex flex-col justify-between shadow-lg dark:shadow-stone-950/40 hover:border-blue-500/40 transition-colors">
            <div className="space-y-5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-500/15 text-blue-600 dark:text-blue-400 flex items-center justify-center border border-blue-500/20">
                  <Palette className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-stone-900 dark:text-white">
                  Engineering Principles
                </h3>
              </div>

              <p className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed">
                I believe that software longevity depends on rigorous design standards and user empathy:
              </p>

              <ul className="space-y-2 text-xs text-stone-700 dark:text-stone-300">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0" />
                  <span>Domain-Driven Clean Architecture</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0" />
                  <span>Seamless Mobile UI / UX Interactions</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0" />
                  <span>Responsive & Adaptive Screen Layouts</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0" />
                  <span>Robust State Synchronization & Resilience</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0" />
                  <span>Clean Refactoring & Documented APIs</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* View Projects Button below cards */}
        <div className="flex justify-center sm:justify-end mt-8">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold border border-stone-300 dark:border-white/10 hover:bg-stone-100 dark:hover:bg-white/5 text-stone-700 dark:text-stone-300 transition-colors"
          >
            <span>View All Projects</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </Container>
    </section>
  );
}
