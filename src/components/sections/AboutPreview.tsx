import { ArrowUpRight, Code, ShieldCheck, Cpu } from 'lucide-react';
import { Container, SectionHeading, Button } from '@/components/ui';

export function AboutPreview() {
  return (
    <section className="py-20 sm:py-24 bg-stone-100/40 dark:bg-stone-900/20 border-t border-stone-200/70 dark:border-stone-800/70">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Story */}
          <div className="lg:col-span-7 space-y-6">
            <SectionHeading
              title="Architecture, Craft, and Product Reliability"
              subtitle="Bridging the gap between software design principles, enterprise business needs, and seamless client experiences."
            />

            <div className="space-y-4 text-base text-stone-600 dark:text-stone-300 leading-relaxed">
              <p>
                I graduated with Honors in Computer Science from the Higher Technological Institute (HTI) and have dedicated the past three years to delivering mission-critical mobile and web systems.
              </p>
              <p>
                At <span className="font-semibold text-stone-900 dark:text-stone-100">METLASOFT</span>, I serve as the primary front-end engineer across 10+ interconnected modules for national Hajj operational platforms, handling complex requirements including offline-first queues, live tracking, and field personnel management.
              </p>
              <p>
                My engineering approach is driven by domain-driven clean architecture, predictable state management using BLoC, and strict type safety across modern tech stacks—from Flutter and Dart to ASP.NET Core and Next.js.
              </p>
            </div>

            <div className="pt-2">
              <Button variant="secondary" size="md" href="/about">
                <span>Read Full Biography & Engineering Philosophy</span>
                <ArrowUpRight className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Right Column: Key Pillars */}
          <div className="lg:col-span-5 grid grid-cols-1 gap-4">
            <div className="p-6 rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900/60 shadow-2xs space-y-2">
              <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center border border-blue-100 dark:border-blue-900/30">
                <Code className="w-5 h-5" />
              </div>
              <h4 className="text-base font-bold text-stone-900 dark:text-stone-100">
                Clean Architecture & BLoC
              </h4>
              <p className="text-xs text-stone-500 dark:text-stone-400 leading-relaxed">
                Structured layers separating presentation, domain, and data layers to guarantee testability, maintainability, and clean code refactoring.
              </p>
            </div>

            <div className="p-6 rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900/60 shadow-2xs space-y-2">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center border border-emerald-100 dark:border-emerald-900/30">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h4 className="text-base font-bold text-stone-900 dark:text-stone-100">
                Enterprise Reliability
              </h4>
              <p className="text-xs text-stone-500 dark:text-stone-400 leading-relaxed">
                Proven experience handling high-stakes field systems with offline sync, local SQLite/Hive caching, and secure authorization flows.
              </p>
            </div>

            <div className="p-6 rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900/60 shadow-2xs space-y-2">
              <div className="w-10 h-10 rounded-xl bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400 flex items-center justify-center border border-purple-100 dark:border-purple-900/30">
                <Cpu className="w-5 h-5" />
              </div>
              <h4 className="text-base font-bold text-stone-900 dark:text-stone-100">
                Full-Stack Integration
              </h4>
              <p className="text-xs text-stone-500 dark:text-stone-400 leading-relaxed">
                Seamless API contracts designed with ASP.NET Core, EF Core, PostgreSQL, and high-performance React/Next.js frontend applications.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
