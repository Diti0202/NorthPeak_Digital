# NorthPeak Digital — one-page agency site

Vanilla HTML/CSS/JS. No framework, no page builder, no build step.

## Files
- `index.html` — markup for all sections (hero, services, results, pricing, contact)
- `styles.css` — all styling, mobile-first with breakpoints at 768px and 1200px
- `script.js` — mobile nav toggle + contact form validation (no dependencies)

## Run it locally
No build tools needed. Either:
- Double-click `index.html` to open it directly in a browser, or
- Serve it locally: `python3 -m http.server 8000` from this folder, then visit `http://localhost:8000`

## Deploy it

**GitHub Pages**
1. Create a new public repo on GitHub and push these three files (plus this README) to it:
   ```
   git init
   git add .
   git commit -m "NorthPeak Digital agency site"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<repo-name>.git
   git push -u origin main
   ```
2. In the repo, go to **Settings → Pages**, set **Source** to the `main` branch, root folder.
3. Your site will be live at `https://<your-username>.github.io/<repo-name>/`.

**Netlify**
1. Go to [app.netlify.com](https://app.netlify.com), drag this folder onto the "Deploy manually" drop zone — no config needed since there's no build step.
2. Or connect the GitHub repo from step 1 and Netlify will deploy on every push.

**Vercel**
1. Push the repo to GitHub (see above).
2. Go to [vercel.com/new](https://vercel.com/new), import the repo, leave the framework preset as "Other" and the build command empty — it's static files.

## What was tested
- Layout checked at 360px, 768px, and 1440px widths.
- Mobile nav (hamburger) open/close.
- Contact form: empty submit shows inline errors on every required field; valid submit shows a success message and resets the form.
- No backend — the form simulates a send client-side. Wire up a real endpoint (Formspree, Netlify Forms, or your own API) before using it to collect real leads.
