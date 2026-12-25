# The Useful Internet

A custom, responsive directory of digital tools and teaching resources for educators everywhere, with a special focus on Caribbean classrooms.

## Stack

- Semantic HTML
- Custom CSS design system (no framework dependency)
- Vanilla JavaScript ES modules
- Structured resource catalogue in `resources.js`
- Cloudflare Workers Static Assets for hosting and delivery
- GitHub-connected Cloudflare Workers Builds for automatic deployments

## Run locally

Because the project uses JavaScript modules, serve the folder with a local static server. For example:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Cloudflare deployment

This repository is configured for **Cloudflare Workers Static Assets** (the current recommended approach for new static sites), not Cloudflare Pages.

The `wrangler.jsonc` file tells Wrangler to deploy only the `public/` directory as static assets and to serve the custom `404.html` page for missing URLs. Keeping public files in this dedicated directory prevents repository metadata, configuration and source-control files from being uploaded as website assets.

When connecting this repository in Cloudflare Workers Builds, use:

- Worker name: `teacherspace` (must match the `name` in `wrangler.jsonc`)
- Git branch: `main`
- Root directory: `/` (repository root; leave default if already root)
- Build command: leave blank (there is no build step)
- Deploy command: `npx wrangler deploy`
- Preview builds: enable if desired; pull-request previews are useful for checking changes

Do not add a separate build output directory in the dashboard. The static asset directory is defined in `wrangler.jsonc` as `./public`.

Every push to `main` triggers a production deployment after the Git integration is connected. Preview branches can be used to review changes before merging.

## Project structure

- `public/index.html` — page structure and content
- `public/styles.css` — responsive design system and visual styling
- `public/app.js` — search, category filters, mobile navigation and resource details
- `public/resources.js` — editable directory content
- `public/favicon.svg` — site icon
- `public/404.html` — branded not-found page
- `public/_headers` — security and content policy headers
- `wrangler.jsonc` — Cloudflare Workers Static Assets configuration

## Editorial notes

Resource descriptions are concise starting points, not endorsements. Providers may change features and pricing; visitors should confirm current details on official websites. Caribbean links currently point to official regional institutions and can be expanded into a dedicated resource collection.

## Next build priorities

1. Add dedicated resource detail routes and richer resource metadata.
2. Add curated Caribbean curriculum, CSEC/CAPE and low-bandwidth collections.
3. Add a submission workflow with moderation.
4. Add analytics only if needed, with an appropriate privacy notice.
5. Add search-engine metadata and social preview artwork before launch.
