# FelesWave

Personal landing page for FelesWave, served at [https://feleswave.github.io/](https://feleswave.github.io/) by GitHub Pages from the `main` branch root.

It is a static site with no build step and no tracking. The public pages use no JavaScript. The only script on the site is the optional visual editor at `/edit/` (see below).

## Files

- `index.html` is the landing page: the Ⓐ mark, the name, the tagline, links to X and to the projects section, and the footer.
- `404.html` is the page GitHub Pages shows for unknown addresses, in the same style.
- `style.css` holds the black and gold styling, focus styles, and reduced-motion handling.
- `favicon.svg`, `favicon.png`, and `apple-touch-icon.png` are the gold Ⓐ on black icons.
- `og-image.png` is the 1200×630 link preview image.
- `robots.txt` keeps search engines out of `/edit/`.
- `edit/` is the visual editor (see below).
- `assets/uploads/` holds images added through the editor (created on first upload).
- `.nojekyll` tells GitHub Pages to serve the files as they are.

## Editing

- **Substack.** There is no Substack URL yet, so the link is left out. When there is one, find the `Substack:` comment in `index.html` and add the link there.
- **Projects.** The projects section (`#projects`) lists the Methodology Quiz. Add another `<li>` to `.project-list` for a new project.
- **Footer year.** The © year is written as 2026. Update it when the year changes.

## Visual editor (`/edit/`)

A page builder in the browser, in the spirit of Google Sites, for editing this site without touching code: <https://feleswave.github.io/edit/>

- **What it does:** drag and drop blocks (headings, text, images, gold-outline link buttons, button rows, columns, sections, dividers, spacers, videos, embeds, lists, quotes, forms), click-to-edit text, a style panel, layers, desktop/tablet/mobile preview, undo/redo, a code view, a page picker for `index.html` and `404.html`, and "New page" for pages such as `about.html`.
- **What it edits:** only the page body and `style.css`. The `<head>` (title, description, share-card tags, icons, canonical link) is kept byte for byte. Styles you set with the Style panel are stored in a generated section at the end of `style.css`; the hand-written CSS above it is left as written.
- **Publishing:** the editor commits to this repository through the GitHub Contents API, using your own token. Nothing else is contacted. GitHub Pages then takes about a minute to show the change.
- **Drafts:** *Save draft* keeps work in your browser only. *Revert to live* reloads the live page.
- **Images:** uploads are committed to `assets/uploads/` when you publish.
- **Hidden, not secret:** `/edit/` is not linked from the site, is `noindex`, and is disallowed in `robots.txt`. The page itself is public, but it can change nothing without your token.

### Create the token (once)

1. Sign in to GitHub as `FelesWave` and go to **Settings → Developer settings → Personal access tokens → Fine-grained tokens** (<https://github.com/settings/personal-access-tokens>).
2. **Generate new token.** Name it "Site editor" and pick an expiry (90 days is a good default).
3. **Repository access:** *Only select repositories*, then choose `FelesWave/feleswave.github.io`.
4. **Permissions → Repository permissions → Contents:** *Read and write*. Leave everything else off.
5. **Generate token** and copy it (it starts with `github_pat_` and is shown once).
6. Open the editor, click **Settings**, paste it, click **Save token**, then **Check token**.

The token is stored only in that browser's `localStorage` and only sent to `api.github.com`. **Forget token** in Settings removes it. Use a computer you trust.

### Limits

- The editor needs a desktop-size screen; on a phone it opens but is cramped.
- Style changes made in the editor apply to one element at a time (they are written as id rules). Site-wide design changes are easiest in *Code → Site CSS*.
- `style.css` is shared by every page, so a style change publishes `style.css` for all of them.
- Image uploads are limited to 4 MB each. Form blocks only draw the form; a static site needs an outside form service to receive submissions.
- The editor is a bundle of vendored libraries (see `edit/vendor/VERSIONS.md`), which are the only JavaScript in the repository besides `edit/editor.js`.

## Run locally

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080/`.
