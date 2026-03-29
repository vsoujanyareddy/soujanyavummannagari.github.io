# Profile site

Static portfolio page. The original single-file `profile_website.html` (with a large base64 photo) was split into:

- **`index.html`** — layout and styles (edit sections here for full control)
- **`assets/hero-photo.jpg`** — headshot (replace the file to change the photo)
- **`profile.json`** — quick edits for headline, badges, LinkedIn, email, and footer (loaded when the site is served over HTTP)

## Edit content

1. **Quick fields** — change `profile.json`, commit, and push. Values override the matching parts of `index.html` when `profile.json` loads (requires a local or hosted server, not `file://` alone).
2. **Everything else** (impact stats, timeline, projects, publications, awards) — edit `index.html` directly.
3. **Photo** — swap `assets/hero-photo.jpg` (keep the same filename or update the `img` `src` in `index.html`).

## Preview locally

```bash
python -m http.server 8080
```

Open `http://localhost:8080` so `profile.json` applies.

## Publish on GitHub

Create a new empty repository on GitHub, then:

```bash
git remote add origin https://github.com/YOUR_USER/YOUR_REPO.git
git branch -M main
git push -u origin main
```

In the repo **Settings → Pages**, set **Source** to **Deploy from a branch**, branch **main**, folder **`/ (root)`**. The site will be served at `https://YOUR_USER.github.io/YOUR_REPO/`.

## Regenerate from the old one-file HTML

If you update `profile_website.html` on disk and want to re-extract the image and rebuild `index.html`, run:

```bash
python tools/prepare_profile.py
```

(Point `prepare_profile.py` at your file path if you move it.)
