import { Metadata } from 'next';
import { projects } from '@/data/projects';
import { Container, SectionHeading } from '@/components/ui';
import { ProjectCard } from '@/components/projects/ProjectCard';

export const metadata: Metadata = {
  title: 'Engineering Projects',
  description:
    'Explore production systems, enterprise mobile applications, and software solutions engineered by Mohamed Selim.',
};

export default function ProjectsPage() {
  return (
    <div className="py-16 sm:py-24">
      <Container>
        {/* Page Header */}
        <div className="max-w-3xl mb-12 sm:mb-16">
          <SectionHeading
            title="Selected Engineering Projects"
            subtitle="A curated portfolio of 11 production-grade applications, web platforms, and enterprise solutions showcasing mobile engineering, architectural design, state management, and full-stack integration."
          />
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.slug}
              project={project}
              featured={index === 0}
            />
          ))}
        </div>
      </Container>
    </div>
  );
}
