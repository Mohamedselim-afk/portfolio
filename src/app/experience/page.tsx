import type { Metadata } from 'next';
import Link from 'next/link';
import {
  Briefcase,
  GraduationCap,
  Calendar,
  MapPin,
  Award,
  ArrowRight,
  ArrowUpRight,
  ExternalLink,
  Mail,
} from 'lucide-react';
import { experiences, education } from '@/data/experience';
import { Container } from '@/components/ui';
import { siteConfig } from '@/data/siteConfig';

export const metadata: Metadata = {
  title: 'Professional Journey & Experience | Mohamed Selim',
  description:
    'Explore Mohamed Selim’s verified engineering experience at METLASOFT, production Flutter mobile applications, freelance systems, and academic honors.',
};

export default function ExperiencePage() {
  return (
    <div className="py-16 sm:py-24 relative overflow-hidden">
      {/* Background square pattern & soft aura */}
      <div className="absolute inset-0 bg-square-pattern opacity-60 pointer-events-none" />
      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-purple-500/10 rounded-full blur-[120px] pointer-events-none" />

      <Container className="relative z-10">
        {/* Page Header */}
        <div className="max-w-3xl mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-600 dark:text-purple-400 text-xs font-semibold uppercase tracking-wider mb-4">
            <Briefcase className="w-3.5 h-3.5" />
            <span>Career & Academic Journey</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-stone-900 dark:text-white mb-4">
            Professional <span className="gradient-text">Journey</span>
          </h1>
          <p className="text-lg text-stone-600 dark:text-stone-300 leading-relaxed">
            A comprehensive, verifiable track record in designing and delivering enterprise mobile systems, mission-critical operations modules, and resilient client-facing applications.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-10">
          {/* Work Experience Column (2 cols on lg) */}
          <div className="lg:col-span-2 space-y-8">
            <div className="flex items-center gap-3 pb-2 border-b border-stone-200 dark:border-white/10">
              <Briefcase className="w-5 h-5 text-purple-600 dark:text-purple-400" />
              <h2 className="text-2xl font-bold text-stone-900 dark:text-white">
                Work Experience
              </h2>
            </div>

            <div className="relative ml-2 sm:ml-0 pl-6 sm:pl-8 border-l-2 border-stone-200 dark:border-stone-800 space-y-12">
              {experiences.map((exp) => (
                <div key={exp.id} className="relative group">
                  {/* Timeline dot */}
                  <span className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-3.5 h-3.5 rounded-full border-2 border-white dark:border-stone-900 bg-purple-600 dark:bg-purple-400 shadow-sm" />

                  <div className="space-y-4 rounded-2xl border border-stone-200 dark:border-white/10 bg-white/70 dark:bg-[#0c0c11]/80 backdrop-blur-md p-6 sm:p-7 shadow-sm hover:border-purple-500/40 transition-colors">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-xl font-bold text-stone-900 dark:text-white">
                        {exp.role}
                      </h3>
                      <div className="flex items-center gap-1.5 text-xs font-medium text-stone-600 dark:text-stone-400 bg-stone-100 dark:bg-white/5 border border-stone-200 dark:border-white/10 px-3 py-1 rounded-full">
                        <Calendar className="w-3.5 h-3.5 text-purple-500" />
                        <span>{exp.period}</span>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm font-medium">
                      <span className="text-purple-600 dark:text-purple-400 font-semibold">
                        {exp.company}
                      </span>
                      <span className="flex items-center gap-1 text-xs text-stone-500">
                        <MapPin className="w-3.5 h-3.5" />
                        {exp.location}
                      </span>
                    </div>

                    <p className="text-sm text-stone-600 dark:text-stone-300 leading-relaxed">
                      {exp.description}
                    </p>

                    {/* Key System Modules & Solutions */}
                    {exp.projects && exp.projects.length > 0 && (
                      <div className="pt-3 space-y-3 border-t border-stone-100 dark:border-white/5">
                        <p className="text-xs font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                          Production Modules & Responsibilities
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {exp.projects.map((p) => (
                            <div
                              key={p.name}
                              className="p-3.5 rounded-xl border border-stone-200/80 dark:border-white/5 bg-stone-50/70 dark:bg-white/[0.02] flex flex-col justify-between"
                            >
                              <div>
                                <div className="flex items-center justify-between gap-1.5 mb-1.5">
                                  <div className="font-semibold text-xs text-stone-900 dark:text-white">
                                    {p.name}
                                  </div>
                                  <div className="flex items-center gap-2 shrink-0">
                                    {p.slug && (
                                      <Link
                                        href={`/projects/${p.slug}`}
                                        className="text-[11px] text-purple-600 dark:text-purple-400 hover:text-purple-700 dark:hover:text-purple-300 font-medium inline-flex items-center gap-0.5 transition-colors"
                                        title="View Case Study"
                                      >
                                        <span>Case Study</span>
                                        <ArrowUpRight className="w-3 h-3" />
                                      </Link>
                                    )}
                                    {p.liveUrl && (
                                      <a
                                        href={p.liveUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-[11px] text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 dark:hover:text-emerald-300 font-medium inline-flex items-center gap-0.5 transition-colors"
                                        title="View Live Platform"
                                      >
                                        <span>Live</span>
                                        <ExternalLink className="w-3 h-3" />
                                      </a>
                                    )}
                                  </div>
                                </div>
                                <p className="text-xs text-stone-500 dark:text-stone-400 line-clamp-2 mb-2.5 leading-relaxed">
                                  {p.description}
                                </p>
                              </div>
                              <div className="flex flex-wrap gap-1 mt-auto">
                                {p.techStack.map((t) => (
                                  <span
                                    key={t}
                                    className="text-[10px] font-mono px-2 py-0.5 rounded bg-stone-200/70 dark:bg-white/5 text-stone-700 dark:text-stone-300"
                                  >
                                    {t}
                                  </span>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Education & Academic Honors Column (1 col on lg) */}
          <div className="space-y-8">
            <div className="flex items-center gap-3 pb-2 border-b border-stone-200 dark:border-white/10">
              <GraduationCap className="w-5 h-5 text-purple-600 dark:text-purple-400" />
              <h2 className="text-2xl font-bold text-stone-900 dark:text-white">
                Education
              </h2>
            </div>

            {education.map((edu) => (
              <div
                key={edu.id}
                className="rounded-2xl border border-stone-200 dark:border-white/10 bg-white/70 dark:bg-[#0c0c11]/80 backdrop-blur-md p-6 space-y-4 shadow-sm"
              >
                <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 text-xs font-semibold uppercase tracking-wider">
                  <Award className="w-4 h-4" />
                  <span>{edu.honors}</span>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-stone-900 dark:text-white">
                    {edu.degree}
                  </h3>
                  <p className="text-sm font-medium text-stone-600 dark:text-stone-400 mt-0.5">
                    {edu.institution}
                  </p>
                </div>

                <div className="flex items-center gap-3 text-xs text-stone-500 dark:text-stone-400">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    {edu.period}
                  </span>
                  <span>&middot;</span>
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5" />
                    {edu.location}
                  </span>
                </div>

                {edu.graduationProject && (
                  <div className="pt-3 border-t border-stone-100 dark:border-white/5 text-xs text-stone-600 dark:text-stone-300">
                    <span className="font-semibold text-stone-900 dark:text-white block mb-1">
                      Graduation Project:
                    </span>
                    <p className="leading-relaxed">{edu.graduationProject}</p>
                  </div>
                )}
              </div>
            ))}

            {/* Quick Principles Card */}
            <div className="rounded-2xl border border-purple-200 dark:border-purple-900/40 bg-purple-50/50 dark:bg-purple-950/10 p-6 space-y-3">
              <h3 className="text-sm font-bold text-purple-900 dark:text-purple-200">
                Core Engineering Focus
              </h3>
              <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
                Specializing in robust architectural patterns (BLoC/Cubit, Clean Architecture), real-time services, offline resilience, and mission-critical enterprise workflows for large user bases.
              </p>
              <div className="pt-2">
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-purple-600 dark:text-purple-400 hover:text-purple-700 transition-colors"
                >
                  <span>Explore Case Studies</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* Direct Connect Action */}
            <div className="rounded-2xl border border-stone-200 dark:border-white/10 bg-white/70 dark:bg-[#0c0c11]/80 backdrop-blur-md p-6 space-y-3">
              <h3 className="text-sm font-bold text-stone-900 dark:text-white">
                Let&apos;s Connect
              </h3>
              <p className="text-xs text-stone-600 dark:text-stone-400">
                Interested in discussing an engineering role or technical collaboration?
              </p>
              <a
                href={`mailto:${siteConfig.email}`}
                className="inline-flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-xl bg-stone-900 dark:bg-white text-white dark:text-stone-950 text-xs font-semibold hover:bg-stone-800 dark:hover:bg-stone-200 transition-all shadow-sm"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Email Mohamed</span>
              </a>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
