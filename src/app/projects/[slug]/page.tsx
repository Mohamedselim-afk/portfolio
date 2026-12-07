import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
  Layers,
  User,
  Activity,
  ExternalLink,
} from 'lucide-react';
import { projects, getProjectBySlug, getAdjacentProjects } from '@/data/projects';
import { Container, Badge, Button, ProjectCover } from '@/components/ui';
import { withBasePath } from '@/lib/utils';

import { Suspense } from 'react';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: 'Project Not Found',
    };
  }

  return {
    title: `${project.title} — Case Study`,
    description: project.shortDescription,
    openGraph: {
      title: `${project.title} | Mohamed Selim Case Study`,
      description: project.shortDescription,
      type: 'article',
    },
  };
}

function CaseStudySkeleton() {
  return (
    <div className="py-12 sm:py-20 animate-pulse">
      <Container>
        <div className="h-5 w-36 bg-stone-200 dark:bg-stone-800 rounded-md mb-8" />
        <div className="h-10 w-2/3 bg-stone-200 dark:bg-stone-800 rounded-xl mb-4" />
        <div className="h-5 w-1/2 bg-stone-200 dark:bg-stone-800 rounded-md mb-12" />
        <div className="aspect-21/9 w-full bg-stone-200 dark:bg-stone-800 rounded-3xl mb-12" />
      </Container>
    </div>
  );
}

export default function ProjectCaseStudyPage({ params }: PageProps) {
  return (
    <Suspense fallback={<CaseStudySkeleton />}>
      <ProjectCaseStudyContent params={params} />
    </Suspense>
  );
}

