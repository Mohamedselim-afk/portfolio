import { SkillCategory } from '@/types/skills';

export const skillCategories: SkillCategory[] = [
  {
    name: 'Mobile Development',
    icon: 'Smartphone',
    skills: [
      'Flutter',
      'Dart',
      'BLoC / Cubit',
      'Provider',
      'Firebase',
      'SQLite / Hive',
      'Push Notifications',
      'REST API Integration',
    ],
  },
  {
    name: 'Backend Development',
    icon: 'Server',
    skills: [
      'ASP.NET Core Web API',
      'Entity Framework Core',
      'PostgreSQL',
      'RESTful API Design',
      'Authentication & Authorization',
    ],
  },
  {
    name: 'Web Development',
    icon: 'Globe',
    skills: [
      'Next.js',
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Responsive Design',
    ],
  },
  {
    name: 'Tools & Practices',
    icon: 'Wrench',
    skills: [
      'Git / GitHub',
      'Postman',
      'Agile / Scrum',
      'Technical Research',
      'Problem Solving',
      'Performance Analysis',
    ],
  },
];
