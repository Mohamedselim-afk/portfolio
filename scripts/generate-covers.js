const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const projects = [
  {
    slug: 'mashariq',
    title: 'Mashariq App',
    category: 'Enterprise Hajj Operations',
    role: 'Primary Front-End Developer',
    accent1: '#3B82F6',
    accent2: '#8B5CF6',
    bg1: '#0B0F19',
    bg2: '#111827',
    badge: '10+ Enterprise Modules',
    kpi1: '4,850 Active Field Staff',
    kpi2: '99.4% On-time Operations',
    kpi3: 'HajjFog Real-time Channel',
    tag: 'Flutter / BLoC / Clean Architecture',
    sub: 'Workforce Dispatch • Labor Management • Incident Escalation'
  },
  {
    slug: 'hajj-app',
    title: 'Hajj App — Pilgrim Guide',
    category: 'Citizen & Pilgrim Mobile Companion',
    role: 'Mobile Developer',
    accent1: '#10B981',
    accent2: '#059669',
    bg1: '#061A14',
    bg2: '#0F2E23',
    badge: 'Live Geolocation & Guide',
    kpi1: 'Camp Allocation: B-14 Mina',
    kpi2: 'Authorized Visit Schedules',
    kpi3: 'Instant Support & Inquiries',
    tag: 'Flutter / Geolocation / Maps',
    sub: 'Sacred Landmarks • Multilingual • Offline Support'
  },
  {
    slug: 'airport-checkin',
    title: 'Airport Check-In Bags',
    category: 'Aviation & Travel Service App',
    role: 'Flutter Developer (Freelance)',
    accent1: '#06B6D4',
    accent2: '#3B82F6',
    bg1: '#081726',
    bg2: '#0D233A',
    badge: 'Express Bag Drop & QR Pass',
    kpi1: 'Flight: SV-124 to Riyadh',
    kpi2: 'Baggage: 2 Pieces Verified',
    kpi3: 'Drop-off Window: 08:30 AM',
    tag: 'Flutter / QR Generation / Local Cache',
    sub: 'Fast Counter Clearance • Automated Weight • Push Alerts'
  },
  {
    slug: 'vet-pharmacy',
    title: 'Vet Pharmacy App',
    category: 'Veterinary Healthcare & Inventory',
    role: 'Flutter Developer (Freelance)',
    accent1: '#F43F5E',
    accent2: '#FB7185',
    bg1: '#1F0B14',
    bg2: '#2E111E',
    badge: 'Automated Expiry & SKU Audit',
    kpi1: '5,000+ Medication Catalog',
    kpi2: 'Proactive 30-Day Expiry Alert',
    kpi3: 'Staff Shift POS Tracking',
    tag: 'Flutter / Barcode Scanner / Inventory ERP',
    sub: 'Batch Auditing • Stock Thresholds • Shift Sales'
  },
  {
    slug: 'couple-budget',
    title: 'Couple Budget App',
    category: 'Shared Finance & Expense Tracker',
    role: 'Flutter Developer (Freelance)',
    accent1: '#F59E0B',
    accent2: '#D97706',
    bg1: '#1C1304',
    bg2: '#2B1E08',
    badge: 'Dual-Account Synchronization',
    kpi1: 'Monthly Spend: $2,840 / $3,500',
    kpi2: 'Rent & Utilities Scheduled',
    kpi3: 'Near-Limit Alert: Dining at 85%',
    tag: 'Flutter / Fl Chart / Push Notifications',
    sub: 'Category Ceilings • Spending Analytics • Partner Sync'
  },
  {
    slug: 'mazra3ty',
    title: 'Mazra3ty Farm Management',
    category: 'Agricultural & Livestock Operations',
    role: 'Flutter Developer (Freelance)',
    accent1: '#84CC16',
    accent2: '#65A30D',
    bg1: '#101B05',
    bg2: '#1B2C0A',
    badge: 'Flock Cycles & Feed Scheduling',
    kpi1: 'Batch #104: 12,000 Broilers',
    kpi2: 'Daily Feed: 420kg Starter Feed',
    kpi3: 'Vaccination Day 14 Verified',
    tag: 'Flutter / Offline-First / Hive Database',
    sub: 'Daily Growth Curves • Medical Dosage • Ledger'
  },
  {
    slug: 'delivery-route',
    title: 'Delivery Route App',
    category: 'Last-Mile Courier & Logistics',
    role: 'Flutter Developer (Freelance)',
    accent1: '#3B82F6',
    accent2: '#06B6D4',
    bg1: '#071228',
    bg2: '#0C1E3D',
    badge: 'Traffic-Aware Route Sequence',
    kpi1: 'Manifest: 18 Drop Stops',
    kpi2: 'Next Drop: 450m • Auto SMS Sent',
    kpi3: 'Digital Proof of Delivery (POD)',
    tag: 'Flutter / Google Maps API / Geofencing',
    sub: 'Real-time Re-routing • Masked Phone • Turn Navigation'
  },
  {
    slug: 'car-wash',
    title: 'Car Wash Booking App',
    category: 'On-Demand Automotive Detailing',
    role: 'Flutter Developer (Freelance)',
    accent1: '#A855F7',
    accent2: '#7C3AED',
    bg1: '#160926',
    bg2: '#24103D',
    badge: 'Live Step-by-Step Servicing',
    kpi1: 'BMW 4 Series • Bay #03',
    kpi2: 'Package: Deep Interior Detail',
    kpi3: 'Live Step: Foam Rinse (75%)',
    tag: 'Flutter / Booking Engine / Push Updates',
    sub: 'Mobile Unit Dispatch • Flexible Slots • Technician Logs'
  },
  {
    slug: 'sejadah-studio',
    title: 'SEJADAH Studio Storefront',
    category: 'Artisanal Rugs E-Commerce',
    role: 'Front-End & Full-Stack Developer',
    accent1: '#F472B6',
    accent2: '#FB7185',
    bg1: '#1F0B18',
    bg2: '#2D1024',
    badge: 'Bilingual En / Ar E-Commerce',
    kpi1: 'Handcrafted Mihrab Collection',
    kpi2: 'Custom Tufting Intake Form',
    kpi3: 'Supabase Cloud Database',
    tag: 'Next.js / React / TypeScript / Tailwind',
    sub: 'Artisanal Commerce • Responsive Gallery • Fast Checkout'
  },
  {
    slug: 'glowvia',
    title: 'Glowvia Skincare & Beauty',
    category: 'Dermatological Skincare Brand',
    role: 'Front-End Developer',
    accent1: '#FB7185',
    accent2: '#F43F5E',
    bg1: '#1F0B13',
    bg2: '#2F111D',
    badge: 'Formulated by a Pharmacist',
    kpi1: 'Routine: Cleanser → Serum → Cream',
    kpi2: 'High Mobile Lighthouse 98',
    kpi3: 'Supabase Cloud Media Storage',
    tag: 'Next.js / TypeScript / Tailwind / Motion',
    sub: 'Routine Architecture • Product Education • Fast Cart'
  },
  {
    slug: 'dotdev',
    title: 'DotDev Corporate Platform',
    category: 'Software Solutions & Services',
    role: 'Front-End Developer',
    accent1: '#6366F1',
    accent2: '#8B5CF6',
    bg1: '#0B0B17',
    bg2: '#131326',
    badge: 'Enterprise SaaS & Services',
    kpi1: 'HR Management & ERP Suites',
    kpi2: 'Custom Mobile & Web Systems',
    kpi3: 'KSA & GCC Business Focus',
    tag: 'Next.js / TypeScript / Framer Motion / Vercel',
    sub: 'Corporate Digital Presence • Modern Dark UI • Lead Intake'
  }
];

