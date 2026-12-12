# thomaspcole.com

Personal site, built with [Astro](https://astro.build) and [Tailwind CSS](https://tailwindcss.com).
Pushes to `main` deploy to GitHub Pages via `.github/workflows/deploy.yml`.

Requires Node 22.23+ (CI uses Node 24).

| Command           | Action                                  |
| ----------------- | --------------------------------------- |
| `npm install`     | Install dependencies                    |
| `npm run dev`     | Start the dev server at `localhost:4321` |
| `npm run build`   | Build the site to `./dist/`             |
| `npm run preview` | Preview the production build            |
