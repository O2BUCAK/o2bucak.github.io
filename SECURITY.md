# Security configuration

## Why GitHub Pages scores F on HTTP header scanners

When `ersinozbucak.tr` points directly to GitHub Pages (`185.199.108-111.153`), GitHub's edge servers control all HTTP response headers and ignore repository-level server configs (`_headers`, `.htaccess`, Nginx config). As a result, GitHub Pages omits the standard security response headers and unconditionally sends `Access-Control-Allow-Origin: *`:

- `Strict-Transport-Security` (HSTS)
- `Content-Security-Policy` (HTTP header, including `frame-ancestors`)
- `X-Frame-Options`
- `X-Content-Type-Options`
- `Referrer-Policy`
- `Permissions-Policy`
- `Cross-Origin-Opener-Policy` / `Cross-Origin-Resource-Policy`

HTML `<meta>` tags cannot replace HTTP response headers for HSTS, clickjacking protection (`X-Frame-Options` / `frame-ancestors`), MIME-sniffing protection (`X-Content-Type-Options`), or `Permissions-Policy`, and HTTP header scanners only inspect HTTP response headers.

## Repository-level protections

- **HTML meta fallback**: Every HTML page defines a matching `Content-Security-Policy` meta element and `strict-origin-when-cross-origin` Referrer Policy. Script execution is limited to same-origin files and the explicit Google AdSense origins used by the site; objects/plugins are blocked (`object-src 'none'`).
- **Edge header policy (`/_headers`)**: The repository includes a root `/_headers` file containing the full HTTP response header set (HSTS, CSP with `frame-ancestors 'self'`, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `Cross-Origin-Opener-Policy`, and `Cross-Origin-Resource-Policy`). Note that `Cross-Origin-Embedder-Policy: require-corp` is intentionally omitted so Google AdSense assets continue to load without CORP errors.

## How to reach an A / A+ header grade

Choose either of the two free options below:

### Option A (Recommended): Deploy this repo on Cloudflare Pages or Netlify

Both platforms serve this static repository directly from `main` (no build command required) and **automatically apply the root `/_headers` file** without emitting `Access-Control-Allow-Origin: *`.

1. Connect the GitHub repository to **Cloudflare Pages** (or **Netlify**) with build command empty and output directory `/`.
2. Attach the custom domain `ersinozbucak.tr` and update your DNS records as instructed by the host.
3. Re-scan `https://ersinozbucak.tr/` with SecurityHeaders.com and verify AdSense rendering in browser DevTools.

### Option B: Keep GitHub Pages behind Cloudflare Proxy (free tier)

If you want to keep GitHub Pages as the origin server:

1. Move DNS for `ersinozbucak.tr` to Cloudflare and enable **Proxied (orange cloud)** on the `A` / `AAAA` / `CNAME` records pointing to GitHub Pages, with SSL/TLS mode set to **Full (strict)**.
2. Enable **HSTS** in **SSL/TLS → Edge Certificates → HTTP Strict Transport Security (HSTS)**:
   - Max Age: `12 months` (`31536000`)
   - Include subdomains: `On` (only if all `*.ersinozbucak.tr` subdomains support HTTPS)
3. Create a **Modify Response Header** rule in **Rules → Overview → Create rule → Response Header Transform Rule** matching all incoming requests:
   - **Remove** header: `Access-Control-Allow-Origin`
   - **Set static** `Content-Security-Policy`:
     `default-src 'self'; base-uri 'self'; object-src 'none'; form-action 'self'; frame-ancestors 'self'; script-src 'self' https://pagead2.googlesyndication.com https://*.googlesyndication.com https://*.googletagservices.com https://*.doubleclick.net 'sha256-flCeBdBliFuXxa/RikkHaeXKeUrivzyQU+sQykjHitc='; style-src 'self' 'unsafe-inline'; img-src 'self' data: https://*.google.com https://*.googlesyndication.com https://*.doubleclick.net; font-src 'self' data: https://fonts.gstatic.com; connect-src 'self' https://*.google.com https://*.googlesyndication.com https://*.googletagservices.com https://*.doubleclick.net; frame-src 'self' https://*.google.com https://*.googlesyndication.com https://*.doubleclick.net; upgrade-insecure-requests`
   - **Set static** `X-Frame-Options`: `SAMEORIGIN`
   - **Set static** `X-Content-Type-Options`: `nosniff`
   - **Set static** `Referrer-Policy`: `strict-origin-when-cross-origin`
   - **Set static** `Permissions-Policy`: `accelerometer=(), autoplay=(), camera=(), geolocation=(), gyroscope=(), magnetometer=(), microphone=(), payment=(), usb=()`
   - **Set static** `Cross-Origin-Opener-Policy`: `same-origin-allow-popups`
   - **Set static** `Cross-Origin-Resource-Policy`: `same-origin`
4. Re-scan `https://ersinozbucak.tr/` and verify AdSense in browser DevTools.
