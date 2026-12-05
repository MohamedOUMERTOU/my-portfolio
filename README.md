# Mohamed OUMERTOU — Developer Portfolio

Personal portfolio of **Mohamed OUMERTOU**, Full Stack Software Engineer working with Java / Spring Boot, Angular, React and TypeScript, Python, REST APIs, SQL databases, Docker and CI/CD. Available for remote freelance work.

**Live site:** https://mohamedoumertou.github.io/my-portfolio/

## Preview

![Home page on desktop](docs/preview-home.jpg)

| Projects | Skills | Mobile |
| --- | --- | --- |
| ![Projects page](docs/preview-projects.jpg) | ![Skills page](docs/preview-skills.jpg) | ![Home page on mobile](docs/preview-mobile.jpg) |

## Features

- Pages: Home, About (profile, professional experience, education), Skills, Projects, Contact
- English / French interface, with the CV download matching the selected language
- Light and dark themes that follow the system setting
- Responsive layout for mobile, tablet, desktop and large screens
- Contact form that sends through [Formspree](https://formspree.io) when an endpoint is set, or opens the visitor's email client otherwise
- Subtle animations that turn off when the visitor has "reduce motion" enabled
- Accessibility: skip link, visible keyboard focus, labelled navigation, announced form status
- SEO: page title per route, meta description, Open Graph tags, favicon, sitemap

## Tech stack

- [React 18](https://react.dev) with [Create React App](https://create-react-app.dev)
- [React Router 6](https://reactrouter.com)
- [Tailwind CSS 3](https://tailwindcss.com)
- [GSAP](https://gsap.com) for entrance animations
- [Jest](https://jestjs.io) and [Testing Library](https://testing-library.com)
- SonarQube analysis with GitHub Actions (`.github/workflows/sonar.yml`)

## Project structure

```
public/              index.html (meta tags), favicon, Open Graph image, CVs, sitemap
scripts/
  spa-pages.js       post-build step for GitHub Pages (see Deployment)
src/
  Details.js         all portfolio content
  App.js             routes, page titles, page transition
  Components/        Header, Footer, Project, Work, TiltCard, TechSphere
  Pages/             Home, About, Technologies (Skills), Projects, Contact
  i18n/              language context and interface translations
docs/                README screenshots
```

## Installation

Requires Node.js 18 or later.

```bash
git clone https://github.com/MohamedOUMERTOU/my-portfolio.git
cd my-portfolio
npm install
```

## Development

```bash
npm start     # development server on http://localhost:3000/my-portfolio
npm test      # run the test suite (watch mode; add --watchAll=false for a single run)
```

## Production build

```bash
npm run build
```

The optimized site is written to `build/`. The build runs `scripts/spa-pages.js` automatically afterwards (see below).

## Deployment

The site is hosted on **GitHub Pages** from the `gh-pages` branch, at the path set by `homepage` in `package.json`.

```bash
npm run deploy   # builds, then publishes build/ to the gh-pages branch
```

GitHub Pages cannot rewrite URLs for a single-page app, so `scripts/spa-pages.js` writes a copy of `index.html` for each route (`about/`, `technologies/`, `projects/`, `contact/`) and a `404.html` fallback. Direct links to every page then load with a normal 200 status. When you add a route in `src/App.js`, add it to the list in that script and to `public/sitemap.xml`.

## Editing the content

All content (profile, experience, education, skills, projects, contact details) lives in [`src/Details.js`](src/Details.js). Text written as `{ en, fr }` follows the language switch; interface labels live in [`src/i18n/translations.js`](src/i18n/translations.js).

Projects accept these fields:

| Field | Required | Notes |
| --- | --- | --- |
| `title`, `description`, `techstack` | yes | `techstack` is a comma-separated string |
| `image` | no | Shown with an "Illustration" label |
| `context` | no | Company or context, e.g. `"ORSYS"` |
| `features` | no | List of key features |
| `contribution` | no | Your role on the project |
| `githubLink`, `previewLink` | no | Buttons appear only when set |

The **Download CV** button serves `public/CV-OUMERTOU-MOHAMED-EN.pdf` or `-FR.pdf` depending on the language. Replace those files to update the CV, or set `cv: null` in `personalDetails` to hide the button.
