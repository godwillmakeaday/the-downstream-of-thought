# The Downstream of Thought

A premium editorial website exploring how philosophy descends into language, frameworks, institutions, and civilization, and how those institutions return upstream as common sense and new thought.

## Pages

- Home
- The Essay
- The Model
- The Crossing
- The Watershed
- The Upstream Chamber

## Tech Stack

- React 19
- TypeScript
- Vite
- Tailwind CSS
- React Router

The project is entirely frontend-only. It has no backend, database, authentication, or paid assets.

## Local Development

Requirements: Node.js 20 or newer and npm.

```bash
npm install
npm run dev
```

Vite will print the local development URL in the terminal.

## Production Build

```bash
npm run build
npm run preview
```

The production output is generated in `dist/`.

## Deploying to Vercel

1. Import the repository into Vercel.
2. Select the **Vite** framework preset.
3. Use `npm run build` as the build command.
4. Use `dist` as the output directory.
5. Deploy.

The included `vercel.json` rewrites routed page requests to `index.html`, allowing React Router routes to work when opened directly or refreshed.

## Metadata

Page titles and descriptions are managed in `src/components/RouteMeta.tsx`. Open Graph and Twitter card defaults are defined in `index.html`.

Before a public launch, replace `public/og-image-placeholder.svg` with a final production social-share image, preferably a 1200 x 630 PNG or JPG.
