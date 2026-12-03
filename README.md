# rhuang11.github.io — Option 18 layout with option 23's Cornell red colours

A plain static site (HTML + CSS + a few lines of JavaScript). No Jekyll, no Ruby, no theme to update:
GitHub Pages serves the files as they are.

## Files
- `index.html` — the whole site (About, Research, Presentations, Teaching). Edit text here.
- `assets/style.css` — all styling. Colors are at the top in `:root`.
- `assets/site.js` — the Abstract / Download toggles.
- `images/` — `profile.jpg` and favicons.
- `files/` — CV, papers, slides, code, BibTeX citations. Paths match the old site, so existing links keep working.
- `research/`, `presentations/`, `teaching/`, `cv/`, `resume/`, `about/` — tiny redirect pages so old URLs land
  on the right section (and `/cv/` opens the PDF).
- `.nojekyll` — tells GitHub Pages to skip Jekyll.

## Adding a paper
Copy an existing `<article class="paper">…</article>` block in `index.html`, then change:
1. the `id` (and the matching `abs-…` / `dl-…` ids on the buttons and panels),
2. the title, coauthors line and abstract,
3. the download list (put the PDF in `files/…`; spaces in file names must be written as `%20` in links).
Drop the Download button and panel if a paper has nothing to download.

To update the CV, replace `files/Huang_RyanCV.pdf` (keep the name).

## Deploying
1. In your local clone of `rhuang11/rhuang11.github.io`, delete everything except the `.git` folder.
2. Copy the contents of this folder in (including `.nojekyll`).
3. `git add -A && git commit -m "New site" && git push`.
4. In the repo's Settings → Pages, keep "Deploy from a branch" with your default branch and `/ (root)`.

The Google Search Console verification file is included.
`files/si-ml/` keeps the short-interest draft at its old URL, but the site no longer links to it;
add a Download panel for that paper if you want it public.
