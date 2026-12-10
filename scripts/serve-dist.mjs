// Serve the static export in dist/ like a static host would (directory
// index.html, trailing slashes, 404.html), for testing production builds:
//   npm run build && node scripts/serve-dist.mjs   → http://localhost:4173
import { createServer } from 'node:http';
import { createReadStream, existsSync, readFileSync, statSync } from 'node:fs';
import { extname, join, resolve, sep } from 'node:path';

const ROOT = resolve(process.cwd(), process.env.NEXT_DIST_DIR || 'dist');
const ROOT_RESOLVED = resolve(ROOT);
const PORT = Number(process.env.PORT) || 4173;
const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.avif': 'image/avif',
  '.webp': 'image/webp',
  '.jpg': 'image/jpeg',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.webmanifest': 'application/manifest+json',
  '.mp3': 'audio/mpeg',
};

function resolveUnderRoot(...segments) {
  const candidate = resolve(ROOT_RESOLVED, ...segments);
  return candidate === ROOT_RESOLVED || candidate.startsWith(ROOT_RESOLVED + sep) ? candidate : null;
}

function resolveFile(urlPath) {
  let decodedPath;
  try {
    decodedPath = decodeURIComponent(urlPath.split('?')[0]);
  } catch {
    return null;
  }
  const rel = decodedPath.replace(/^[/\\]+/, '');
  const file = resolveUnderRoot(rel);
  if (!file) return null;
  if (existsSync(file) && statSync(file).isFile()) return file;
  const index = resolveUnderRoot(rel, 'index.html');
  if (index && existsSync(index)) return index;
  const htmlFile = resolveUnderRoot(`${rel}.html`);
  if (htmlFile && existsSync(htmlFile)) return htmlFile;
  return null;
}

// Apply dist/_headers like Cloudflare Pages does (path patterns with `*`),
// so the Content-Security-Policy can be tested locally.
function loadHeaderRules() {
  const file = join(ROOT, '_headers');
  if (!existsSync(file)) return [];
  const rules = [];
  let current = null;
  for (const raw of readFileSync(file, 'utf8').split(/\r?\n/)) {
    if (!raw.trim() || raw.trim().startsWith('#')) continue;
    if (!/^\s/.test(raw)) {
      const pattern = new RegExp(`^${raw.trim().replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*')}$`);
      current = { pattern, headers: {}, detach: [] };
      rules.push(current);
    } else if (current) {
      // `! Header-Name` detaches a header that an earlier matching rule set.
      const detached = raw.trim().match(/^!\s*(\S+)$/);
      if (detached) {
        current.detach.push(detached[1]);
        continue;
      }
      const i = raw.indexOf(':');
      if (i > 0) current.headers[raw.slice(0, i).trim()] = raw.slice(i + 1).trim();
    }
  }
  return rules;
}
const headerRules = loadHeaderRules();
const headersFor = (path) => {
  const headers = {};
  for (const rule of headerRules) {
    if (!rule.pattern.test(path)) continue;
    for (const name of rule.detach) delete headers[name];
    Object.assign(headers, rule.headers);
  }
  return headers;
};

createServer((req, res) => {
  const url = req.url ?? '/';
  // Directory URLs without a slash redirect, as GitHub Pages does.
  const pathOnly = url.split('?')[0];
  let parsed = null;
  try {
    parsed = new URL(url, 'http://localhost');
  } catch {
    res.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Bad Request');
    return;
  }
  const isSafeRedirectPath =
    !pathOnly.startsWith('//') &&
    !pathOnly.includes('\\') &&
    parsed.origin === 'http://localhost' &&
    /^\/[A-Za-z0-9._~/-]*$/.test(parsed.pathname) &&
    !parsed.pathname.startsWith('//');
  const hasKnownAssetExt = /\.(html|js|css|json|svg|png|avif|webp|jpg|jpeg|ico|woff2|woff|txt|xml|webmanifest|mp3)$/i.test(pathOnly);
  let dirIndex = null;
  if (isSafeRedirectPath) {
    const relDir = parsed.pathname.replace(/^[/\\]+/, '');
    dirIndex = resolveUnderRoot(relDir, 'index.html');
  }
  if (isSafeRedirectPath && !parsed.pathname.endsWith('/') && (!extname(parsed.pathname) || !hasKnownAssetExt) && dirIndex && existsSync(dirIndex)) {
    res.writeHead(301, { Location: `${parsed.pathname}/` });
    res.end();
    return;
  }
  const file = resolveFile(url);
  const status = file ? 200 : 404;
  const fallback404 = join(ROOT, '404.html');
  const target = file ?? (existsSync(fallback404) ? fallback404 : null);
  if (!target) {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Not Found');
    return;
  }
  // _headers rules win (e.g. /.well-known/api-catalog sets
  // Content-Type: application/linkset+json); otherwise guess from extension.
  const configured = headersFor(pathOnly);
  res.writeHead(status, {
    ...configured,
    'Content-Type': configured['Content-Type'] ?? TYPES[extname(target)] ?? 'application/octet-stream',
    'Cache-Control': configured['Cache-Control'] ?? 'no-cache',
  });
  createReadStream(target).pipe(res);
}).listen(PORT, () => console.log(`Serving ${ROOT} on http://localhost:${PORT}`));
