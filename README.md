# The Useful Internet

A custom, responsive directory of digital tools and teaching resources for educators everywhere, with a special focus on Caribbean classrooms.

## Stack

- Semantic HTML
- Custom CSS design system (no framework dependency)
- Vanilla JavaScript ES modules
- Structured resource catalogue in `resources.js`
- Static hosting on Cloudflare Pages

## Run locally

Because the project uses JavaScript modules, serve the folder with a local static server. For example:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Cloudflare Pages

When connecting the GitHub repository:

- Framework preset: None
- Build command: leave blank
- Build output directory: /
- Production branch: main

Every push to the connected production branch triggers a new deployment.

## Project structure

- `index.html` — page structure and content
- `styles.css` — responsive design system and visual styling
- `app.js` — search, category filters, mobile navigation and resource details
- `resources.js` — editable directory content

## Editorial notes

Resource descriptions are concise starting points, not endorsements. Providers may change features and pricing; visitors should confirm current details on official websites. Caribbean links currently point to official regional institutions and can be expanded into a dedicated resource collection.

## Next build priorities

1. Add a dedicated resource detail route and richer resource metadata.
2. Add curated Caribbean curriculum, CSEC/CAPE and low-bandwidth collections.
3. Add a submission workflow with moderation.
4. Add analytics only if needed, with an appropriate privacy notice.
5. Add search-engine metadata and social preview artwork before launch.