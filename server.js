import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.disable('x-powered-by');

const ALLOWED_ROOT_FILES = new Set([
  '/index.html',
  '/about.html',
  '/architecture.html',
  '/articles.html',
  '/certifications.html',
  '/contact.html',
  '/now.html',
  '/privacy.html',
  '/projects.html',
  '/llms.txt',
]);

app.use((req, res, next) => {
  res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader(
    'Permissions-Policy',
    'accelerometer=(), autoplay=(), camera=(), geolocation=(), gyroscope=(), magnetometer=(), microphone=(), payment=(), usb=()'
  );
  res.setHeader('Cross-Origin-Opener-Policy', 'same-origin-allow-popups');
  res.setHeader('Cross-Origin-Resource-Policy', 'same-origin');

  const cspDirectives = [
    "default-src 'self'",
    "base-uri 'self'",
    "object-src 'none'",
    "form-action 'self'",
    "script-src 'self' https://pagead2.googlesyndication.com https://*.googlesyndication.com https://*.googletagservices.com https://*.doubleclick.net 'sha256-flCeBdBliFuXxa/RikkHaeXKeUrivzyQU+sQykjHitc='",
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: https://*.google.com https://*.googlesyndication.com https://*.doubleclick.net",
    "font-src 'self' data: https://fonts.gstatic.com",
    "connect-src 'self' https://*.google.com https://*.googlesyndication.com https://*.googletagservices.com https://*.doubleclick.net",
    "frame-src 'self' https://*.google.com https://*.googlesyndication.com https://*.doubleclick.net",
    'upgrade-insecure-requests',
  ];

  if (process.env.ENABLE_FRAME_PROTECTION === 'true') {
    res.setHeader('X-Frame-Options', 'SAMEORIGIN');
    cspDirectives.splice(4, 0, "frame-ancestors 'self'");
  }

  res.setHeader('Content-Security-Policy', cspDirectives.join('; '));
  next();
});

app.use('/assets', express.static(path.join(__dirname, 'assets'), { dotfiles: 'ignore' }));

app.get('/', (_req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.get('/:file', (req, res, next) => {
  const requested = `/${req.params.file}`;
  if (!ALLOWED_ROOT_FILES.has(requested)) {
    return next();
  }
  const resolved = path.resolve(__dirname, req.params.file);
  if (!resolved.startsWith(__dirname + path.sep)) {
    return res.status(403).send('Forbidden');
  }
  res.sendFile(resolved);
});

app.use((_req, res) => {
  res.status(404).send('Not Found');
});

const port = Number(process.env.PORT) || 3000;
app.listen(port, '0.0.0.0', () => {
  console.log(`Static site server listening on http://0.0.0.0:${port}`);
});
