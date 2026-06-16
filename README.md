# KITA Systems — Static Website

Pure HTML/CSS/JS website for KITA Systems India Pvt. Ltd. Built for GitHub Pages hosting.

## Hosting on GitHub Pages

1. Create a new GitHub repository (e.g. `kita-website`).
2. Upload the **contents** of this folder (not the folder itself) to the repo root.
3. Go to **Settings → Pages**, choose branch `main` and folder `/ (root)`, then **Save**.
4. Your site will be live at `https://<username>.github.io/<repo>/`.

For a custom domain (e.g. `kitasystems.com`):
- Add a `CNAME` file in the repo root containing `kitasystems.com`.
- Point your domain's DNS A records to GitHub Pages IPs.

## Files

- `index.html` — Home
- `about.html` — About Us
- `products.html` — Products hub
- `water-softener.html`, `iron-filter.html`, `industrial-ro.html` — Product pages
- `ss-treatments.html` — Why Stainless Steel
- `industries.html` — Industries served
- `faq.html` — FAQs (with FAQ schema)
- `contact.html` — Contact form + map
- `css/styles.css` — Design system
- `js/main.js` — Interactions, scroll reveal, counters
- `robots.txt`, `sitemap.xml` — SEO
- `build.cjs` — Generator script (re-run with `node build.cjs` after editing)

## Tech

- Zero build step — open `index.html` directly in a browser.
- Google Fonts (Poppins + Inter) and Font Awesome via CDN.
- Brand palette: Navy `#0B3C5D`, Aqua `#00A8E8`, CTA Green `#2ECC71`.
- Fully responsive, WCAG-friendly, SEO meta + Open Graph + JSON-LD.
