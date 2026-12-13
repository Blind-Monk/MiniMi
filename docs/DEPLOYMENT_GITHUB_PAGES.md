# GitHub Pages Deployment Guide

Minimi includes an automated GitHub Actions workflow ([`.github/workflows/deploy.yml`](../.github/workflows/deploy.yml)) that compiles the static Angular application on every push to `main` and commits the compiled output to the `pages` branch for GitHub Pages hosting.

---

## 1. Automated Deployment via GitHub Actions

When code is pushed to `main` (or triggered manually via `workflow_dispatch`), GitHub Actions automatically:

1. Checks out the repository and sets up Node.js 22 with npm caching.
2. Installs dependencies (`npm ci`).
3. Runs the Vitest test suite (`npx vitest run`).
4. Compiles the static Angular production bundle:
   ```bash
   npm run build -- --base-href "/<repo-name>/"
   ```
5. Adds `.nojekyll` (to bypass Jekyll) and copies `index.html` to `404.html` (for SPA routing fallback).
6. Commits the compiled static files from `dist/minimi-app/browser` and force-pushes them to the `pages` branch of the same repository using `GITHUB_TOKEN` (`permissions: contents: write`).

### One-Time GitHub Repository Setup
1. Open your repository on GitHub → **Settings** → **Pages**.
2. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
3. Select branch **`pages`** and folder **`/ (root)`**, then click **Save**.
4. Under **Settings** → **Actions** → **General** → **Workflow permissions**, ensure **Read and write permissions** is enabled (or `permissions: contents: write` in the workflow is allowed).

Once `main` is pushed, the `pages` branch is updated automatically and GitHub Pages serves the static site.

---

## 2. Manual Deployment via Shell Script

You can also manually build and push static output using `scripts/deploy.sh`:

```bash
chmod +x scripts/deploy.sh
./scripts/deploy.sh
```
