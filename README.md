# Dragos Ilie ? Software Engineer Portfolio

A responsive personal portfolio presenting my commercial engineering work, experience and independent product, Market Atlas.

**Live site:** [dragos-ilie.vercel.app](https://dragos-ilie.vercel.app/)

## Stack

Next.js App Router, React, TypeScript and Tailwind CSS. Most of the site renders on the server. Client components provide the local time display and clipboard interaction.

## Architecture

- `app/` ? route composition, metadata and global design tokens.
- `components/sections/` ? focused sections for projects, experience, skills and contact.
- `components/portfolio-ui.tsx` ? shared screenshot, heading and technology-tag components.
- `lib/data.ts` ? typed portfolio content and case studies.
- `public/` ? portfolio imagery and downloadable CV.
- `tests/` ? desktop and mobile Playwright checks, including automated accessibility checks.

The site uses semantic landmarks, keyboard navigation, visible focus, responsive images and reduced-motion preferences.

## Local development

Use Node.js 24 and npm.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000).

## Verification

```sh
npm run lint
npm run build
npm run typecheck
npx playwright install chromium
npm run test:e2e
```

The GitHub Actions workflow runs these checks on pushes and pull requests.

Client brands and screenshots belong to their respective owners and appear as examples of professional work. They are subject to their own usage rights.
