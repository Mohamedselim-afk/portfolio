# Mohamed Selim — Software Engineer & Flutter Specialist Portfolio

A production-ready personal portfolio website for **Mohamed Selim**, a Software Engineer with extensive experience in Flutter mobile architecture, ASP.NET Core backend integration, and modern web platforms.

---

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Build for Production
```bash
npm run build
```

### 4. Code Quality & Linting
```bash
npm run lint
npx tsc --noEmit
```

---

## 🛠️ Technology Stack

- **Framework**: Next.js 15+ (App Router, Turbopack, Partial Prerendering)
- **Language**: TypeScript (Strict Mode)
- **Styling**: Tailwind CSS v4 (Design tokens via CSS Variables)
- **Animations**: Framer Motion (reduced-motion accessible)
- **Icons**: Lucide React + Custom SVG Brand Icons
- **Typography**: Inter (Google Fonts via `next/font`)
- **Deployment**: Vercel Ready

---

## 📂 Project Structure

```
src/
├── app/
│   ├── layout.tsx              # Root layout with SEO metadata & Inter font
│   ├── page.tsx                # Homepage assembling all featured sections
│   ├── about/
│   │   └── page.tsx            # Full biography, honors & qualifications
│   ├── contact/
│   │   └── page.tsx            # Direct contact info + interactive email form
│   ├── projects/
│   │   ├── page.tsx            # 8 selected projects archive
│   │   └── [slug]/
│   │       └── page.tsx        # Dynamic case study page (SSG + Metadata)
│   ├── sitemap.ts              # Dynamic sitemap generator
│   └── robots.ts               # Robots.txt configuration
│
├── components/
│   ├── layout/                 # Navbar, MobileMenu, Footer, ThemeToggle
│   ├── sections/               # Hero, ProjectsShowcase, TechnicalExpertise, etc.
│   ├── projects/               # ProjectCard
│   ├── contact/                # ContactForm
│   └── ui/                     # Button, Badge, Container, SectionHeading, etc.
│
├── data/
│   ├── projects.ts             # 8 real verified project case studies from CV
│   ├── experience.ts           # METLASOFT, Freelance, and HTI honors degree
│   ├── skills.ts               # Categorized skills (Mobile, Backend, Web, Tools)
│   ├── navigation.ts           # Header navigation links
│   └── siteConfig.ts           # Master configuration (social URLs, email, phones)
│
├── types/                      # Project, Experience, and Skill interfaces
└── lib/                        # cn utility & font config
```

---

## 💼 Featured Projects Included

1. **Mashariq App** — Enterprise Hajj Operations Management System (METLASOFT, 10+ modules)
2. **Hajj App** — Pilgrim-Facing Citizen Mobile Application (METLASOFT)
3. **Airport Check-In Bags App** — Baggage Pre-Booking & QR Code System (Freelance)
4. **Vet Pharmacy App** — Veterinary Inventory & Staff Sales Tracking (Freelance)
5. **Couple Budget App** — Shared Expense Tracker with Analytical Charts (Freelance)
6. **Mazra3ty App** — Poultry & Livestock Farm Production Management (Freelance)
7. **Delivery Route App** — Multi-Stop Route Optimization & Dispatch (Freelance)
8. **Car Wash App** — On-Demand Automotive Service Booking & Tracking (Freelance)

---

## 🎨 Adding Real Screenshots

To replace the automatic geometric typographic covers with actual screenshots:

1. Place your PNG/JPG images inside:
   ```
   public/images/projects/{slug}/
   ```
   *(e.g., `public/images/projects/mashariq/cover.png` or `screenshot-1.png`)*
2. In `src/data/projects.ts`, add the image paths to the `images: []` array of that project.

---

## 🌐 Updating Social Profiles & Contact Info

Edit `src/data/siteConfig.ts` to customize:
- Your verified LinkedIn URL
- Your verified GitHub URL
- Phone numbers and direct contact details

---

## 🚢 Deploying to Vercel

1. Push this repository to GitHub.
2. Go to [vercel.com](https://vercel.com) and import the repository.
3. Keep default settings (`Framework Preset: Next.js`).
4. Click **Deploy**.
5. Once deployed, add your custom domain in the Vercel dashboard under **Project Settings > Domains**.
