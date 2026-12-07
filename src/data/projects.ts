import { Project } from '@/types/project';

export const projects: Project[] = [
  {
    slug: 'mashariq',
    title: 'Mashariq App',
    shortDescription:
      'An enterprise-scale mobile solution managing mission-critical operations, logistics, and personnel across 10+ operational modules during the annual Hajj pilgrimage.',
    fullDescription:
      'Mashariq App is an enterprise-grade mobile platform developed at METLASOFT to coordinate complex, large-scale operations during the Hajj season. The application serves as the primary operational backbone for thousands of field personnel, supervisors, and administrative staff managing workforce logistics across sacred sites in the Kingdom of Saudi Arabia.\n\nAs the primary front-end developer, I spearheaded the architectural design and feature development for over 10 interconnected operational modules. These encompass labor management, attendance tracking, contract confirmation, course training, evaluation and performance, operational field workflows (Hajj Works), HajjFog for real-time team communication, incident reporting via technical support, and dynamic business rule enforcement.\n\nOperating within an Agile/Scrum team, I established scalable state management conventions using BLoC, designed reusable component libraries, and enforced clean separation of concerns. This modular foundation enabled rapid iterations while maintaining bulletproof stability under intense seasonal usage and demanding field conditions.',
    category: 'Enterprise',
    status: 'Ongoing',
    role: 'Primary Front-End Developer',
    techStack: [
      'Flutter',
      'Dart',
      'BLoC',
      'REST API',
      'Agile/Scrum',
      'Modular Architecture',
      'WebSockets',
      'Clean Architecture',
    ],
    features: [
      '10+ interconnected functional modules spanning workforce management, training, attendance, and operational workflows',
      'HajjFog real-time incident escalation and instant communication channel between field operatives and central dispatch',
      'Dynamic rules engine and localized labels configurable on the fly without requiring client app store updates',
      'Staff contract confirmation, digital onboarding, and mandatory course training verification',
      'Comprehensive employee performance evaluation system with structured scoring rubrics and supervisor audits',
      'Robust offline-first architecture with background sync for remote areas with intermittent cellular connectivity',
    ],
    challenges: [
      'Designing a modular architecture that accommodates 10+ distinct operational modules without bloated build sizes or state collision',
      'Ensuring real-time synchronization and low-latency communication during peak network congestion periods across holy sites',
      'Translating rapidly evolving organizational business requirements and seasonal policies into dynamic, configurable UI rules',
    ],
    outcomes: [
      'Streamlined operational dispatch and digital workforce tracking for thousands of seasonal personnel across holy sites',
      'Significantly reduced administrative overhead by digitizing paper-based contracts, training verifications, and evaluations',
      'Created a reusable modular Flutter architecture pattern adopted across subsequent enterprise projects at METLASOFT',
    ],
    caseStudySections: [
      {
        title: 'Architecting a Multi-Module Enterprise Platform',
        content:
          'Managing over 10 specialized functional domains within a single Flutter application required a disciplined modular architecture. I implemented a feature-first folder organization combined with the BLoC pattern and dependency injection. Each module—such as Attendance, Labor Management, Hajj Works, and HajjFog—functions with strict domain boundaries and isolated state management, ensuring that changes in one module do not ripple into unintended side effects elsewhere.',
      },
      {
        title: 'HajjFog: Real-Time Field Communication',
        content:
          'Communication bottlenecks during the Hajj season can compromise operational safety. I engineered the front-end implementation of HajjFog, an integrated messaging and escalation module. By utilizing WebSocket channels with fallback polling mechanisms, field teams can transmit urgent status updates, broadcast incident alerts, and coordinate logistical adjustments instantly, even under fluctuating cellular coverage.',
      },
      {
        title: 'Dynamic Business Rules and Agile Execution',
        content:
          'Operating in a high-velocity Agile/Scrum environment, business logic and operational guidelines often shifted as the pilgrimage season approached. I developed a dynamic rule-parsing engine on the client side that allowed backend administrators to adjust form fields, validation criteria, and terminology labels dynamically. This eliminated the need for emergency store builds and ensured 100% compliance with seasonal directives.',
      },
    ],
    coverImage: '/images/projects/mashariq/cover.png',
    images: [],
    order: 1,
  },
  {
    slug: 'hajj-app',
    title: 'Hajj App',
    shortDescription:
      'A comprehensive pilgrim-facing mobile companion providing real-time navigation, authorized visit schedules, landmark discovery, and direct support during Hajj.',
    fullDescription:
      'The Hajj App is a dedicated citizen-facing mobile application designed to accompany and assist pilgrims throughout their spiritual journey during the Hajj season. Developed at METLASOFT, the app provides pilgrims with essential personal information, authorized scheduling, and contextual guidance tailored to their registered packages.\n\nThe app features an intuitive navigation suite that highlights holy landmarks, permitted visitation windows, authorized dining venues, cafes, and shopping centers. Furthermore, it bridges pilgrims directly with service providers via an integrated real-time support system, enabling prompt submission and resolution of inquiries or urgent complaints.\n\nAs a core mobile developer on the project, I implemented clean BLoC architecture to deliver smooth, battery-efficient geolocation tracking, bilingual localization (Arabic/English), and responsive layouts designed for pilgrims of diverse technological familiarity and age demographics.',
    category: 'Mobile App',
    status: 'Completed',
    role: 'Mobile Developer',
    techStack: [
      'Flutter',
      'Dart',
      'BLoC',
      'REST API',
      'Geolocation',
      'Real-Time Communication',
      'Clean Architecture',
      'Google Maps',
    ],
    features: [
      'Personal pilgrim profile showcasing package credentials, camp allocations, and digital pilgrim identification',
      'Interactive location guide showing nearby landmarks, approved visit timings, dining options, and shopping facilities',
      'Integrated real-time support desk allowing pilgrims to submit tickets, inquiries, and complaints with status tracking',
      'Location-aware notifications alerting pilgrims to scheduled gathering times and route guidance',
      'Offline-ready map views and key sacred site guidelines accessible without active internet connectivity',
    ],
    challenges: [
      'Optimizing battery consumption and geolocation accuracy for continuous outdoor usage throughout long pilgrimage rituals',
      'Designing an accessible, highly legible user interface accommodating multilingual users with varying degrees of smartphone literacy',
      'Handling sudden traffic surges and maintaining rapid ticket dispatch during peak hours of the pilgrimage',
    ],
    outcomes: [
      'Delivered an intuitive, reliable digital companion that reduced lost-pilgrim incidents and improved access to essential services',
      'Empowered support coordinators to resolve pilgrim inquiries rapidly through structured in-app ticketing channels',
      'Achieved high user satisfaction through reliable location services and simple, clean interface ergonomics',
    ],
    caseStudySections: [
      {
        title: 'Pilgrim Navigation and Contextual Landmark Discovery',
        content:
          'Pilgrims often find navigation daunting in densely crowded sacred sites. I designed the interactive landmark directory utilizing Flutter with geolocation APIs and custom map overlays. The interface highlights approved visitation slots, prayer facilities, and hospitality services, presenting users with clear walking directions and travel time estimations based on real-time pedestrian restrictions.',
      },
      {
        title: 'Real-Time Support and Complaint Resolution',
        content:
          'To ensure pilgrim welfare, the application includes a responsive complaint and support module. I built this feature using BLoC state management connected to RESTful endpoints with optimistic UI updates. Pilgrims can categorize issues, attach details or locations, and track resolution progress in real time, fostering transparency and prompt field team intervention.',
      },
    ],
    coverImage: '/images/projects/hajj-app/cover.png',
    images: [],
    order: 2,
  },
  {
    slug: 'airport-checkin',
    title: 'Airport Check-In Bags App',
    shortDescription:
      'A streamlined pre-booking baggage check-in platform enabling travelers to reserve luggage drop-off slots and bypass standard airport check-in queues.',
    fullDescription:
      'Airport Check-In Bags is a travel-service mobile solution engineered to transform the conventional airport baggage check-in experience. By allowing travelers to pre-book their luggage drop-off slots ahead of flight departure, the platform eliminates lengthy counter queues and substantially reduces the recommended 4-to-5-hour airport arrival window.\n\nThe mobile application allows passengers to input flight credentials, register baggage counts and specifications, and generate secure, machine-scannable QR codes for swift verification at dedicated airport kiosks or drop points. Automated push notifications deliver real-time flight status changes, drop-off reminders, and luggage clearance confirmations.\n\nAs the sole freelance Flutter developer, I designed and developed the entire client application from concept to deployment. I integrated reliable QR code generation libraries, structured offline caching for offline access to boarding passes and luggage barcodes, and implemented state management using BLoC.',
    category: 'Service App',
    status: 'Completed',
    role: 'Flutter Developer (Freelance)',
    techStack: [
      'Flutter',
      'Dart',
      'BLoC',
      'REST API',
      'QR Code Generation & Scanning',
      'Push Notifications',
      'Local Storage',
    ],
    features: [
      'Flight details verification and baggage pre-booking reservation workflow',
      'Dynamic encrypted QR code generation for express luggage handoff and scan verification',
      'Automated baggage quota calculations with transparent oversized or excess baggage indicators',
      'Time-sensitive push notifications for bag drop opening, gate updates, and baggage handling milestones',
      'Secure local cache ensuring generated baggage passes and QR codes remain accessible offline',
    ],
    challenges: [
      'Generating crisp, high-contrast QR codes readable across diverse airport optical scanners under varying ambient light conditions',
      'Ensuring complete offline availability of baggage receipts and travel vouchers in areas with poor cellular reception',
      'Synchronizing flight departure schedule changes with dynamic bag drop-off window deadlines',
    ],
    outcomes: [
      'Helped passengers bypass crowded airport queue lines through rapid 30-second drop-off desk scanning',
      'Reduced traveler stress and curtailed early airport arrival requirements by modernizing the check-in journey',
      'Delivered a crash-free, responsive cross-platform application with smooth client-server synchronization',
    ],
    caseStudySections: [
      {
        title: 'Streamlined QR Code Verification Flow',
        content:
          'The centerpiece of the application is a frictionless baggage drop-off pass. I integrated high-performance QR code generation that encapsulates verified passenger reservation tokens. The screen enforces full-brightness display logic upon opening, optimizing scanning readability on commercial barcode scanners while keeping generation time under 100 milliseconds.',
      },
      {
        title: 'Offline Reliability for International Terminals',
        content:
          'Recognizing that international terminals frequently present erratic connectivity, I instituted a resilient offline storage layer using Hive. All baggage booking confirmations, barcode tokens, and terminal maps are persisted locally immediately upon booking, ensuring passengers can present their drop credentials regardless of connectivity status.',
      },
    ],
    coverImage: '/images/projects/airport-checkin/cover.png',
    images: [],
    order: 3,
  },
  {
    slug: 'vet-pharmacy',
    title: 'Vet Pharmacy App',
    shortDescription:
      'A specialized veterinary pharmacy management application streamlining inventory auditing, staff sales tracking, and critical pharmaceutical expiry alerts.',
    fullDescription:
      'Vet Pharmacy App is a specialized business management application created for veterinary pharmacies and animal health dispensaries. It automates inventory control, monitors sales activities across different staff shifts, and ensures strict adherence to veterinary medicine regulations.\n\nThe platform features an automated auditing system that flags products nearing expiration dates, calculates minimum stock thresholds to prevent medication shortages, and delivers timely push alerts to pharmacy managers. The point-of-sale interface enables staff to log veterinary medicine dispensations and record batch numbers accurately.\n\nWorking as an independent freelance mobile developer, I led the full Flutter mobile architecture. I designed a clear, responsive interface optimized for tablet and phone form factors, integrated hardware barcode scanning for rapid stock input, and built stateful sales reconciliation reports powered by BLoC.',
    category: 'Mobile App',
    status: 'Completed',
    role: 'Flutter Developer (Freelance)',
    techStack: [
      'Flutter',
      'Dart',
      'BLoC',
      'REST API',
      'Inventory Management',
      'Push Notifications',
      'Barcode Scanning',
    ],
    features: [
      'Real-time stock auditing with automated low-stock triggers and supplier restock reminders',
      'Intelligent batch-tracking and medication expiry alerting system to minimize pharmaceutical waste',
      'Staff shift logging and sales attribution tracking with comprehensive daily turnover summaries',
      'Barcode scanning integration for swift inventory cataloging and counter sales processing',
      'Detailed reporting on fast-moving medications and seasonal veterinary pharmaceutical demand',
    ],
    challenges: [
      'Building an efficient local search and filtering mechanism across thousands of pharmaceutical SKUs with minimal latency',
      'Designing an intuitive batch and expiry management workflow that avoids human error during medication receipt',
      'Creating a unified UI experience optimized for both handheld smartphones and pharmacy counter tablets',
    ],
    outcomes: [
      'Significantly reduced pharmaceutical write-offs by providing 60-day and 30-day proactive expiry notifications',
      'Accelerated routine inventory auditing and stocktaking processes by over 50% using mobile barcode scanning',
      'Gave pharmacy proprietors real-time visibility into daily turnover and individual employee sales contributions',
    ],
    caseStudySections: [
      {
        title: 'Automated Expiry and Low-Stock Alert System',
        content:
          'Veterinary medications carry strict expiration compliances and seasonal shelf-lives. I developed an intelligent background alerting mechanism that continuously categorizes inventory into safety tiers: Healthy, Low Stock, and Expiry Warning. When thresholds are breached, pharmacy managers receive high-priority push notifications and visual indicators on their dashboard.',
      },
      {
        title: 'High-Volume SKU Search and Barcode Integration',
        content:
          'To assist pharmacy clerks during busy counter hours, I optimized the product catalog lookup. By leveraging debounced search queries and in-memory caching alongside mobile camera barcode scanning, search results for over 5,000 veterinary products render in under 50ms, allowing seamless stock checks and sales processing.',
      },
    ],
    coverImage: '/images/projects/vet-pharmacy/cover.png',
    images: [],
    order: 4,
  },
  {
    slug: 'couple-budget',
    title: 'Couple Budget App',
    shortDescription:
      'A collaborative financial management app enabling couples to track shared household expenses, set spending limits, and visualize long-term financial goals.',
    fullDescription:
      'Couple Budget App is a personal finance mobile platform designed specifically for couples and domestic partners seeking transparent, harmonious management of household finances. The app links two partner accounts into a unified budget dashboard while allowing individual privacy for personal spending discretion.\n\nUsers can establish shared monthly spending ceilings across custom categories, track recurring obligations such as rent, loans, and utility installments, and align scheduled expenses with payday calendars. Rich interactive charts break down monthly spending habits, identifying areas of excess expenditure and highlighting shared savings milestones.\n\nAs the freelance mobile developer, I developed the entire Flutter application, implementing interactive charts using Fl Chart, state synchronization using BLoC, and push notifications that alert partners when monthly category budgets approach critical thresholds.',
    category: 'Mobile App',
    status: 'Completed',
    role: 'Flutter Developer (Freelance)',
    techStack: [
      'Flutter',
      'Dart',
      'BLoC',
      'REST API',
      'Data Visualization (Charts)',
      'Push Notifications',
      'Financial Analytics',
    ],
    features: [
      'Synchronized dual-account budget dashboard with shared and private expense segregation',
      'Dynamic monthly category budget limits with automated near-limit percentage push alerts',
      'Installment and recurring payment scheduler mapped against monthly salary cycles',
      'Interactive financial visualization charts displaying category distributions and month-over-month trends',
      'Real-time expense logging with receipt attachment and partner comment threads',
    ],
    challenges: [
      'Seamlessly synchronizing transaction states between both partner devices without race conditions or duplicated entries',
      'Creating engaging, responsive financial charts that render smoothly across entry-level and flagship devices',
      'Balancing transparency with personal financial privacy through intuitive permission and tagging settings',
    ],
    outcomes: [
      'Helped couples eliminate financial miscommunications and maintain disciplined shared household budgets',
      'Provided visual clarity into recurring monthly expenses and debt payoff schedules',
      'Achieved a polished, enjoyable user experience that encourages consistent daily expense tracking',
    ],
    caseStudySections: [
      {
        title: 'Interactive Financial Data Visualization',
        content:
          'Visualizing complex expenditure patterns simply was paramount for user engagement. I integrated interactive charts that provide dynamic breakdowns of monthly expenditures into categorized pie and bar charts. Users can tap into specific slices to view granular itemized transactions, allowing couples to pinpoint saving opportunities at a glance.',
      },
      {
        title: 'Near-Limit Alert Engine and Shared Accountability',
        content:
          'To prevent unexpected overspending at the end of the month, I developed a proactive alert engine. When a category budget surpasses 80% and 95% of its allocated limit, both partners receive contextual notifications with spending velocity insights. This automated touchpoint fostered constructive conversations and proactive budget adjustments before limits were breached.',
      },
    ],
    coverImage: '/images/projects/couple-budget/cover.png',
    images: [],
    order: 5,
  },
  {
    slug: 'mazra3ty',
    title: 'Mazra3ty',
    shortDescription:
      'An agricultural management platform optimizing poultry and livestock farm cycles, feeding and medication schedules, and operational finances.',
    fullDescription:
      'Mazra3ty is a comprehensive farm management mobile application tailored for poultry and livestock producers. The platform modernizes agricultural bookkeeping by offering precise operational oversight across breeding cycles, feeding regimens, veterinary vaccinations, and daily mortality rates.\n\nThe app features an advanced scheduling engine that automatically calculates feeding quantities and medical dosages based on flock age and weight metrics. Additionally, a dedicated farm financial module tracks capital expenditures, fodder purchases, equipment maintenance, and wholesale distribution revenues, offering farm owners a clear picture of flock profitability.\n\nAs the freelance Flutter developer, I engineered the mobile application with an emphasis on offline reliability, knowing agricultural facilities often lack consistent high-speed internet. I implemented local data persistence, custom calendar and scheduling interfaces, and clean BLoC architecture for predictable state management.',
    category: 'Mobile App',
    status: 'Completed',
    role: 'Flutter Developer (Freelance)',
    techStack: [
      'Flutter',
      'Dart',
      'BLoC',
      'REST API',
      'Scheduling System',
      'Financial Tracking',
      'Offline-First',
    ],
    features: [
      'Production cycle tracking for poultry and livestock herds from intake through maturity and harvest',
      'Automated feeding schedules and veterinary medication reminder calendars based on animal age curves',
      'Daily flock health monitoring, weight gain tracking, and mortality rate logging with historical comparisons',
      'Comprehensive agricultural financial ledger tracking feed costs, medical supplies, labor, and market sales',
      'Offline-first data entry enabling farm workers to log field records in remote barns without active internet',
    ],
    challenges: [
      'Architecting a robust offline-first synchronization pipeline that handles farm records logged in cellular dead zones',
      'Translating complex agricultural growth curves and feed formulas into an easy-to-read, automated daily schedule',
      'Designing an intuitive interface suitable for rugged outdoor use by farm operators with limited software experience',
    ],
    outcomes: [
      'Eliminated manual paper logbooks and minimized human error in vital vaccination and feed distribution timetables',
      'Enabled farm owners to identify profitability leaks and track true cost-per-bird/animal across production cycles',
      'Delivered a resilient field application that functions reliably regardless of rural connectivity limitations',
    ],
    caseStudySections: [
      {
        title: 'Algorithmic Feeding & Medication Scheduling',
        content:
          'Animal husbandry demands strict feeding quantities and veterinary dosage cycles that change daily as flocks mature. I engineered a dynamic scheduling engine within the app that takes flock intake date and breed specifications to generate automated daily task timelines. Farm operators receive clear checklists for feed weights and medical supplements every morning.',
      },
      {
        title: 'Offline-First Field Logging for Rural Farms',
        content:
          'Because poultry barns and livestock pens are often shielded structures in remote rural regions, cellular connectivity cannot be assumed. I implemented an offline-first architecture utilizing local relational storage and a queued sync manager. Workers can record daily mortality counts, feed consumption, and temperature checks without latency, and the app seamlessly reconciles data once back within Wi-Fi range.',
      },
    ],
    coverImage: '/images/projects/mazra3ty/cover.png',
    images: [],
    order: 6,
  },
  {
    slug: 'delivery-route',
    title: 'Delivery Route App',
    shortDescription:
      'A courier route optimization application enabling delivery drivers to receive dispatch assignments, bypass traffic congestion, and automate customer proximity alerts.',
    fullDescription:
      'Delivery Route App is a specialized logistics mobile application engineered for courier drivers and parcel delivery networks. The platform streamlines last-mile delivery operations by translating complex multi-stop delivery manifests into optimized travel itineraries that minimize transit time and fuel consumption.\n\nDrivers receive order assignments in real time from central dispatchers, view dynamic traffic-aware route suggestions powered by Google Maps API, and trigger automated approach alerts as they near destination addresses. The app also features one-tap customer voice calling and digital proof-of-delivery capture via signature or photo.\n\nAs the freelance mobile developer, I developed the complete Flutter client app. I integrated background geolocation tracking with power-efficient location listeners, established BLoC state management to handle order status transitions, and integrated external map and telephony integrations.',
    category: 'Service App',
    status: 'Completed',
    role: 'Flutter Developer (Freelance)',
    techStack: [
      'Flutter',
      'Dart',
      'BLoC',
      'REST API',
      'Google Maps API',
      'Route Optimization',
      'Geolocation',
      'Push Notifications',
    ],
    features: [
      'Real-time order manifest dispatching and multi-stop destination sequence optimization',
      'Interactive navigation interface with live traffic overlay and intelligent re-routing',
      'Automated customer approach notifications sent via SMS and push alerts upon arrival within a set radius',
      'One-tap secure customer phone dialer and masked in-app messaging',
      'Digital proof-of-delivery (POD) module capturing recipient signatures, delivery photos, and timestamp coordinates',
      'Driver shift performance analytics showing completed drops, on-time delivery rates, and mileage',
    ],
    challenges: [
      'Balancing continuous background GPS tracking for live driver location with battery preservation throughout 8-to-10-hour shifts',
      'Handling spontaneous route adjustments when customers cancel, reschedule, or change delivery priorities mid-shift',
      'Gracefully managing mobile connection handoffs between Wi-Fi and multiple cellular carriers while on the road',
    ],
    outcomes: [
      'Reduced average driver transit duration per delivery by sequencing stops based on real-time traffic conditions',
      'Significantly decreased failed delivery attempts through automated customer approach alerts',
      'Enhanced delivery accountability and auditability with tamper-resistant digital proof-of-delivery capture',
    ],
    caseStudySections: [
      {
        title: 'Multi-Stop Route Optimization & Mapping Integration',
        content:
          'Last-mile delivery profitability hinges on route efficiency. I integrated the Google Maps Directions API and a traveling salesperson heuristic to sequence driver stops intelligently. Rather than navigating blindly by order creation time, drivers are guided along an optimal sequence that accounts for road closures, one-way streets, and traffic congestion, cutting unproductive driving mileage.',
      },
      {
        title: 'Proximity Geo-Fencing & Proactive Customer Alerts',
        content:
          'A primary bottleneck in package delivery is waiting for customers to answer their doors. I engineered an automated geofencing listener that detects when the courier approaches within 500 meters of the delivery destination. The system automatically triggers an approach SMS to the recipient, ensuring they are ready to receive the package and shortening drop-off turnaround times.',
      },
    ],
    coverImage: '/images/projects/delivery-route/cover.png',
    images: [],
    order: 7,
  },
  {
    slug: 'car-wash',
    title: 'Car Wash App',
    shortDescription:
      'An on-demand car care and detailing booking app featuring flexible service scheduling, mobile service unit dispatch, and live job status tracking.',
    fullDescription:
      'Car Wash App is a customer-centric automotive service booking platform designed to modernize car wash and auto-detailing operations. The application bridges vehicle owners with both fixed-facility wash centers and mobile detailing units that service vehicles directly at homes or corporate office parking lots.\n\nCustomers can select their vehicle make and model, choose from tiered detailing packages, schedule immediate or future appointment slots, and track the servicing progress of their vehicle through real-time step updates. Service technicians receive assigned job queues, navigation to customer vehicle locations, and checklist verifications.\n\nAs the freelance Flutter developer, I designed and built the mobile client application. I implemented clean architecture using BLoC, crafted intuitive vehicle selector components, integrated seamless slot booking calendars, and established push notification workflows to keep car owners informed at every wash stage.',
    category: 'Service App',
    status: 'Completed',
    role: 'Flutter Developer (Freelance)',
    techStack: [
      'Flutter',
      'Dart',
      'BLoC',
      'REST API',
      'Booking System',
      'Real-Time Tracking',
      'Push Notifications',
    ],
    features: [
      'Customizable service booking flow supporting tiered wash packages, interior treatments, and add-on detailing options',
      'Flexible scheduling calendar with real-time bay and mobile technician availability',
      'Live service progress timeline tracking vehicle intake, wash, interior detail, quality inspection, and completion',
      'Vehicle garage profile storing multiple car makes, models, license plates, and preferred wash settings',
      'Technician dispatch module with customer address navigation and service photo inspection uploads',
      'Automated notifications alerting customers when technicians arrive, begin service, and finish detailing',
    ],
    challenges: [
      'Preventing double-booking and slot overlaps across both on-site bays and roving mobile detailing teams',
      'Designing an intuitive, step-by-step service customizer that remains uncluttered despite numerous package add-ons',
      'Maintaining live status synchronization between technician actions and customer screen updates',
    ],
    outcomes: [
      'Transformed walk-in queuing into an organized, pre-booked service pipeline with higher average customer ticket value',
      'Eliminated customer waiting room uncertainty through transparent real-time status notifications',
      'Provided service technicians with standardized digital checklists, boosting service consistency and quality',
    ],
    caseStudySections: [
      {
        title: 'Dynamic Appointment Scheduling & Real-Time Availability',
        content:
          'Scheduling automotive detailing requires balancing bay capacity, technician schedules, and estimated vehicle service durations. I implemented a dynamic calendar booking interface that queries backend capacity in real time. Available appointment windows dynamically adapt based on the selected package duration, completely eliminating overbooking conflicts.',
      },
      {
        title: 'Live Service Status Tracker',
        content:
          'To replace customer anxiety and idle waiting, I crafted an engaging visual progress stepper inspired by package tracking interfaces. Customers receive live milestone updates as their vehicle moves through intake, exterior washing, deep interior vacuuming, and final inspection. Technicians trigger these updates with single-tap checklist verifications, keeping clients delighted and informed.',
      },
    ],
    coverImage: '/images/projects/car-wash/cover.png',
    images: [],
    order: 8,
  },
  {
    slug: 'sejadah-studio',
    title: 'SEJADAH Studio — Custom Rugs & E-commerce',
    shortDescription:
      'An artisanal e-commerce storefront for custom tufted rugs and prayer carpets, featuring dynamic product catalogs, bilingual Arabic/English support, and cloud database integration.',
    fullDescription:
      'SEJADAH Studio is a dedicated digital commerce experience designed for a contemporary rug and custom tufting design studio. The platform showcases high-end handmade prayer carpets and customized artistic rugs with seamless bilingual exploration in Arabic and English.\n\nThe front-end architecture is built using Next.js and Tailwind CSS with responsive layout patterns that give visual prominence to craftsmanship, texture, and product variants. Backend integration utilizes Supabase PostgreSQL and secure cloud storage to manage catalog data, product specifications, inventory status, and customer inquiries with high performance and minimal latency.\n\nThe project emphasizes clean product discovery, fluid transitions, and a streamlined purchasing workflow tailored to design-conscious shoppers and custom commission requests across regional and international markets.',
    category: 'E-commerce',
    status: 'Completed',
    role: 'Front-End & Full-Stack Developer',
    techStack: [
      'Next.js',
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Supabase',
      'PostgreSQL',
      'Framer Motion',
      'Cloud Storage',
    ],
    features: [
      'Bilingual localization with seamless Arabic and English store browsing',
      'Interactive product gallery with high-resolution imagery and material details',
      'Dynamic product catalog with filtering across collections, dimensions, and custom tuft designs',
      'Custom rug commission request workflow with design specification intake',
      'Shopping cart state management and optimized checkout navigation',
      'Supabase PostgreSQL database integration for inventory and dynamic product data',
    ],
    challenges: [
      'Implementing responsive, high-performance image galleries that highlight rug textures without impacting page load speeds',
      'Architecting bidirectional localization (LTR/RTL) across all store components and checkout steps',
      'Managing reactive cart states across client navigation with real-time stock verification',
    ],
    outcomes: [
      'Delivered a modern, production-ready e-commerce platform live at sejadahstudio.com',
      'Enhanced customer engagement through fast page loads and rich visual product storytelling',
      'Established a scalable cloud data architecture enabling straightforward catalog updates via Supabase',
    ],
    caseStudySections: [
      {
        title: 'Crafting a Visually Rich E-Commerce Journey',
        content:
          'Tufted carpets and bespoke prayer rugs demand high visual fidelity. I built responsive product showcases with optimized image delivery, progressive loading, and fine-grained typography that conveys the artisanal quality of each handcrafted piece.',
      },
      {
        title: 'Bilingual Architecture & Cloud Data Layer',
        content:
          'To serve both Middle Eastern and international clientele, the application provides comprehensive English and Arabic experiences. The data layer utilizes Supabase PostgreSQL to efficiently store product variants, pricing tiers, and inquiries with instant updates.',
      },
    ],
    coverImage: '/images/projects/sejadah-studio/cover.png',
    images: [],
    liveUrl: 'https://www.sejadahstudio.com/en',
    order: 9,
  },
  {
    slug: 'glowvia',
    title: 'Glowvia — Skincare & Haircare Brand',
    shortDescription:
      'A pharmacist-formulated skincare and haircare digital brand experience focused on routine-based beauty solutions and curated product recommendations.',
    fullDescription:
      'Glowvia is an e-commerce brand experience rooted in science-backed beauty and personal care, centered around the philosophy "Formulated by a Pharmacist" (Dr. Kholoud Waly). The platform was developed to showcase premium skincare and haircare products through an educational and routine-oriented digital storefront.\n\nThe user experience is structured around skincare routines (cleansing, hydration, treatment, and protection) rather than generic product lists, enabling customers to discover complementary products tailored to specific skin and hair concerns. Built with Next.js and Tailwind CSS, the application offers snappy page transitions, responsive mobile-first navigation, and a modern aesthetic reflecting dermatological credibility.\n\nProduct assets and media are served through optimized cloud storage integration, ensuring quick load times and high visual fidelity across smartphones and desktop browsers alike.',
    category: 'E-commerce',
    status: 'Completed',
    role: 'Front-End Developer',
    techStack: [
      'Next.js',
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Supabase Storage',
      'Framer Motion',
      'Responsive Design',
    ],
    features: [
      'Routine-centric shopping architecture grouping products by skin and hair regimens',
      'Dermatological product highlight badges emphasizing pharmacist-formulated credentials',
      'Comprehensive ingredient transparency and usage guides on product detail pages',
      'Interactive shopping cart with item quantity controls and instant price calculation',
      'Responsive mobile-first layout optimized for social media referral traffic',
      'Cloud storage media integration for fast product photography delivery',
    ],
    challenges: [
      'Organizing multi-step skincare routines into a coherent, non-overwhelming browsing journey',
      'Optimizing visual media delivery to ensure instantaneous loading on mobile connections',
      'Balancing medical authority and aesthetic lifestyle appeal in typography and layout',
    ],
    outcomes: [
      'Successfully deployed live storefront showcasing pharmacist-formulated beauty lines',
      'Created an intuitive shopping flow emphasizing complete beauty regimens over isolated items',
      'Achieved high mobile Lighthouse performance scores with lightweight, optimized code',
    ],
    caseStudySections: [
      {
        title: 'Routine-Driven Product Categorization',
        content:
          'Rather than relying solely on traditional product grids, the storefront guides shoppers through step-by-step skincare and haircare routines. This approach highlights product synergy and increases customer cart sizes while providing clear dermatological guidance.',
      },
      {
        title: 'Mobile Performance & Cloud Media Optimization',
        content:
          'Because the majority of beauty shoppers arrive via mobile and social channels, every component was optimized for touch navigation and sub-second asset delivery using Next.js image optimization and Supabase Storage caching.',
      },
    ],
    coverImage: '/images/projects/glowvia/cover.png',
    images: [],
    liveUrl: 'https://glowviacare.vercel.app/',
    order: 10,
  },
  {
    slug: 'dotdev',
    title: 'DotDev — Digital Solutions & Software Services',
    shortDescription:
      'A modern corporate web platform showcasing custom software solutions, enterprise SaaS modules, and technology consulting for Middle Eastern businesses.',
    fullDescription:
      'DotDev is a digital presence and corporate platform designed for a forward-thinking software solutions provider. The platform highlights enterprise products and bespoke software engineering services, with a strong focus on serving enterprises and SMEs across the Saudi Arabian and GCC markets.\n\nThe website presents an integrated suite of business solutions including HR Management, ERP, CRM, Point of Sale (POS), and custom software engineering. Built on Next.js, TypeScript, Tailwind CSS, and Framer Motion, it features smooth interactive animations, dark mode aesthetic with glowing accents, and clear value propositions for decision-makers.\n\nPotential clients can explore interactive solution breakdowns, service methodologies, and initiate consultation requests through structured intake channels, providing an authoritative and high-conversion company showcase.',
    category: 'Web Platform',
    status: 'Completed',
    role: 'Front-End Developer',
    techStack: [
      'Next.js',
      'TypeScript',
      'Tailwind CSS',
      'Framer Motion',
      'Vercel',
      'Responsive UI/UX',
    ],
    features: [
      'Comprehensive enterprise solution showcases covering HR, ERP, CRM, and POS systems',
      'Engaging interactive UI with smooth Framer Motion entrance and hover animations',
      'Service methodology breakdown demonstrating end-to-end software delivery process',
      'Structured consultation and project inquiry contact forms for qualified business leads',
      'Fully responsive modern design with tech-forward dark aesthetic and subtle glassmorphic elements',
      'Production deployment on Vercel with high availability and edge caching',
    ],
    challenges: [
      'Presenting complex enterprise software offerings in an approachable, engaging visual language',
      'Crafting subtle, high-performance scroll and hover animations that enhance without distracting',
      'Ensuring consistent performance and rapid first-contentful paint across diverse client devices',
    ],
    outcomes: [
      'Delivered a cohesive, authoritative corporate web presence live at dot-dev-pi.vercel.app',
      'Effectively unified diverse software products under a singular modern brand identity',
      'Established an efficient client onboarding and consultation inquiry pipeline',
    ],
    caseStudySections: [
      {
        title: 'Modern B2B Technology Showcase',
        content:
          'Enterprise decision-makers value clarity, speed, and professionalism. I structured the information architecture to clearly demonstrate DotDev core software modules—such as HR, ERP, and CRM—with sleek visual cards and feature summaries.',
      },
      {
        title: 'Interactive Animation & Motion Polish',
        content:
          'Utilizing Framer Motion and modern Tailwind utilities, the interface incorporates fluid scroll reveals, subtle hover elevations, and dynamic glassmorphism to project engineering excellence and modern tech standards.',
      },
    ],
    coverImage: '/images/projects/dotdev/cover.png',
    images: [],
    liveUrl: 'https://dot-dev-pi.vercel.app/',
    order: 11,
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getAdjacentProjects(slug: string): {
  prev: Project | null;
  next: Project | null;
} {
  const currentIndex = projects.findIndex((project) => project.slug === slug);
  if (currentIndex === -1) {
    return { prev: null, next: null };
  }
  const prev = currentIndex > 0 ? projects[currentIndex - 1] : null;
  const next = currentIndex < projects.length - 1 ? projects[currentIndex + 1] : null;
  return { prev, next };
}
