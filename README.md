# Akash Sharma — Portfolio

Personal portfolio website built with **Gatsby 5**, **React**, **TypeScript**, and **CSS Modules**, hosted on **Firebase Hosting**.

- **Live:** https://akash-sharma-portfolio.web.app
- **Preview:** https://portfolio-akash-sharma.web.app

## Highlights

- Responsive layout with dark (default) and light themes and persistent preference
- Self-hosted variable Latin fonts (`Inter` and `JetBrains Mono`) in `static/fonts/` with preload hints
- Modern CSS architecture using `@layer` (`reset`, `tokens`, `base`, `components`, `utilities`)
- Centralized, configurable copy and portfolio data (no hardcoded text in components)
- Dynamic years-of-experience calculation from `profile.careerStart` (Jan 2021)
- Sections: **Hero (At a glance)**, **Experience**, **Skills**, **Writing (GeeksforGeeks)**, **Certifications (Azure & Snowflake)**, and **Contact**

## Project Structure

```text
src/
├── components/
│   ├── sections/     # Hero, Navbar, Experience, Skills, Writing, Certifications, Contact, Footer, ThemeToggle
│   └── ui/           # Reusable primitives (Badge, Button, Card, ExternalLink, IconLink, Section, SnowflakeIcon)
├── data/
│   ├── messages.ts   # All UI copy, headings, labels, CTAs, and aria-labels
│   └── portfolio.ts  # Profile, nav items, experience, articles, skills, and certifications
├── hooks/            # useTheme, useInView, useActiveSection, useScrollProgress, useSpotlight
├── pages/            # index.tsx (with Gatsby Head SEO/OG/JSON-LD), 404.tsx
├── styles/           # layers.css, reset.css, tokens.css, fonts.css, base.css, utilities.css, global.css
├── types/            # TypeScript definitions
└── html.js           # Custom HTML template (no-flash theme init + font preloads)

static/
├── fonts/            # inter-latin.woff2, jetbrains-mono-latin.woff2
├── profile.jpg
├── favicon.svg
└── *.webp            # Microsoft Azure certification badges
```

### Updating Content

- Edit [src/data/messages.ts](src/data/messages.ts) to change UI text, labels, or headings.
- Edit [src/data/portfolio.ts](src/data/portfolio.ts) to update links, roles, articles, skills, certifications, or `profile.careerStart`.

## Scripts

```bash
# Start development server
npm run develop

# Type-check
npx tsc --noEmit

# Build static site into public/
npm run build

# Serve production build locally (default: http://localhost:9000)
npm run serve

# Clean Gatsby cache and public/
npm run clean
```

## Deployment (Firebase Hosting)

Multi-site targets are configured in `.firebaserc` and `firebase.json` (both serve `public/`):

- `preview-site` → `portfolio-akash-sharma` (includes `X-Robots-Tag: noindex, nofollow`)
- `public-site` → `akash-sharma-portfolio`

Build first, then deploy:

```bash
npm run build

# Deploy to preview site
npm run deploy:preview
npm run deploy:preview -- -m "Preview update message"

# Deploy to public site
npm run deploy:public
npm run deploy:public -- -m "Release message"
```
