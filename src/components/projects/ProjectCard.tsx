import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Project } from '@/types/project';
import { ProjectCover } from '@/components/ui';
import { withBasePath } from '@/lib/utils';

interface ProjectCardProps {
  project: Project;
  featured?: boolean;
}

export function ProjectCard({ project, featured = false }: ProjectCardProps) {
  return (
    <article className="group relative flex flex-col rounded-3xl border border-stone-200 dark:border-white/10 bg-white/80 dark:bg-[#0c0c11] overflow-hidden hover:border-purple-500/40 transition-all duration-300 hover:shadow-2xl dark:hover:shadow-purple-950/20">
      {/* Top Graphic / Real Mockup Cover Preview */}
      <div className="relative aspect-16/10 w-full overflow-hidden bg-stone-900 border-b border-stone-200/60 dark:border-white/5">
        {project.coverImage ? (
          <Image
            src={withBasePath(project.coverImage)}
            alt={project.title}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <ProjectCover
            title={project.title}
            category={project.category}
            hideHeader={true}
            className="w-full h-full group-hover:scale-102 transition-transform duration-500"
          />
        )}

        {/* Soft vignette overlay for badge legibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/30 pointer-events-none" />

        {/* Floating Badges */}
        <div className="absolute top-3.5 left-3.5 sm:top-4 sm:left-4 z-10 flex items-center gap-2">
          <span className="text-xs font-semibold px-3 py-1 rounded-full bg-purple-600 text-white shadow-md backdrop-blur-md border border-white/15">
            {project.category}
          </span>
          {featured && (
            <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-pink-600 text-white shadow-md backdrop-blur-md border border-white/15">
              ★ Featured
            </span>
          )}
        </div>

        <div className="absolute top-3.5 right-3.5 sm:top-4 sm:right-4 z-10">
          <span className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-black/75 text-stone-200 backdrop-blur-md border border-white/15 shadow-md">
            {project.status}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col p-6 sm:p-7 justify-between space-y-4">
        <div className="space-y-3">
          <div className="flex items-start justify-between gap-3">
            <div>
              <span className="text-xs font-medium text-purple-600 dark:text-purple-400 block mb-1">
                {project.role}
              </span>
              <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-stone-900 dark:text-white group-hover:text-purple-500 transition-colors">
                <Link href={`/projects/${project.slug}`} className="focus:outline-hidden">
                  <span className="absolute inset-0" aria-hidden="true" />
                  {project.title}
                </Link>
              </h3>
            </div>

            <div className="w-9 h-9 rounded-full border border-stone-200 dark:border-white/10 flex items-center justify-center shrink-0 text-stone-400 group-hover:text-white group-hover:bg-purple-600 group-hover:border-purple-600 transition-all">
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </div>
          </div>

          <p className="text-sm text-stone-600 dark:text-stone-300 line-clamp-2 leading-relaxed">
            {project.shortDescription}
          </p>
        </div>

        {/* Tech stack pill tags */}
        <div className="pt-4 border-t border-stone-100 dark:border-white/5 flex flex-wrap gap-1.5">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="text-xs font-medium text-stone-700 dark:text-stone-300 bg-stone-100 dark:bg-white/5 border border-stone-200/60 dark:border-white/5 px-2.5 py-0.5 rounded-full"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}
