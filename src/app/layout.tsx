import type { Metadata, Viewport } from 'next';
import { inter } from '@/lib/fonts';
import './globals.css';
import { Navbar, Footer } from '@/components/layout';
import { BackToTop } from '@/components/ui';
import { siteConfig } from '@/data/siteConfig';
import { ThemeProvider } from '@/components/theme/ThemeProvider';

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#FFFFFF' },
    { media: '(prefers-color-scheme: dark)', color: '#000000' },
  ],
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL('https://mohamedselim.dev'),
  title: {
    default: `${siteConfig.name} — Software Engineer & Flutter Specialist`,
    template: `%s | ${siteConfig.name}`,
  },
  description:
    'Software Engineer with professional experience in Flutter mobile development, ASP.NET Core backend engineering, and modern web platforms.',
  keywords: [
    'Mohamed Selim',
    'Flutter Developer',
    'Software Engineer',
    'Mobile Application Developer',
    'Full-Stack Developer',
    'Dart',
    'ASP.NET Core',
    'Next.js',
    'Hajj Operations App',
    'Mashariq',
    'Egypt Developer',
    'Saudi Arabia Software Engineer',
  ],
  authors: [{ name: siteConfig.name, url: 'https://mohamedselim.dev' }],
  creator: siteConfig.name,
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://mohamedselim.dev',
    title: `${siteConfig.name} — Software Engineer & Flutter Specialist`,
    description:
      'Explore production-ready mobile systems, enterprise architectures, and web platforms built by Mohamed Selim.',
    siteName: `${siteConfig.name} Portfolio`,
  },
  twitter: {
    card: 'summary_large_image',
    title: `${siteConfig.name} — Software Engineer`,
    description:
      'Flutter Developer & Full-Stack Engineer building robust digital products.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var stored = localStorage.getItem('theme');
                  var isDark = stored === 'dark' || (!stored && window.matchMedia('(prefers-color-scheme: dark)').matches) || (stored === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);
                  if (isDark) {
                    document.documentElement.classList.add('dark');
                    document.documentElement.style.colorScheme = 'dark';
                  } else {
                    document.documentElement.classList.remove('dark');
                    document.documentElement.style.colorScheme = 'light';
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-background text-foreground transition-colors duration-200">
        <ThemeProvider>
          <Navbar />
          <main className="flex-1 w-full">{children}</main>
          <Footer />
          <BackToTop />
        </ThemeProvider>
      </body>
    </html>
  );
}
