# Kotonirina | Personal Portfolio

Personal portfolio showcasing my professional experience, technical expertise,
and approach to software engineering.

Built with React, TypeScript, and Vite, with bilingual static rendering
for performance, accessibility, and search engine visibility.

**Website:** [kotonirina.dev](https://kotonirina.dev)

## Features

- Bilingual content (English and French)
- Responsive design with light and dark themes
- Interactive software development lifecycle
- Static HTML pre-rendering
- SEO metadata, structured data, and sitemap generation
- Centralized and typed content management
- Automated build validation and deployment

## Tech Stack

| Technology | Purpose |
| --- | --- |
| React 19 | Component-based user interface |
| TypeScript | Type safety and maintainability |
| Vite | Development and build tooling |
| CSS | Design system, responsive layout, and animations |
| Devicon | Technology icons |
| GitHub Actions | Continuous integration and deployment |
| GitHub Pages | Static hosting |

## Getting Started

### Prerequisites

- Node.js 22 or 24 LTS (24 recommended)
- npm

### Installation

```bash
git clone https://github.com/kotonirina/kotonirina.github.io.git
cd kotonirina.github.io
npm ci
npm run dev
```

The development server is available at:

- English: http://localhost:5173/
- French: http://localhost:5173/fr/

## Available Commands

| Command | Description |
| --- | --- |
| `npm ci` | Install dependencies from the lock file |
| `npm run dev` | Start the development server |
| `npm run check` | Validate TypeScript |
| `npm run build` | Build, pre-render, and validate static pages |
| `npm run preview` | Preview the production build |
| `npm run format` | Format source files |

## Project Structure

```text
.
├── .github/
│   └── workflows/       # CI/CD workflows
├── public/              # Static assets
├── scripts/             # Build and validation scripts
├── src/
│   ├── components/      # Reusable UI components
│   ├── content/         # Localized content and typed data
│   ├── hooks/           # Custom React hooks
│   └── styles/          # Design system and global styles
├── index.html
├── package.json
├── package-lock.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

## Architecture

The project follows a content-driven architecture, separating professional
content, presentation components, interaction logic, and build tooling.

Pages are pre-rendered into static HTML at build time and hydrated by
React in the browser to provide interactive functionality.

The generated website runs entirely on static hosting, without requiring
a backend, a database, or a Node.js server in production.

The implementation focuses on:

- Separation of concerns
- Component composition and reusability
- Centralized content management
- Type safety
- Accessibility and progressive enhancement
- Minimal runtime dependencies

## Content Management

Professional content and translations are centralized in `src/content/`.

| File | Responsibility |
| --- | --- |
| `profile.ts` | Personal profile, contact details, and site configuration |
| `ui.ts` | Localized interface text |
| `experience.ts` | Professional experience and projects |
| `services.ts` | Areas of expertise |
| `value.ts` | Professional approach and values |
| `toolkit.json` | Technologies and engineering tools |
| `education.ts` | Education and certifications |

Content can be updated independently of the presentation components.

Technology icons are managed through the toolkit configuration.
Core technologies are displayed with their logos, while additional
technologies are presented in a more compact format.

## Internationalization

The portfolio supports two languages through dedicated routes:

| Language | Route |
| --- | --- |
| English | `/` |
| French | `/fr/` |

Both versions share the same components, design system, and content
models, avoiding duplicated presentation logic.

## Production Build

```bash
npm ci
npm run build
npm run preview
```

The build process includes:

1. TypeScript validation
2. Technology icon and asset preparation
3. Client-side bundling
4. Static HTML pre-rendering
5. SEO metadata and structured data generation
6. Sitemap and robots.txt generation
7. Generated output validation

The production-ready files are generated in the `dist/` directory.

## Deployment

The website is hosted on GitHub Pages and deployed through GitHub Actions.

The workflow validates pull requests and automatically deploys changes
from the `main` branch after a successful build.

### GitHub Pages

In the repository settings, configure:

**Settings > Pages > Build and deployment > Source > GitHub Actions**

### Custom Domain

The production URL is defined in `src/content/profile.ts`.

The site configuration is used to generate canonical URLs, alternate
language links, Open Graph metadata, and the sitemap.

Custom domain configuration and HTTPS are managed through GitHub Pages
and the domain's DNS provider.

## Author

**Kotonirina**

Senior Full Stack Software Engineer

- [Portfolio](https://kotonirina.dev)
- [LinkedIn](https://www.linkedin.com/in/kotonirina/)
- [GitHub](https://github.com/kotonirina)