function escapeXml(unsafe) {
  if (!unsafe) return '';
  return String(unsafe)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function generateSvg(raw) {
  const p = {
    ...raw,
    title: escapeXml(raw.title),
    categoryUpper: escapeXml(raw.category.toUpperCase()),
    role: escapeXml(raw.role),
    badgeUpper: escapeXml(raw.badge.toUpperCase()),
    kpi1: escapeXml(raw.kpi1),
    kpi2: escapeXml(raw.kpi2),
    kpi3: escapeXml(raw.kpi3),
    tag: escapeXml(raw.tag),
    sub: escapeXml(raw.sub),
  };

  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="750" viewBox="0 0 1200 750" fill="none">
    <defs>
      <linearGradient id="bg-${p.slug}" x1="0" y1="0" x2="1200" y2="750" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="${p.bg1}" />
        <stop offset="50%" stop-color="${p.bg2}" />
        <stop offset="100%" stop-color="#05070B" />
      </linearGradient>
      
      <linearGradient id="accent-${p.slug}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${p.accent1}" />
        <stop offset="100%" stop-color="${p.accent2}" />
      </linearGradient>

      <linearGradient id="cardGrad-${p.slug}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="rgba(255,255,255,0.08)" />
        <stop offset="100%" stop-color="rgba(255,255,255,0.02)" />
      </linearGradient>

      <radialGradient id="glow-${p.slug}" cx="80%" cy="20%" r="60%">
        <stop offset="0%" stop-color="${p.accent1}" stop-opacity="0.35" />
        <stop offset="100%" stop-color="${p.accent1}" stop-opacity="0" />
      </radialGradient>

      <pattern id="grid-${p.slug}" width="40" height="40" patternUnits="userSpaceOnUse">
        <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255,255,255,0.04)" stroke-width="1"/>
        <circle cx="0" cy="0" r="1.5" fill="${p.accent1}" fill-opacity="0.25" />
      </pattern>
    </defs>

    <!-- Background -->
    <rect width="1200" height="750" fill="url(#bg-${p.slug})" />
    <rect width="1200" height="750" fill="url(#glow-${p.slug})" />
    <rect width="1200" height="750" fill="url(#grid-${p.slug})" />

    <!-- Ambient Geometric Circles -->
    <circle cx="1100" cy="150" r="280" stroke="${p.accent1}" stroke-opacity="0.15" stroke-width="1.5" fill="none" />
    <circle cx="1100" cy="150" r="190" stroke="${p.accent2}" stroke-opacity="0.12" stroke-width="1" stroke-dasharray="6 6" fill="none" />
    <circle cx="100" cy="650" r="220" stroke="${p.accent1}" stroke-opacity="0.1" stroke-width="1" fill="none" />

    <!-- Mockup Container Window -->
    <g transform="translate(80, 70)">
      <!-- Window Shadow and Backdrop -->
      <rect x="0" y="0" width="1040" height="610" rx="24" fill="#0D111A" stroke="rgba(255,255,255,0.12)" stroke-width="1.5" />
      
      <!-- Top Window Bar -->
      <rect x="0" y="0" width="1040" height="56" rx="24" fill="rgba(255,255,255,0.04)" />
      <path d="M 0 56 L 1040 56" stroke="rgba(255,255,255,0.08)" stroke-width="1" />
      
      <!-- Window Controls -->
      <circle cx="36" cy="28" r="7" fill="#FF5F56" />
      <circle cx="58" cy="28" r="7" fill="#FFBD2E" />
      <circle cx="80" cy="28" r="7" fill="#27C93F" />

      <!-- URL Pill -->
      <rect x="120" y="14" width="380" height="28" rx="8" fill="rgba(0,0,0,0.4)" stroke="rgba(255,255,255,0.08)" />
      <circle cx="136" cy="28" r="4" fill="${p.accent1}" />
      <text x="150" y="32" fill="#94A3B8" font-family="monospace, Inter, sans-serif" font-size="12" font-weight="500">
        https://${p.slug}.production.app/dashboard
      </text>

      <!-- Category Pill (Top Right) -->
      <rect x="800" y="14" width="210" height="28" rx="14" fill="${p.accent1}" fill-opacity="0.18" stroke="${p.accent1}" stroke-opacity="0.4" />
      <text x="905" y="32" fill="#FFFFFF" font-family="Inter, sans-serif" font-size="11" font-weight="700" text-anchor="middle" letter-spacing="0.5">
        ${p.badgeUpper}
      </text>

      <!-- Inner Application Canvas -->
      <g transform="translate(45, 90)">
        <!-- Subtitle category -->
        <text x="0" y="20" fill="${p.accent1}" font-family="Inter, sans-serif" font-size="14" font-weight="700" letter-spacing="1.5">
          ${p.categoryUpper}
        </text>

        <!-- Project Title -->
        <text x="0" y="65" fill="#FFFFFF" font-family="Inter, system-ui, sans-serif" font-size="34" font-weight="800" letter-spacing="-0.5">
          ${p.title}
        </text>

        <!-- Sub description -->
        <text x="0" y="100" fill="#94A3B8" font-family="Inter, sans-serif" font-size="16" font-weight="400">
          ${p.sub}
        </text>

        <!-- 3 Modern KPI Metric Cards -->
        <g transform="translate(0, 135)">
          <!-- Card 1 -->
          <rect x="0" y="0" width="300" height="105" rx="16" fill="url(#cardGrad-${p.slug})" stroke="rgba(255,255,255,0.08)" stroke-width="1" />
          <circle cx="32" cy="35" r="14" fill="${p.accent1}" fill-opacity="0.2" />
          <path d="M 26 35 L 30 39 L 38 31" stroke="${p.accent1}" stroke-width="2" fill="none" stroke-linecap="round" />
          <text x="56" y="32" fill="#94A3B8" font-family="Inter, sans-serif" font-size="11" font-weight="600" letter-spacing="0.5">STATUS VERIFICATION</text>
          <text x="56" y="54" fill="#FFFFFF" font-family="Inter, sans-serif" font-size="13.5" font-weight="700">${p.kpi1}</text>
          <rect x="24" y="80" width="252" height="6" rx="3" fill="rgba(255,255,255,0.08)" />
          <rect x="24" y="80" width="210" height="6" rx="3" fill="url(#accent-${p.slug})" />

          <!-- Card 2 -->
          <rect x="325" y="0" width="300" height="105" rx="16" fill="url(#cardGrad-${p.slug})" stroke="rgba(255,255,255,0.08)" stroke-width="1" />
          <circle cx="357" cy="35" r="14" fill="${p.accent2}" fill-opacity="0.2" />
          <circle cx="357" cy="35" r="5" fill="${p.accent2}" />
          <text x="381" y="32" fill="#94A3B8" font-family="Inter, sans-serif" font-size="11" font-weight="600" letter-spacing="0.5">PERFORMANCE INDEX</text>
          <text x="381" y="54" fill="#FFFFFF" font-family="Inter, sans-serif" font-size="13.5" font-weight="700">${p.kpi2}</text>
          <rect x="349" y="80" width="252" height="6" rx="3" fill="rgba(255,255,255,0.08)" />
          <rect x="349" y="80" width="235" height="6" rx="3" fill="${p.accent2}" />

          <!-- Card 3 -->
          <rect x="650" y="0" width="300" height="105" rx="16" fill="url(#cardGrad-${p.slug})" stroke="rgba(255,255,255,0.08)" stroke-width="1" />
          <circle cx="682" cy="35" r="14" fill="${p.accent1}" fill-opacity="0.2" />
          <text x="678" y="39" fill="${p.accent1}" font-family="Inter, sans-serif" font-size="12" font-weight="800">⚡</text>
          <text x="706" y="32" fill="#94A3B8" font-family="Inter, sans-serif" font-size="11" font-weight="600" letter-spacing="0.5">CORE ARCHITECTURE</text>
          <text x="706" y="54" fill="#FFFFFF" font-family="Inter, sans-serif" font-size="13.5" font-weight="700">${p.kpi3}</text>
          <rect x="674" y="80" width="252" height="6" rx="3" fill="rgba(255,255,255,0.08)" />
          <rect x="674" y="80" width="180" height="6" rx="3" fill="url(#accent-${p.slug})" />
        </g>

        <!-- Bottom Action & Tech Stack Bar -->
        <g transform="translate(0, 270)">
          <rect x="0" y="0" width="950" height="75" rx="18" fill="rgba(0,0,0,0.4)" stroke="rgba(255,255,255,0.08)" stroke-width="1" />
          
          <!-- Role Label -->
          <text x="30" y="33" fill="#64748B" font-family="Inter, sans-serif" font-size="11" font-weight="600" letter-spacing="0.5">ENGINEERING ROLE</text>
          <text x="30" y="54" fill="#E2E8F0" font-family="Inter, sans-serif" font-size="15" font-weight="700">${p.role}</text>

          <!-- Divider -->
          <line x1="320" y1="15" x2="320" y2="60" stroke="rgba(255,255,255,0.1)" stroke-width="1" />

          <!-- Tech Stack -->
          <text x="350" y="33" fill="#64748B" font-family="Inter, sans-serif" font-size="11" font-weight="600" letter-spacing="0.5">CORE TECHNOLOGIES &amp; PATTERNS</text>
          <text x="350" y="54" fill="${p.accent1}" font-family="monospace, Inter, sans-serif" font-size="14" font-weight="600">${p.tag}</text>

          <!-- Verified Live Indicator -->
          <rect x="800" y="20" width="120" height="35" rx="10" fill="url(#accent-${p.slug})" />
          <text x="860" y="42" fill="#FFFFFF" font-family="Inter, sans-serif" font-size="12" font-weight="700" text-anchor="middle">
            VERIFIED APP
          </text>
        </g>
      </g>
    </g>
  </svg>`;
}

async function run() {
  for (const p of projects) {
    const svgStr = generateSvg(p);
    const destDir = path.join(process.cwd(), 'public', 'images', 'projects', p.slug);
    if (!fs.existsSync(destDir)) {
      fs.mkdirSync(destDir, { recursive: true });
    }
    const destFile = path.join(destDir, 'cover.png');
    
    await sharp(Buffer.from(svgStr))
      .png({ quality: 95 })
      .toFile(destFile);
      
    console.log(`Generated cover for ${p.slug} -> ${destFile}`);
  }
  console.log('All 11 project covers successfully generated!');
}

run().catch(console.error);
