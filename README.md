# O2BUCAK — Personal Website

Personal website and portfolio of **Ersin ÖZBUCAK**.

**Live domain:** https://ersinozbucak.tr

Built with plain HTML, CSS and vanilla JavaScript. The repository is configured for static deployment on Vercel; no frontend framework or generated build output is required.

## Pages

| File | Purpose |
| --- | --- |
| `index.html` | Home |
| `architecture.html` | Enterprise Reference Architecture |
| `projects.html` | VibeCoding projects |
| `certifications.html` | Certifications and training |
| `about.html` | About and professional background |
| `now.html` | Now and tools |
| `articles.html` | Medium writing hub |
| `contact.html` | Contact |
| `privacy.html` | Privacy policy |

## Technology

- HTML5, CSS3 and vanilla JavaScript
- Vercel static hosting and Git-based deployments
- `vercel.json` for HTTP response security headers and deployment settings
- Google AdSense loader

## Vercel deployment

Import `O2BUCAK/o2bucak.github.io` into Vercel and use the repository root as the project root.

Project settings (also defined in `vercel.json`):

- Framework Preset: **Other**
- Root Directory: `./`
- Install Command: `npm install`
- Build Command: `npm run build`
- Output Directory: `.`

Connect the `main` branch for production deployments. Every commit to `main` will trigger a new deployment after the Git integration is enabled.

Add both `ersinozbucak.tr` and `www.ersinozbucak.tr` in Project Settings → Domains. Copy the exact records Vercel shows into Cloudflare DNS. Use an A record for the apex (`@`) and a CNAME for `www`; never add a CNAME at the zone apex. Keep the website records DNS-only while Vercel validates DNS and provisions HTTPS.

The legacy `CNAME` file is retained for now so the existing GitHub Pages setup can be rolled back until the Vercel domain cutover is complete. It is not used by Vercel.

## Local preview

For a simple static preview, run:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

The optional Express preview server can also be run with:

```bash
npm install
npm run dev
```

## Security

See [SECURITY.md](SECURITY.md) for the response-header policy, CSP/AdSense notes and DNS migration checklist.
