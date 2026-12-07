import { Briefcase, GraduationCap, Calendar, MapPin, Award } from 'lucide-react';
import { experiences, education } from '@/data/experience';
import { Container, SectionHeading } from '@/components/ui';

export function ExperienceSection() {
  return (
    <section className="py-20 sm:py-24 border-t border-stone-200/70 dark:border-stone-800/70">
      <Container>
        <SectionHeading
          title="Professional Journey"
          subtitle="Verifiable track record in engineering production applications, enterprise modules, and scalable solutions within high-impact environments."
          className="mb-12 sm:mb-16"
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-8">
          {/* Work Experience (Takes 2 cols on lg) */}
          <div className="lg:col-span-2 space-y-8">
            <h3 className="text-xl font-bold text-stone-900 dark:text-stone-100 flex items-center gap-2">
              <Briefcase className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              <span>Work Experience</span>
            </h3>

            <div className="relative pl-6 sm:pl-8 border-l-2 border-stone-200 dark:border-stone-800 space-y-10">
              {experiences.map((exp) => (
                <div key={exp.id} className="relative group">
                  {/* Timeline dot */}
                  <span className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-3.5 h-3.5 rounded-full border-2 border-white dark:border-stone-900 bg-blue-600 dark:bg-blue-400" />

                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="text-lg font-bold text-stone-900 dark:text-stone-100">
                        {exp.role}
                      </h4>
                      <div className="flex items-center gap-1.5 text-xs font-medium text-stone-500 dark:text-stone-400 bg-stone-100 dark:bg-stone-800/80 px-2.5 py-1 rounded-full">
                        <Calendar className="w-3.5 h-3.5" />
                        <span>{exp.period}</span>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-stone-600 dark:text-stone-400 font-medium">
                      <span className="text-blue-600 dark:text-blue-400 font-semibold">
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

                    {/* Key Contributions / Projects under this role */}
                    {exp.projects && exp.projects.length > 0 && (
                      <div className="pt-2 space-y-3">
                        <p className="text-xs font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                          Highlighted System Modules & Solutions
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {exp.projects.slice(0, 4).map((p) => (
                            <div
                              key={p.name}
                              className="p-3 rounded-xl border border-stone-200/80 dark:border-stone-800/80 bg-white/60 dark:bg-stone-900/40"
                            >
                              <div className="font-semibold text-xs text-stone-900 dark:text-stone-100 mb-1">
                                {p.name}
                              </div>
                              <p className="text-xs text-stone-500 dark:text-stone-400 line-clamp-2 mb-2">
                                {p.description}
                              </p>
                              <div className="flex flex-wrap gap-1">
                                {p.techStack.slice(0, 3).map((t) => (
                                  <span
                                    key={t}
                                    className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-400"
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

          {/* Education & Academic Honors (1 col on lg) */}
          <div className="space-y-8">
            <h3 className="text-xl font-bold text-stone-900 dark:text-stone-100 flex items-center gap-2">
              <GraduationCap className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              <span>Education</span>
            </h3>

            {education.map((edu) => (
              <div
                key={edu.id}
                className="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900/60 p-6 space-y-4 shadow-2xs"
              >
                <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 text-xs font-semibold uppercase tracking-wider">
                  <Award className="w-4 h-4" />
                  <span>{edu.honors}</span>
                </div>

                <div>
                  <h4 className="text-lg font-bold text-stone-900 dark:text-stone-100">
                    {edu.degree}
                  </h4>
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
                  <div className="pt-3 border-t border-stone-100 dark:border-stone-800/80 text-xs text-stone-600 dark:text-stone-300">
                    <span className="font-semibold text-stone-900 dark:text-stone-100 block mb-1">
                      Graduation Project:
                    </span>
                    <p className="leading-relaxed">{edu.graduationProject}</p>
                  </div>
                )}
              </div>
            ))}

            {/* Quick Stats or Credentials callout */}
            <div className="rounded-2xl border border-blue-200/80 dark:border-blue-900/60 bg-blue-50/50 dark:bg-blue-950/20 p-6 space-y-3">
              <h4 className="text-sm font-bold text-blue-900 dark:text-blue-200">
                Engineering Commitment
              </h4>
              <p className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed">
                Clean code, modular architecture, responsive performance, and verifiable delivery. Built on structured computer science principles and extensive production mobile development.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
