# Kaung Khant Paing — Portfolio

Single-page developer portfolio built with **Vite + React + TypeScript + Tailwind CSS**, deployed to GitHub Pages at [https://kKhantPaing.github.io](https://kKhantPaing.github.io).

## Local Development

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

Type-check only:

```bash
npm run typecheck
```

## Updating Content

1. **AI Assistant URL**: Update `STREAMLIT_APP_URL` in `src/data/portfolio.ts` if your deployed Streamlit app URL changes.
2. **Resume PDF**: Replace `public/resume.pdf` to update the file served at `/resume.pdf` by the Navbar and Hero links.

## GitHub Pages Deployment

Deployment is automated via `.github/workflows/deploy.yml` on every push to `main` (`base: '/'` in `vite.config.ts`).

To enable it once in GitHub:
1. Open repository **Settings → Pages**.
2. Under **Build and deployment → Source**, select **GitHub Actions**.
