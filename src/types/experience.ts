export interface ExperienceProject {
  name: string;
  description: string;
  techStack: string[];
  slug?: string;
  liveUrl?: string;
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  description: string;
  projects: ExperienceProject[];
  type: 'full-time' | 'freelance';
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  period: string;
  location: string;
  honors?: string;
  graduationProject?: string;
}
