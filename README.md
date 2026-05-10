# Portfolio — Zawar Ahmed

A production-oriented single-page developer portfolio: terminal-inspired visuals, recruiter-friendly storytelling, light/dark theming, and motion that stays restrained and performant.

**Live site:** _add your production URL after deploy (e.g. Vercel)_  
**Stack:** React 19 · TypeScript · Vite · Tailwind CSS v4 · Framer Motion · Lucide & React Icons · Sonner

---

## Highlights

| Area | What’s implemented |
|------|----------------------|
| **UX** | Scroll progress, sticky floating nav with active section highlighting, responsive mobile navigation, persistent theme toggle |
| **Visual** | Ambient gradients, grid overlay, glass-style panels, project modals, scroll-triggered reveals |
| **Maintainability** | Content decoupled in `src/data`; reusable layout, sections, animations, and terminal primitives |
| **Quality** | Strict TypeScript (`tsc -b`), ESLint, code-split landing for the projects section |

---

## Prerequisites

- **Node.js** 18+ or 20+ (LTS recommended)
- **npm** 9+ (or compatible package manager)

---

## Quick start

```bash
git clone <your-repository-url>
cd Portfolio
npm install
npm run dev
```

Then open the URL Vite prints (typically `http://localhost:5173`).

---

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start Vite dev server with HMR |
| `npm run build` | Typecheck (`tsc -b`) then production bundle to `dist/` |
| `npm run preview` | Serve the production build locally for smoke testing |
| `npm run lint` | Run ESLint across the workspace |

---

## Project structure

```text
src/
├── components/
│   ├── animations/     # Scroll / stagger primitives (Framer Motion)
│   ├── layout/         # Nav, scroll progress, ambient background
│   ├── sections/       # Hero, About, Skills, Experience, Projects, Contact, Footer
│   ├── terminal/       # Terminal chrome, cursor, typing effect
│   └── ui/             # Buttons, section titles, skill bars
├── data/               # Profile, navigation, skills, experience, projects (editable copy)
├── hooks/              # Theme, scroll spy, prefers-reduced-motion
├── utils/              # Small helpers (e.g. class name merge)
├── types/              # Shared TypeScript types
├── styles/             # (reserved — global tokens live in index.css + Tailwind v4 theme)
├── App.tsx             # Composition, suspense boundary, toaster
├── main.tsx            # Entry, ThemeProvider bootstrap
└── index.css           # Tailwind import, `@theme`, dark variant, globals
```

**Rule of thumb:** update **copy and links** in `src/data/*.ts`; change **structure or behavior** in `components/` or `App.tsx`.

---

## Customization checklist

1. **`index.html`** — `<title>`, meta `description`, `theme-color`, favicon if you replace `public/favicon.svg`.
2. **`src/data/profile.ts`** — name, headline, education, stats, social URLs, email (`mailto:`), phone.
3. **`src/data/projects.ts`** — titles, descriptions, feature bullets, **`githubUrl`** / **`demoUrl`** per project.
4. **`src/data/skills.ts`** & **`experience.ts`** — skills and timeline entries.
5. **`README.md`** (this file) — add your live site URL once deployed.

Theme persistence uses **`localStorage`** key `portfolio-theme` and toggles the `dark` class on `<html>`.

---

## Build & deployment

### Vercel (recommended for GitHub)

1. Push this repo to GitHub.
2. In [Vercel](https://vercel.com) → **Add New Project** → import the repository.
3. Framework: **Vite**. Defaults are usually correct:
   - **Build command:** `npm run build`
   - **Output directory:** `dist`
   - **Install command:** `npm install`
4. Deploy. SPA routing requires no extra rewrite for this static bundle.

Optional: attach a domain under **Project → Settings → Domains**.

### Other static hosts

Any host that serves the contents of **`dist`** as static files works (Netlify, Cloudflare Pages, GitHub Pages with the correct `base` if using a subdirectory—see Vite docs).

Environment variables are **not required** for the current build unless you extend the contact form with a backend or analytics keys.

---

## Performance & accessibility notes

- **Motion:** `prefers-reduced-motion` trims or disables several animations (see hooks under `src/hooks/`).
- **Code splitting:** `ProjectsSection` is lazy-loaded to keep the initial bundle lean.
- **Images:** Prefer optimized assets under `public/` or `src/assets/` if you add photography or logos.

---

## Tech stack details

| Layer | Choice |
|-------|--------|
| UI | React 19, function components |
| Language | TypeScript (strict project references via `tsconfig`) |
| Bundler | Vite 8 |
| Styling | Tailwind CSS **v4** with `@tailwindcss/vite`, `@tailwindcss/typography` |
| Animation | Framer Motion |
| Icons | Lucide React + React Icons |
| Feedback | Sonner (toast notifications on the contact form demo) |

---

## License & attribution

Personal portfolio — you may reuse **patterns and structure** for your own projects. Do not copy biography, wording, or branding as your own without permission.

---

## Author

**Zawar Ahmed** — Software Engineering student focused on MERN, backend APIs, and AI/ML-adjacent product work.

- GitHub: [github.com/zawar10](https://github.com/zawar10)
- LinkedIn: [linkedin.com/in/devzawarahmed](https://linkedin.com/in/devzawarahmed)
