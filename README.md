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

This project already has **`origin`** set to  
`https://github.com/smoilla/soujanyavummannagari.github.io.git`.

1. On GitHub, create a **new empty** repository (no README, no `.gitignore`) with that exact owner and name: **`smoilla/soujanyavummannagari.github.io`**.
2. From this folder, push:

```bash
git push -u origin main
```

3. In **Settings → Pages**, set **Deploy from a branch**, branch **`main`**, folder **`/ (root)`**.

### What URL you get on GitHub Pages

| Setup | Your site URL |
|--------|----------------|
| Repo **`smoilla/soujanyavummannagari.github.io`** (this setup) | **`https://smoilla.github.io/soujanyavummannagari.github.io/`** |
| User site repo **`smoilla/smoilla.github.io`** | **`https://smoilla.github.io/`** |
| User **`soujanyavummannagari`** with repo **`soujanyavummannagari.github.io`** | **`https://soujanyavummannagari.github.io/`** |

The name `something.github.io` only maps to **`https://something.github.io/`** when **GitHub username** and **repo name** match (same `something`). A repo named `soujanyavummannagari.github.io` under **`smoilla`** is a **project** site, so the path includes the repo name.

## Regenerate from the old one-file HTML

If you update `profile_website.html` on disk and want to re-extract the image and rebuild `index.html`, run:

```bash
python tools/prepare_profile.py
```

(Point `prepare_profile.py` at your file path if you move it.)
