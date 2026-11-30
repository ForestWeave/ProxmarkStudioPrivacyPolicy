# Proxmark Studio — Privacy Policy

The privacy policy for the **Proxmark Studio** mobile app, published as a static
site on GitHub Pages and deployed automatically by GitHub Actions on a
self-hosted runner.

**Live page:** https://forestweave.github.io/ProxmarkStudioPrivacyPolicy/

## How it works

| Path | Purpose |
| --- | --- |
| `index.html` | The policy page (semantic HTML, no build step). |
| `assets/styles.css` | Design system, light/dark themes, responsive and print styles. |
| `assets/main.js` | Theme toggle and table-of-contents highlighting. |
| `assets/favicon.svg` | Site icon. |
| `robots.txt`, `sitemap.xml` | Search-engine metadata. |
| `.github/workflows/deploy.yml` | Assembles the static files into `_site` and publishes them to GitHub Pages on every push to `main`. |

Every push to `main` (or a manual **Run workflow** dispatch) verifies the site
files, uploads the assembled `_site` directory as a Pages artifact, and deploys
it. No dependencies, no build tooling, no JavaScript frameworks, no external
fonts, and no analytics.

## Local preview

Any static file server works. For example:

```powershell
python -m http.server 8000
# then open http://localhost:8000
```

## Updating the policy

1. Edit the text in `index.html` (sections live in `<article class="policy">`).
2. Update the effective date in **all** of these places:
   - the `<time datetime="YYYY-MM-DD">` in the hero,
   - the `.effective` block in the **Changes** section,
   - the footer, and the `dateModified` value in the JSON-LD block.
3. Update `lastmod` in `sitemap.xml`.
4. Commit and push to `main`; the workflow deploys the change.

## One-time repository setup

GitHub Pages must use **GitHub Actions** as its source. This is already
configured for this repository, but on a fresh copy either:

- go to **Settings → Pages → Build and deployment → Source** and choose
  **GitHub Actions**, or
- run:

  ```powershell
  gh api -X POST repos/OWNER/REPO/pages -f build_type=workflow
  ```

## Runner

The workflow uses `runs-on: self-hosted`, so a self-hosted runner must be
registered with the repository or the `ForestWeave` organization and be online.
Deployments stay queued until one is available. The runner needs:

- Git and Bash — used by the checkout, the Pages actions, and the assembly step;
- an up-to-date actions runner that supports Node 24-based actions;
- outbound HTTPS access to `github.com`, `api.github.com`, and the Pages
  deployment endpoints.

The workflow runs only on pushes to `main` and manual dispatches, never on pull
requests, so pull requests from forks cannot execute code on the runner.

## Custom domain

To serve the policy from a custom domain, add a `CNAME` file containing the
domain and configure the domain under **Settings → Pages**. Update the
canonical, Open Graph, `sitemap.xml`, and `robots.txt` URLs to match.

## License

The policy text is © RFID Research Group. The page implementation may be reused
for other privacy policies.
