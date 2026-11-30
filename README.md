# OUMERTOU Mohamed — Developer Portfolio

Personal portfolio of **OUMERTOU Mohamed**, Full Stack Developer working with Java / Spring Boot, React and TypeScript, Python, REST APIs, SQL databases, Docker and CI/CD.

**Live site:** https://mohamedoumertou.github.io/my-portfolio/

## Features

- Pages: Home, About (profile, professional experience, education), Skills, Projects, Contact
- English / French interface with a language switch (saved in `localStorage`, defaults to the browser language)
- Light and dark themes that follow the system setting
- Responsive layout for mobile, tablet and desktop
- Contact form that sends through [Formspree](https://formspree.io) when an endpoint is set, or opens the visitor's email client otherwise
- Animations that turn off when the visitor has "reduce motion" enabled
- Accessibility: skip link, visible keyboard focus, labelled navigation, live status messages on the form
- SEO: page titles per route, meta description, Open Graph tags, favicon

## Tech stack

- [React 18](https://react.dev) with [Create React App](https://create-react-app.dev)
- [React Router 6](https://reactrouter.com)
- [Tailwind CSS 3](https://tailwindcss.com)
- [GSAP](https://gsap.com) for entrance animations
- [Jest](https://jestjs.io) and [Testing Library](https://testing-library.com) for tests
- SonarQube analysis through GitHub Actions (`.github/workflows/sonar.yml`)

## Getting started

Requires Node.js 18 or later.

```bash
npm install
npm start        # development server on http://localhost:3000/my-portfolio
npm test         # run the test suite
npm run build    # production build in /build
npm run deploy   # build and publish to GitHub Pages
```

## Editing the content

All content (profile, experience, education, skills, projects, contact details) lives in [`src/Details.js`](src/Details.js). Text written as `{ en, fr }` is translated by the language switch; interface labels live in [`src/i18n/translations.js`](src/i18n/translations.js).

Projects accept these fields:

| Field | Required | Notes |
| --- | --- | --- |
| `title`, `description`, `techstack` | yes | `techstack` is a comma-separated string |
| `image` | no | Shown with an "Illustration" label |
| `context` | no | Company or context, e.g. `"ORSYS"` |
| `features` | no | List of key features |
| `contribution` | no | Your role on the project |
| `githubLink`, `previewLink` | no | Buttons appear only when set |

The **Download CV** button serves `public/CV-OUMERTOU-MOHAMED.pdf`; replace that file to update the CV, or set `cv: null` in `personalDetails` to hide the button.

## Project structure

```
public/            index.html (meta tags), favicon, Open Graph image
src/
  Details.js       all portfolio content
  App.js           routes, page titles, page transition
  Components/      Header, Footer, Project, Work, TiltCard, TechSphere
  Pages/           Home, About, Technologies (Skills), Projects, Contact
  i18n/            language context and UI translations
```
