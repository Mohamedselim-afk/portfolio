import { Smartphone, Server, Globe, Wrench, CheckCircle } from 'lucide-react';
import { skillCategories } from '@/data/skills';
import { Container, SectionHeading } from '@/components/ui';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Smartphone,
  Server,
  Globe,
  Wrench,
};

export function TechnicalExpertise() {
  return (
    <section className="py-20 sm:py-24 bg-stone-100/50 dark:bg-stone-900/30 border-t border-stone-200/70 dark:border-stone-800/70">
      <Container>
        <SectionHeading
          title="Technical Capabilities"
          subtitle="A grounded, verifiable engineering skill set refined through production systems, large enterprise modules, and full-stack integration."
          className="mb-12 sm:mb-16"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillCategories.map((cat) => {
            const Icon = iconMap[cat.icon] || CheckCircle;

            return (
              <div
                key={cat.name}
                className="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900/70 p-6 flex flex-col justify-between hover:border-stone-300 dark:hover:border-stone-700 transition-colors shadow-2xs"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-4 border border-blue-100 dark:border-blue-900/40">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-stone-900 dark:text-stone-100 tracking-tight mb-4">
                    {cat.name}
                  </h3>
                  <ul className="space-y-2.5">
                    {cat.skills.map((skill) => (
                      <li
                        key={skill}
                        className="text-sm text-stone-600 dark:text-stone-300 flex items-center gap-2"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-600 dark:bg-blue-400 shrink-0" />
                        <span>{skill}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
