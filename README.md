# FelesWave

Personal landing page for FelesWave, served at [https://feleswave.github.io/](https://feleswave.github.io/) by GitHub Pages from the `main` branch root.

It is a static site with no build step, no JavaScript, and no tracking.

## Files

- `index.html` is the landing page: the Ⓐ mark, the name, the tagline, links to X and to the projects section, and the footer.
- `404.html` is the page GitHub Pages shows for unknown addresses, in the same style.
- `style.css` holds the black and gold styling, focus styles, and reduced-motion handling.
- `favicon.svg`, `favicon.png`, and `apple-touch-icon.png` are the gold Ⓐ on black icons.
- `og-image.png` is the 1200×630 link preview image.
- `.nojekyll` tells GitHub Pages to serve the files as they are.

## Editing

- **Substack.** There is no Substack URL yet, so the link is left out. When there is one, find the `Substack:` comment in `index.html` and add the link there.
- **Projects.** The projects section (`#projects`) lists the Methodology Quiz. Add another `<li>` to `.project-list` for a new project.
- **Footer year.** The © year is written as 2026. Update it when the year changes.

## Run locally

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080/`.
