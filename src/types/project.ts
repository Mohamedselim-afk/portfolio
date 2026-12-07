export type ProjectCategory =
  | 'Enterprise'
  | 'Mobile App'
  | 'E-commerce'
  | 'Web Platform'
  | 'Service App';

export type ProjectStatus = 'Completed' | 'In Progress' | 'Ongoing';

export interface CaseStudySection {
  title: string;
  content: string;
}

export interface Project {
  slug: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  category: ProjectCategory;
  status: ProjectStatus;
  role: string;
  techStack: string[];
  features: string[];
  challenges: string[];
  outcomes: string[];
  caseStudySections: CaseStudySection[];
  images: string[];
  coverImage: string;
  liveUrl?: string;
  githubUrl?: string;
  order: number;
}
