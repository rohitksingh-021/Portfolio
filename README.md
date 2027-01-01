# Rohit Kumar Singh — Personal Developer Portfolio

> *"Minimal in appearance. Powerful in execution."*

**Live Site:** [portfolioo-chi-one.vercel.app](https://portfolioo-chi-one.vercel.app/)

An editorial-style personal developer portfolio built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**. Designed to showcase software engineering work across full-stack development, AI/RAG systems, and backend architecture with a restrained Swiss-editorial visual identity and live GitHub integration.

---

## Highlights

- **Editorial Design System:** Warm neutral palette (`#F7F6F2` / `#EFEDE7`), crisp typographic hierarchy (`Space Grotesk` + `Inter`), generous whitespace, and sparse accent usage (`#A3C66B`).
- **Live GitHub Integration:** Server-side integration with the GitHub REST API (`rohitksingh-021`) featuring 1-hour ISR caching, rate-limit protection, and graceful fallbacks.
- **Enterprise Case Studies:** Dedicated accessible modals for private/internship engineering work (Grasim Industries Limited & Hindalco Industries Limited) without exposing confidential internals.
- **Custom Architectural Visuals:** Lightweight, bespoke SVG technical diagrams for featured projects instead of stock imagery.
- **Subtle, Accessible Motion:** Scroll reveals, hover micro-interactions, and a desktop-only minimal cursor that respect `prefers-reduced-motion`.
- **SEO & Performance Ready:** Dynamic Open Graph/Twitter metadata, custom `RS` SVG favicon, `robots.ts`, and `sitemap.ts`.

---

## Tech Stack

| Layer | Technologies |
| --- | --- |
| **Framework** | Next.js (App Router), React |
| **Language** | TypeScript |
| **Styling** | Tailwind CSS, PostCSS |
| **Motion & Icons** | Framer Motion, Lucide React |
| **Data & API** | GitHub REST API (Server Components + ISR) |
| **Deployment** | Vercel |

---

## Project Structure

```text
Portfolio/
├── public/                 # Static assets
├── src/
│   ├── app/
│   │   ├── globals.css     # Design tokens & base styles
│   │   ├── icon.svg        # Custom RS monogram favicon
│   │   ├── layout.tsx      # Root layout, fonts & SEO metadata
│   │   ├── page.tsx        # Main page & server-side GitHub fetch
│   │   ├── robots.ts       # Search crawler rules
│   │   └── sitemap.ts      # Dynamic sitemap
│   ├── components/         # Modular UI sections (Navbar, Hero, SelectedWork, etc.)
│   ├── data/
│   │   ├── portfolio.ts    # Centralized bio, experience, skills & links
│   │   └── projects.ts     # Featured project metadata & case studies
│   └── lib/
│       └── github.ts       # Cached GitHub API service with fallback
├── next.config.ts
├── postcss.config.mjs
├── package.json
└── tsconfig.json
```

---

## Getting Started Locally

### 1. Clone the repository

```bash
git clone [https://github.com/rohitksingh-021/Portfolio.git](https://github.com/rohitksingh-021/Portfolio.git)
cd Portfolio
```

### 2. Install dependencies

```bash
npm install
```

### 3. (Optional) Configure a GitHub Token

The portfolio works out of the box using the public GitHub API. To avoid GitHub's 60 requests/hour unauthenticated rate limit during heavy development or production traffic, create a `.env.local` file in the root directory:

```env
GITHUB_TOKEN=your_github_personal_access_token
```

*(Never commit `.env.local`—it is ignored via `.gitignore`.)*

### 4. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 5. Build for production

```bash
npm run build
npm start
```

---

## Updating Content

All portfolio copy and project details are separated from the UI components:

- **Profile, Bio, Experience, Skills, Contact Links:** Edit `src/data/portfolio.ts`
- **Projects & Case Studies:** Edit `src/data/projects.ts`

---

## Deployment

Deployed on **Vercel** with automatic deployments from the `main` branch:

- **Production URL:** [https://portfolioo-chi-one.vercel.app/](https://portfolioo-chi-one.vercel.app/)
- *(Can be Optional)* Add `GITHUB_TOKEN` under **Vercel Project Settings → Environment Variables** to raise the GitHub API rate limit.

---

## Connect

- **Live Portfolio:** [portfolioo-chi-one.vercel.app](https://portfolioo-chi-one.vercel.app/)
- **GitHub:** [github.com/rohitksingh-021](https://github.com/rohitksingh-021)
