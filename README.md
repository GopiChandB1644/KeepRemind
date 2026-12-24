# KeepRemind Website

Modern, fast, zero-dependency **HTML / CSS / JavaScript** website for **KeepRemind** — ready for Google Play Console and Apple App Store Connect URLs.

## Store Listing URL Mapping

After deploying this folder to your domain (e.g. `https://keepremind.app` or Netlify/Vercel/GitHub Pages):

| Store Placeholder | File / Value |
| --- | --- |
| `[REPLACE_WITH_WEBSITE_URL]` | `https://YOUR-DOMAIN.com/` (`index.html`) |
| `[REPLACE_WITH_MARKETING_URL]` | `https://YOUR-DOMAIN.com/` (`index.html`) |
| `[REPLACE_WITH_SUPPORT_URL]` | `https://YOUR-DOMAIN.com/support.html` |
| `[REPLACE_WITH_PRIVACY_POLICY_URL]` | `https://YOUR-DOMAIN.com/privacy.html` |
| `[REPLACE_WITH_SUPPORT_EMAIL]` | `keepremind.support@gmail.com` |

## Folder Architecture

```text
KeepRemind-Website/
├── index.html          # Main landing & marketing website
├── support.html        # Support Center, live FAQ search, topic filters & mailto form
├── privacy.html        # Play Store & App Store compliant Privacy Policy + TOC scroll-spy
├── terms.html          # Terms of Service & important non-bank/non-medical disclaimers
├── 404.html            # Branded fallback page
├── robots.txt          # Search engine crawl rules
├── sitemap.xml         # Sitemap template (update YOUR-DOMAIN.com after deploy)
├── assets/images/      # Official KeepRemind icon, OG banner & real sanitized app screens
├── css/
│   ├── tokens.css      # Colors, typography, radii, shadows, motion curves
│   ├── base.css        # Reset, container, typography, scroll-reveal & keyframes
│   ├── components.css  # Header, drawer, buttons, phone frames, bento cards, modal, footer
│   ├── pages.css       # Home, Support, Privacy/Terms & 404 layouts
│   └── responsive.css  # Breakpoints, reduced-motion & print styles
└── js/
    ├── config.js       # Central config (email, 4 modules, 6-language previews)
    ├── nav.js          # Sticky header, drawer, copy-email toast, store modal
    ├── effects.js      # Scroll reveals, spotlight card glow, hero tilt, marquee loop
    ├── modules.js      # Interactive 4-module switcher & language preview card
    ├── support.js      # Live FAQ search, category filter pills & mailto draft builder
    └── legal.js        # Privacy/Terms print button & active TOC scroll-spy
```

## Quick Local Preview

Double-click `index.html`, or run a local server inside this folder:

```bash
python -m http.server 8080
```

Then visit `http://localhost:8080`.

## Free One-Minute Deployment

- **Netlify Drop:** Drag the `KeepRemind-Website` folder onto https://app.netlify.com/drop
- **GitHub Pages:** Push this folder to a repo and enable **Settings → Pages → Deploy from branch**
- **Cloudflare Pages / Vercel:** Connect the repo with zero build command (publish root `/`)

After deploying, replace `https://YOUR-DOMAIN.com` in `sitemap.xml` and update your store listing placeholders.
