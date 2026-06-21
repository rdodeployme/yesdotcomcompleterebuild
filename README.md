# YES Website

Static website for YES, designed to deploy directly with GitHub Pages.

## Deploy on GitHub Pages

1. Push these files to a GitHub repository.
2. In GitHub, open **Settings > Pages**.
3. Under **Build and deployment**, choose:
   - Source: **Deploy from a branch**
   - Branch: **master** or **main**
   - Folder: **/** root
4. Save.

GitHub Pages will serve `index.html` from the repository root.

## Files Required For The Site

- `index.html`
- `styles.css`
- `site.js`
- `events.js`
- `profiles.html`
- `explore.html`
- All linked `.html` pages in this folder
- `.nojekyll`

The site does not require a build step, npm install, Vite, or a backend to render.

## Forms

The contact and early access flows are currently launch-safe email routes using `mailto:`. Before a full public launch, replace `hello@yes.com` if the real pilot inbox uses a different address.

## Custom Domain

If deploying to a real custom domain, add a `CNAME` file containing only the domain, for example:

```txt
example.com
```

Only add this after the domain DNS is configured for GitHub Pages.
