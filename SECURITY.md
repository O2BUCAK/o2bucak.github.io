# Security configuration (Vercel)

## Hosting

This repository is configured as a static HTML/CSS/JavaScript site for Vercel. The root-level `vercel.json` applies HTTP response security headers to all paths. GitHub Pages does not apply these response-header rules, and the former root `_headers` file was removed because Vercel does not use that format.

## Response headers

The Vercel configuration sets:

- `Strict-Transport-Security: max-age=31536000; includeSubDomains`
- `Content-Security-Policy` with `frame-ancestors 'self'`, restricted script origins and `object-src 'none'`
- `X-Frame-Options: SAMEORIGIN`
- `X-Content-Type-Options: nosniff`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy` disabling camera, microphone, geolocation, payment, USB and other unused device capabilities
- `Cross-Origin-Opener-Policy: same-origin-allow-popups`
- `Cross-Origin-Resource-Policy: same-origin`

No `Access-Control-Allow-Origin: *` header is configured. Vercel static hosting does not need a permissive CORS header for this site.

## Content Security Policy and AdSense

The CSP is a static allowlist policy matching the current site assets and known Google advertising origins. It is not a nonce-based strict CSP. Google's AdSense documentation recommends per-response nonces because advertising resource origins can change. After deployment, verify ads and inspect the browser console for CSP violations. If AdSense requires additional sources, add only the specific origins reported by the browser rather than allowing arbitrary scripts.

`style-src 'unsafe-inline'` remains to support styles injected by third-party advertising code. The site's own inline style attributes and executable inline scripts have been removed or moved to local files. The JSON-LD block is structured data, not executable JavaScript.

`Cross-Origin-Embedder-Policy` is intentionally not enabled because it can prevent third-party ad assets from loading. COOP and CORP are set independently.

## HSTS note

HSTS includes subdomains. Keep this setting only while every active and future `*.ersinozbucak.tr` hostname is served exclusively over valid HTTPS. Do not add the `preload` directive unless the domain is intentionally being enrolled in the browser preload list.

## Vercel project settings

- Framework Preset: Other
- Root Directory: `.`
- Install Command: `npm install`
- Build Command: `npm run build`
- Output Directory: `.`

These are also declared in `vercel.json`.

## DNS cutover

Add both `ersinozbucak.tr` and `www.ersinozbucak.tr` to the Vercel project first. Use the exact DNS records displayed in Vercel Project Settings → Domains. The apex domain must use an A record, not a CNAME. The existing `www` CNAME shown in Cloudflare should be retained only if its target matches Vercel's current recommendation.

Keep Cloudflare records DNS-only while Vercel verifies the domain and provisions TLS. Do not delete email/security TXT records (SPF, DKIM, DMARC) or Google verification records during the website migration.

After DNS cutover, verify the live response headers, page navigation, certificate images, CV PDF and AdSense behavior.
