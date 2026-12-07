import { Education, Experience } from '@/types/experience';

export const experiences: Experience[] = [
  {
    id: 'metlasoft',
    company: 'METLASOFT For Information Technology',
    role: 'Mobile Developer (Flutter)',
    period: 'Aug 2024 – Present',
    location: 'Saudi Arabia',
    description:
      'Developing and maintaining enterprise-scale mobile applications for Hajj and Umrah operational management and pilgrim-facing services, collaborating closely with cross-functional product and backend engineering teams.',
    type: 'full-time',
    projects: [
      {
        name: 'Mashariq App',
        description:
          'Primary front-end owner for 10+ operational modules including Attendance, Contract Confirmation, Course Training, and operational workflow tracking for enterprise Hajj staff management.',
        techStack: ['Flutter', 'Dart', 'BLoC', 'REST APIs', 'SQLite', 'Firebase Cloud Messaging'],
        slug: 'mashariq',
      },
      {
        name: 'Hajj App',
        description:
          'Pilgrim-facing mobile application delivering real-time scheduling, location services, interactive guidance, and multi-lingual support during Hajj pilgrimage rituals.',
        techStack: ['Flutter', 'Dart', 'BLoC', 'Maps API', 'Push Notifications', 'REST APIs'],
        slug: 'hajj-app',
      },
    ],
  },
  {
    id: 'dotdev-web',
    company: 'DotDev & Digital Commerce Solutions',
    role: 'Front-End & Full-Stack Developer',
    period: '2024 – Present',
    location: 'Remote / Cairo, Egypt',
    description:
      'Designing and engineering high-performance modern web platforms, e-commerce storefronts, and enterprise corporate showcases utilizing Next.js, React, TypeScript, Tailwind CSS, and cloud database architectures.',
    type: 'freelance',
    projects: [
      {
        name: 'DotDev Platform',
        description:
          'Corporate web platform showcasing custom software solutions, enterprise SaaS modules (HR, ERP, CRM, POS), and business consulting for the Saudi and GCC markets.',
        techStack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Vercel'],
        slug: 'dotdev',
        liveUrl: 'https://dot-dev-pi.vercel.app/',
      },
      {
        name: 'SEJADAH Studio',
        description:
          'Artisanal e-commerce storefront for custom tufted rugs and prayer carpets with bilingual Arabic/English browsing, dynamic catalog, and Supabase PostgreSQL integration.',
        techStack: ['Next.js', 'React', 'Tailwind CSS', 'Supabase', 'PostgreSQL', 'Framer Motion'],
        slug: 'sejadah-studio',
        liveUrl: 'https://www.sejadahstudio.com/en',
      },
      {
        name: 'Glowvia Care',
        description:
          'Dermatological skincare and haircare digital brand experience formulated by a pharmacist, featuring routine-based shopping architecture and cloud media delivery.',
        techStack: ['Next.js', 'React', 'Tailwind CSS', 'Supabase Storage', 'Framer Motion'],
        slug: 'glowvia',
        liveUrl: 'https://glowviacare.vercel.app/',
      },
    ],
  },
  {
    id: 'freelance',
    company: 'Freelance Mobile Engineering',
    role: 'Freelance Flutter Developer',
    period: 'Jun 2023 – Aug 2024',
    location: 'Remote / Cairo, Egypt',
    description:
      'Engineered custom cross-platform mobile solutions for diverse clients across logistics, healthcare, personal finance, agriculture, and on-demand services.',
    type: 'freelance',
    projects: [
      {
        name: 'Airport Check-In Bags App',
        description:
          'Pre-booking baggage system enabling airline passengers to reserve, tag, and track luggage handling prior to airport arrival.',
        techStack: ['Flutter', 'Dart', 'Provider', 'REST APIs', 'Barcode/QR Scanning'],
        slug: 'airport-checkin',
      },
      {
        name: 'Vet Pharmacy App',
        description:
          'Comprehensive inventory and sales management platform designed for veterinary clinics with low-stock alerts and transaction logs.',
        techStack: ['Flutter', 'Dart', 'SQLite', 'BLoC', 'REST APIs'],
        slug: 'vet-pharmacy',
      },
      {
        name: 'Couple Budget App',
        description:
          'Collaborative shared expense tracker featuring real-time balance calculations, spending analytics charts, and cloud sync.',
        techStack: ['Flutter', 'Dart', 'Firebase Firestore', 'Provider', 'Charts'],
        slug: 'couple-budget',
      },
      {
        name: 'Mazra3ty App',
        description:
          'Poultry and livestock farm management platform for monitoring growth cycles, feed inventories, mortality rates, and financial reports.',
        techStack: ['Flutter', 'Dart', 'BLoC', 'REST APIs', 'Offline-First Sync'],
        slug: 'mazra3ty',
      },
      {
        name: 'Delivery Route App',
        description:
          'Route optimization and dispatch management application for couriers with real-time navigation, geofencing, and digital proof of delivery.',
        techStack: ['Flutter', 'Dart', 'Google Maps API', 'BLoC', 'Location Services'],
        slug: 'delivery-route',
      },
      {
        name: 'Car Wash App',
        description:
          'On-demand automotive service booking and scheduling application connecting vehicle owners with mobile wash providers.',
        techStack: ['Flutter', 'Dart', 'Provider', 'Payment Gateway', 'REST APIs'],
        slug: 'car-wash',
      },
    ],
  },
];

export const education: Education[] = [
  {
    id: 'hti',
    institution: 'Higher Technological Institute (HTI), 10th of Ramadan City',
    degree: 'B.Sc. in Computer Science',
    period: '2017 – 2021',
    location: '10th of Ramadan City, Egypt',
    honors: 'Graduated with Honors (Excellent)',
    graduationProject:
      'HR Candidate Sorting System — An automated recruitment platform analyzing applicant profiles and matching them against job specifications.',
  },
];
