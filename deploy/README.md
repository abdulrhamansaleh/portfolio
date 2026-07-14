# Deploying to GitHub Pages

This folder is a ready-to-deploy static site: `index.html` is fully self-contained (fonts, images, and scripts inlined) — no build step needed.

## Steps

1. Create a new GitHub repo (e.g. `abdulrahmansaleh.github.io` for a user site, or any name for a project site).
2. Copy `index.html` and `CNAME` into the repo root.
3. Commit and push to the `main` branch.
4. In the repo: Settings → Pages → Source → Deploy from branch → `main` / `/(root)`.
5. In your domain registrar, point `abdulrahmansaleh.ca`:
   - `A` records to GitHub Pages IPs: 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153
   - or a `CNAME` record (if using a `www` subdomain) to `<username>.github.io`
6. Wait for DNS to propagate and HTTPS to provision (can take up to ~24h). GitHub will auto-detect the `CNAME` file and serve the site at abdulrahmansaleh.ca.

## Notes
- The GitHub contributions graph loads live from `ghchart.rshah.org` — requires an internet connection to render (expected for a deployed site).
- To make future edits, edit the design in this tool and re-export, or hand this file to a developer — it's plain HTML/CSS/JS, no framework.
