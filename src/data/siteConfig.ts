export interface SiteConfig {
  name: string;
  title: string;
  description: string;
  url: string;
  email: string;
  phone: string;
  location: string;
  social: {
    github: string;
    linkedin: string;
  };
  navLinks: Array<{ label: string; href: string }>;
}

export const siteConfig: SiteConfig = {
  name: 'Mohamed Selim',
  title: 'Software Engineer',
  description: 'Software Engineer specializing in Flutter development, backend integration, and modern web applications.',
  url: 'https://portfolio-eight-mu-85.vercel.app',
  email: 'mohamedselemdev@gmail.com',
  phone: '+20 102 731 6003',
  location: 'Cairo, Egypt',
  social: {
    github: 'https://github.com/Mohamedselim-afk',
    linkedin: 'https://www.linkedin.com/in/mohamed-selim-dev/',
  },
  navLinks: [
    { label: 'Home', href: '/' },
    { label: 'Projects', href: '/projects' },
    { label: 'Experience', href: '/experience' },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
  ],
};
