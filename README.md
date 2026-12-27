# DATAVANTA — Scandinavian Minimalist Website

A standalone, zero-build-step, responsive website designed with a **Scandinavian Minimalist** aesthetic and a **Conversational Conversion Flow** for **DATAVANTA (AI Data & Outsourcing Solutions)**.

## Files Included
- `index.html` — Semantic page structure & conversational sections
- `styles.css` — Nordic neutral design system (`Warm Birch`, `Deep Fjord Pine`, `Muted Terracotta`)
- `app.js` — Interactive Live Data Preview, Services Explorer, Filterable Before/After Portfolio, Language Explorer, HITL Process, 4-Step Scope Builder, and FAQ Accordion

## Preview Locally
Simply double-click `index.html` to open it directly in any modern browser.

## Before Publishing
Open `app.js` and update the `DATAVANTA_CONFIG` block at the top of the file:

```js
const DATAVANTA_CONFIG = {
  brandName: 'DATAVANTA',
  email: 'hello@datavanta.com',          // Your real business email
  whatsappDisplay: '+880 1XXX-XXXXXX',   // Display text on the page
  whatsappNumber: '8801000000000',       // Country code + digits only (for wa.me link)
  wechatId: 'datavanta_ops'              // Your real WeChat ID
};
```

## Deploy
Upload the entire folder (`index.html`, `styles.css`, `app.js`) to **Cloudflare Pages**, **Netlify**, **Vercel**, or **GitHub Pages**.
