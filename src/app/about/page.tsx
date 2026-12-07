import { Metadata } from 'next';
import { GraduationCap, CheckCircle2, ArrowUpRight } from 'lucide-react';
import { Container, SectionHeading, Button } from '@/components/ui';
import { education } from '@/data/experience';
import { TechnicalExpertise } from '@/components/sections/TechnicalExpertise';

export const metadata: Metadata = {
  title: 'About Mohamed Selim',
  description:
    'Background, professional experience, academic honors, and engineering principles of Mohamed Selim.',
};

export default function AboutPage() {
  return (
    <div className="py-16 sm:py-24 space-y-20">
      <Container>
        {/* Header */}
        <div className="max-w-3xl mb-12">
          <SectionHeading
            title="Software Engineer, Mobile Architect, and Problem Solver"
            subtitle="I build resilient mobile applications, enterprise systems, and modern web platforms with an emphasis on maintainable code, testable architecture, and business outcomes."
          />
        </div>

        {/* Narrative & Background */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-8 space-y-6 text-base text-stone-600 dark:text-stone-300 leading-relaxed">
            <h2 className="text-2xl font-bold text-stone-900 dark:text-stone-100 tracking-tight">
              My Engineering Background
            </h2>

            <p>
              I graduated with <span className="font-semibold text-stone-900 dark:text-stone-100">Honors (Excellent)</span> with a B.Sc. in Computer Science from the Higher Technological Institute (HTI), 10th of Ramadan City. My academic work culminated in designing and developing an automated HR Candidate Sorting System that scored and ranked resumes against complex job requirement criteria.
            </p>

            <p>
              Over the past three years of professional development, I have focused deeply on the mobile ecosystem with <span className="font-semibold text-stone-900 dark:text-stone-100">Flutter & Dart</span>, expanding into full-stack backend development with <span className="font-semibold text-stone-900 dark:text-stone-100">ASP.NET Core Web API</span> and PostgreSQL, and frontend web development with <span className="font-semibold text-stone-900 dark:text-stone-100">Next.js & TypeScript</span>.
            </p>

            <p>
              Currently, I serve as a Mobile Developer at <span className="font-semibold text-stone-900 dark:text-stone-100">METLASOFT For Information Technology</span> in Saudi Arabia. In this role, I am the primary front-end engineer responsible for over 10 interconnected enterprise modules powering national Hajj operations management (Mashariq App) and citizen-facing mobile navigation (Hajj App).
            </p>

            <p>
              Prior to METLASOFT, I worked as a freelance software engineer delivering production apps spanning logistics, healthcare inventory, budgeting, agriculture management, and on-demand automotive services.
            </p>

            {/* Core Values */}
            <div className="pt-6 space-y-4">
              <h3 className="text-xl font-bold text-stone-900 dark:text-stone-100 tracking-tight">
                How I Approach Software Engineering
              </h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-blue-600 dark:text-blue-400 mt-0.5 shrink-0" />
                  <div>
                    <span className="font-semibold text-stone-900 dark:text-stone-100">Predictable State Architecture:</span> Using BLoC and Cubit to create deterministic, testable state flows across complex feature sets.
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-blue-600 dark:text-blue-400 mt-0.5 shrink-0" />
                  <div>
                    <span className="font-semibold text-stone-900 dark:text-stone-100">Offline-First Resilience:</span> Building local storage caches (SQLite, Hive) and sync queues so operational applications remain fully functional in field environments with zero connectivity.
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-blue-600 dark:text-blue-400 mt-0.5 shrink-0" />
                  <div>
                    <span className="font-semibold text-stone-900 dark:text-stone-100">Clean Domain Boundaries:</span> Separating presentation, business logic, and data sources so applications scale gracefully without technical debt.
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-blue-600 dark:text-blue-400 mt-0.5 shrink-0" />
                  <div>
                    <span className="font-semibold text-stone-900 dark:text-stone-100">Cross-Disciplinary Mindset:</span> Understanding backend data contracts, database modeling, and product management priorities to deliver complete solutions.
                  </div>
                </li>
              </ul>
            </div>
          </div>

          {/* Sidebar Snapshot */}
          <div className="lg:col-span-4 space-y-6">
            <div className="p-6 rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900/60 shadow-2xs space-y-4">
              <h3 className="text-sm font-bold uppercase tracking-wider text-stone-500">
                At a Glance
              </h3>
              <ul className="space-y-3 text-sm">
                <li className="flex items-center justify-between pb-2 border-b border-stone-100 dark:border-stone-800">
                  <span className="text-stone-500">Location</span>
                  <span className="font-medium text-stone-900 dark:text-stone-100">Cairo, Egypt & Remote</span>
                </li>
                <li className="flex items-center justify-between pb-2 border-b border-stone-100 dark:border-stone-800">
                  <span className="text-stone-500">Current Role</span>
                  <span className="font-medium text-stone-900 dark:text-stone-100">METLASOFT</span>
                </li>
                <li className="flex items-center justify-between pb-2 border-b border-stone-100 dark:border-stone-800">
                  <span className="text-stone-500">Experience</span>
                  <span className="font-medium text-stone-900 dark:text-stone-100">~3 Years Production</span>
                </li>
                <li className="flex items-center justify-between pb-2 border-b border-stone-100 dark:border-stone-800">
                  <span className="text-stone-500">Degree</span>
                  <span className="font-medium text-stone-900 dark:text-stone-100">B.Sc. Computer Science</span>
                </li>
                <li className="flex items-center justify-between">
                  <span className="text-stone-500">Graduation Standing</span>
                  <span className="font-semibold text-emerald-600 dark:text-emerald-400">Honors (Excellent)</span>
                </li>
              </ul>

              <div className="pt-2">
                <Button variant="primary" size="md" href="/contact" className="w-full justify-center">
                  <span>Get in Touch</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Education Highlight */}
        <div className="pt-12 border-t border-stone-200 dark:border-stone-800">
          <h2 className="text-2xl font-bold text-stone-900 dark:text-stone-100 tracking-tight mb-6 flex items-center gap-2">
            <GraduationCap className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            <span>Academic Qualifications</span>
          </h2>
          {education.map((edu) => (
            <div
              key={edu.id}
              className="p-6 rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900/60 max-w-3xl space-y-3"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-stone-900 dark:text-stone-100">
                  {edu.degree}
                </h3>
                <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 border border-emerald-200/60 dark:border-emerald-900/60">
                  {edu.honors}
                </span>
              </div>
              <p className="text-sm text-stone-600 dark:text-stone-400">
                {edu.institution} &middot; {edu.period}
              </p>
              {edu.graduationProject && (
                <p className="text-xs text-stone-500 dark:text-stone-400 pt-2 border-t border-stone-100 dark:border-stone-800">
                  <span className="font-semibold text-stone-800 dark:text-stone-200">Graduation Project: </span>
                  {edu.graduationProject}
                </p>
              )}
            </div>
          ))}
        </div>
      </Container>

      {/* Technical Capabilities Matrix */}
      <TechnicalExpertise />
    </div>
  );
}

