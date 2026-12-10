# Moleo

Duolingo-style Class 12 NCERT Chemistry trainer — converted into a static React + Vite + TanStack Router web app for free hosting on **GitHub Pages** (or Vercel / Netlify / Cloudflare Pages).

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

This generates a static site in `dist/` with no backend server or database required.

## Free Hosting on GitHub Pages

1. Create a GitHub repository and push the contents of `moleo-web/` to the `main` branch.
2. In your GitHub repo, go to **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. Every push to `main` automatically runs `.github/workflows/deploy.yml` and publishes `dist/` to `https://<your-username>.github.io/<repo-name>/`.

## Alternative: Free Hosting on Vercel

Import the same GitHub repository at [vercel.com/new](https://vercel.com/new). Vercel detects Vite automatically (or uses `vercel.json`) and deploys `dist/`.
