# Soumya Biswas — Portfolio

A dark, data-engineering-themed personal portfolio built with Next.js and Tailwind CSS. It showcases experience as an AI/ML and Data Engineer, including ETL pipelines, backend APIs, RAG workflows, skills, education, certifications, and a downloadable resume.

## Features

- Responsive dark UI with a data-engineering theme
- Animated data-flow network, node pulses, grid/dot matrix, and code snippets
- Hero profile section with circular portrait and pipeline status card
- Sections for About, Experience, Projects, Skills, Education, Certifications, and Contact
- Project cards with technology tags
- Scroll reveal animations with reduced-motion support
- Resume download/preview from `public/Soumya_Biswas_Resume.pdf`
- SEO metadata and Open Graph tags

## Tech Stack

- [Next.js 16](https://nextjs.org/)
- [React 19](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS 4](https://tailwindcss.com/)
- [Lucide React](https://lucide.dev/) icons
- Google Fonts via `next/font` (Geist and Geist Mono)

## Getting Started

### Prerequisites

- Node.js 20+ (tested with Node 24)
- npm

### Installation

```bash
npm install
```

### Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Production build

```bash
npm run build
npm start
```

### Lint

```bash
npm run lint
```

## Project Structure

```text
.
├── public/
│   ├── profile.jpg                        # Profile portrait
│   └── Soumya_Biswas_Resume.pdf           # Downloadable resume
├── src/
│   ├── app/
│   │   ├── globals.css                    # Theme, animations, background utilities
│   │   ├── layout.tsx                     # Root layout, fonts, metadata
│   │   └── page.tsx                       # Main portfolio page and content
│   └── components/
│       ├── data-background.tsx            # Animated data-engineering background
│       ├── icons.tsx                      # Custom icons
│       ├── reveal.tsx                     # Scroll-reveal wrapper
│       └── site-header.tsx                # Sticky navbar and mobile menu
├── next.config.ts
├── package.json
└── tsconfig.json
```

## Editing Content

Most content is defined at the top of `src/app/page.tsx`:

- `stats` — Hero highlights
- `focusAreas` — About cards
- `experienceGroups` — Work experience
- `projects` — Selected projects
- `skillGroups` — Skill categories and tags
- `education`, `certifications` — Education and credentials
- `linkedinUrl`, `email`, `phone`, `resumeUrl` — Contact and resume links

To change the profile photo, replace `public/profile.jpg` with another square image. To change the resume, replace `public/Soumya_Biswas_Resume.pdf`.

## Deploying to Vercel

Vercel auto-detects Next.js, so no extra configuration is required.

### Option 1 — Vercel CLI

```bash
npx vercel login
npx vercel --prod
```

### Option 2 — Git integration

1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Import the repository at [vercel.com/new](https://vercel.com/new).
3. Keep the default Next.js settings and deploy.

## Contact

- **LinkedIn:** [linkedin.com/in/soumya-biswas-54a145264](https://www.linkedin.com/in/soumya-biswas-54a145264/)
- **Email:** soumya94biswas@gmail.com
- **Location:** Kolkata, India
