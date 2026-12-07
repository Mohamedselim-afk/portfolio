import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { projects } from '@/data/projects';
import { Container } from '@/components/ui';
import { ProjectCard } from '@/components/projects/ProjectCard';

export function ProjectsShowcase() {
  return (
    <section id="projects" className="py-20 sm:py-28 border-t border-stone-200/60 dark:border-white/5">
      <Container>
        {/* Section Header (Matching Image 2) */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-4">
          <div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-stone-900 dark:text-white mb-3">
              Projects
            </h2>
            <p className="text-base sm:text-lg text-stone-600 dark:text-stone-400 max-w-xl">
              Here you will find a selection of projects I have worked on across enterprise operations, logistics, healthcare, and consumer platforms.
            </p>
          </div>

          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-purple-600 dark:text-purple-400 hover:text-purple-700 dark:hover:text-purple-300 transition-colors shrink-0"
          >
            <span>View All {projects.length} Projects</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        {/* 2-Column Responsive Grid matching Image 2 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.slug}
              project={project}
              featured={index < 2}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
