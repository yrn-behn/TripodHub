# Tripod Hub — Landing Page

This repository contains a simple static landing page for Tripod Hub (motion-sensitive tripod).

Overview:
- Single-page HTML/CSS/JS site in the repository root.
- Price shown: Ksh 4,500
- Contact form opens mail client with order details.
- Demo area shows a cursor-following tripod animation.

Quick deploy to GitHub Pages

1. Create a GitHub repository (on github.com) or use the `gh` CLI to create one. If you use `gh`, run:

```bash
# optional: install gh (GitHub CLI) and authenticate first
git init
git add .
git commit -m "Initial commit: Tripod Hub landing page"
# create a new public repo and push (replace REPO-NAME)
gh repo create REPO-NAME --public --source=. --remote=origin --push
```

2. Push to GitHub (if not using `gh repo create`):

```bash
git remote add origin https://github.com/<your-username>/<repo>.git
git branch -M main
git push -u origin main
```

3. The included GitHub Actions workflow will build & publish the repository root to the `gh-pages` branch automatically on push to `main`. After the workflow finishes, enable GitHub Pages in your repository settings and pick the `gh-pages` branch as the source (if not already auto-selected).

Notes
- The workflow uses the repository root as the published content, so no build step is required for this static site.
- If you prefer to deploy manually, you can push the site to a `gh-pages` branch and enable Pages from that branch.

Files added for deployment:
- `.github/workflows/deploy.yml` — GitHub Actions workflow to publish to GitHub Pages.
- `.nojekyll` — prevents Jekyll processing on GitHub Pages.
- `deploy.bat` — Windows convenience script (requires `gh` CLI) — optional.

If you want, I can:
- Create a GitHub repo for you (you'll need to provide access/confirm), or
- Run the deploy steps locally if you give permission to run terminal commands here.
