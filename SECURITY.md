# Security configuration

## GitHub Pages limitations

This repository is hosted by GitHub Pages. Repository files cannot configure HTTP response headers emitted by GitHub's hosting edge. In particular, committing a `_headers` file, `.htaccess`, or Nginx configuration does not configure GitHub Pages response headers.

The following findings from HTTP header scanners therefore require a hosting/CDN that supports response-header rules:

- `Strict-Transport-Security` (HSTS)
- `X-Frame-Options`
- `X-Content-Type-Options`
- `Permissions-Policy`
- `Access-Control-Allow-Origin` (remove or restrict only at the server/CDN layer, if no public cross-origin access is needed)
- `Server` (server identification is controlled by the host)

A meta tag is not a substitute for these response headers. In particular, HSTS is only honored as an HTTP response header; `frame-ancestors` cannot be delivered through a CSP meta element; and MIME-sniffing protection requires the response header.

## Repository-level protections

HTML pages define a Content Security Policy using a meta element and set a Referrer Policy. The CSP blocks plugins/objects, restricts script execution to same-origin files and the explicit Google advertising script origins used by this site, and disallows inline executable scripts. The JSON-LD organization metadata is allowed by its SHA-256 hash. Inline styles are permitted to avoid interfering with Google AdSense rendering; the site's own inline style attributes were moved into the external stylesheet.

The policy is intentionally limited to what can be enforced from static HTML. Meta-delivered CSP applies only to content parsed after the policy element and does not support all directives available in an HTTP CSP header. Advertising vendors may change the origins they use; validate AdSense in browser developer tools after changes.

## Recommended hosting-level completion

To obtain the missing response headers while keeping this repository, put a CDN/proxy that supports response-header transformation in front of GitHub Pages and configure the response headers there. Validate the final public response with an HTTP header scanner and browser developer tools.