async function ProjectCaseStudyContent({ params }: PageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const { prev, next } = getAdjacentProjects(slug);

  return (
    <article className="py-12 sm:py-20">
      <Container>
        {/* Navigation Breadcrumb */}
        <div className="mb-8">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-sm font-medium text-stone-500 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Projects Archive</span>
          </Link>
        </div>

        {/* Hero Header */}
        <div className="max-w-4xl space-y-4 mb-10">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="accent">{project.category}</Badge>
            <span className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300 border border-stone-200 dark:border-stone-700">
              {project.status}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-stone-900 dark:text-stone-50">
            {project.title}
          </h1>

          <p className="text-lg sm:text-xl text-stone-600 dark:text-stone-400 leading-relaxed text-balance">
            {project.shortDescription}
          </p>

          {project.liveUrl && (
            <div className="pt-2 flex items-center gap-3">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-semibold shadow-sm transition-colors"
              >
                <span>Visit Live Platform</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          )}
        </div>

        {/* Project Cover / Banner */}
        <div className="relative aspect-16/10 sm:aspect-21/9 w-full rounded-2xl sm:rounded-3xl overflow-hidden border border-stone-200 dark:border-stone-800 bg-stone-900 mb-12 sm:mb-16 shadow-xl">
          {project.coverImage ? (
            <Image
              src={withBasePath(project.coverImage)}
              alt={project.title}
              fill
              priority
              sizes="100vw"
              className="object-cover object-top"
            />
          ) : (
            <ProjectCover
              title={project.title}
              category={project.category}
              className="w-full h-full"
            />
          )}
        </div>

        {/* 2-Column Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Main Editorial Content */}
          <div className="lg:col-span-8 space-y-12">
            {/* Overview */}
            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-stone-900 dark:text-stone-100 tracking-tight">
                Project Overview
              </h2>
              <div className="prose dark:prose-invert max-w-none text-stone-600 dark:text-stone-300 leading-relaxed whitespace-pre-line space-y-4">
                {project.fullDescription}
              </div>
            </section>

            {/* Key Features */}
            {project.features && project.features.length > 0 && (
              <section className="space-y-6 pt-8 border-t border-stone-200/80 dark:border-stone-800/80">
                <h2 className="text-2xl font-bold text-stone-900 dark:text-stone-100 tracking-tight flex items-center gap-2">
                  <CheckCircle2 className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                  <span>Key Functional Capabilities</span>
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {project.features.map((feature, i) => (
                    <div
                      key={i}
                      className="p-4 rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900/40 text-sm text-stone-700 dark:text-stone-300 flex items-start gap-3 shadow-2xs"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-600 dark:bg-blue-400 mt-2 shrink-0" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* In-depth Case Study Sections */}
            {project.caseStudySections && project.caseStudySections.length > 0 && (
              <div className="space-y-10 pt-8 border-t border-stone-200/80 dark:border-stone-800/80">
                {project.caseStudySections.map((section, idx) => (
                  <section key={idx} className="space-y-3">
                    <h2 className="text-xl sm:text-2xl font-bold text-stone-900 dark:text-stone-100 tracking-tight">
                      {section.title}
                    </h2>
                    <p className="text-base text-stone-600 dark:text-stone-300 leading-relaxed whitespace-pre-line">
                      {section.content}
                    </p>
                  </section>
                ))}
              </div>
            )}

            {/* Challenges & Solutions */}
            {project.challenges && project.challenges.length > 0 && (
              <section className="space-y-4 pt-8 border-t border-stone-200/80 dark:border-stone-800/80">
                <h2 className="text-2xl font-bold text-stone-900 dark:text-stone-100 tracking-tight flex items-center gap-2">
                  <AlertTriangle className="w-6 h-6 text-amber-500" />
                  <span>Technical Challenges Tackled</span>
                </h2>
                <div className="space-y-3">
                  {project.challenges.map((challenge, i) => (
                    <div
                      key={i}
                      className="p-4 rounded-xl border border-amber-200/60 dark:border-amber-900/40 bg-amber-50/30 dark:bg-amber-950/20 text-sm text-stone-700 dark:text-stone-300 leading-relaxed flex items-start gap-3"
                    >
                      <span className="text-amber-500 font-bold shrink-0">0{i + 1}</span>
                      <span>{challenge}</span>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Outcomes & Takeaways */}
            {project.outcomes && project.outcomes.length > 0 && (
              <section className="space-y-4 pt-8 border-t border-stone-200/80 dark:border-stone-800/80">
                <h2 className="text-2xl font-bold text-stone-900 dark:text-stone-100 tracking-tight flex items-center gap-2">
                  <Lightbulb className="w-6 h-6 text-emerald-500" />
                  <span>Engineering Outcomes</span>
                </h2>
                <div className="space-y-3">
                  {project.outcomes.map((outcome, i) => (
                    <div
                      key={i}
                      className="p-4 rounded-xl border border-emerald-200/60 dark:border-emerald-900/40 bg-emerald-50/30 dark:bg-emerald-950/20 text-sm text-stone-700 dark:text-stone-300 leading-relaxed flex items-start gap-3"
                    >
                      <span className="text-emerald-500 font-bold shrink-0">✓</span>
                      <span>{outcome}</span>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* Sticky Metadata Sidebar */}
          <div className="lg:col-span-4">
            <div className="sticky top-24 space-y-6">
              <div className="p-6 rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900/60 shadow-2xs space-y-6">
                <h3 className="text-base font-bold text-stone-900 dark:text-stone-100 pb-3 border-b border-stone-100 dark:border-stone-800">
                  Project Metadata
                </h3>

                {/* Role */}
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-stone-500">
                    <User className="w-3.5 h-3.5" />
                    <span>My Role</span>
                  </div>
                  <p className="text-sm font-medium text-stone-900 dark:text-stone-100">
                    {project.role}
                  </p>
                </div>

                {/* Category & Status */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-stone-500">
                      <Layers className="w-3.5 h-3.5" />
                      <span>Category</span>
                    </div>
                    <p className="text-sm font-medium text-stone-900 dark:text-stone-100">
                      {project.category}
                    </p>
                  </div>

                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-stone-500">
                      <Activity className="w-3.5 h-3.5" />
                      <span>Status</span>
                    </div>
                    <p className="text-sm font-medium text-stone-900 dark:text-stone-100">
                      {project.status}
                    </p>
                  </div>
                </div>

                {/* Tech Stack */}
                <div className="space-y-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-stone-500 block">
                    Technologies Used
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs font-mono px-2.5 py-1 rounded-lg bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300 border border-stone-200/60 dark:border-stone-700/60"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="pt-4 border-t border-stone-100 dark:border-stone-800 space-y-2.5">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-medium text-sm transition-all shadow-md hover:shadow-purple-500/25"
                    >
                      <span>Visit Live Website</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                  <Button variant="secondary" size="md" href="/contact" className="w-full justify-center">
                    Discuss Similar Project
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Previous / Next Project Pagination */}
        <div className="mt-16 sm:mt-24 pt-8 border-t border-stone-200 dark:border-stone-800 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {prev ? (
            <Link
              href={`/projects/${prev.slug}`}
              className="group p-5 rounded-2xl border border-stone-200 dark:border-stone-800 hover:border-stone-300 dark:hover:border-stone-700 transition-colors flex items-center gap-4 text-left"
            >
              <div className="w-10 h-10 rounded-xl border border-stone-200 dark:border-stone-800 flex items-center justify-center shrink-0 group-hover:-translate-x-1 transition-transform">
                <ArrowLeft className="w-4 h-4 text-stone-500 group-hover:text-blue-600" />
              </div>
              <div>
                <span className="text-xs font-medium text-stone-400 uppercase tracking-wider block">
                  Previous Project
                </span>
                <span className="text-sm font-bold text-stone-900 dark:text-stone-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  {prev.title}
                </span>
              </div>
            </Link>
          ) : (
            <div className="hidden sm:block" />
          )}

          {next ? (
            <Link
              href={`/projects/${next.slug}`}
              className="group p-5 rounded-2xl border border-stone-200 dark:border-stone-800 hover:border-stone-300 dark:hover:border-stone-700 transition-colors flex items-center justify-end gap-4 text-right"
            >
              <div>
                <span className="text-xs font-medium text-stone-400 uppercase tracking-wider block">
                  Next Project
                </span>
                <span className="text-sm font-bold text-stone-900 dark:text-stone-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  {next.title}
                </span>
              </div>
              <div className="w-10 h-10 rounded-xl border border-stone-200 dark:border-stone-800 flex items-center justify-center shrink-0 group-hover:translate-x-1 transition-transform">
                <ArrowRight className="w-4 h-4 text-stone-500 group-hover:text-blue-600" />
              </div>
            </Link>
          ) : (
            <div className="hidden sm:block" />
          )}
        </div>
      </Container>
    </article>
  );
}
