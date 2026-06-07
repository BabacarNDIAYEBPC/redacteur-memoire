/**
 * Production HTTP server for the redacteurmemoire static site.
 *
 * Why not `serve: static`?
 *   Replit's built-in static server does NOT resolve `/foo/` → `/foo/index.html`
 *   automatically. The configured SPA rewrite (`/* → /index.html`) intercepts
 *   every directory request, so each of the 5973 prerendered per-URL HTML files
 *   was masked by the homepage HTML. Google saw the same canonical = "/" on
 *   every URL and flagged them all as Soft 404 duplicates.
 *
 * What this server does (in order):
 *   1. Serve the exact requested file if it exists.
 *   2. If the path is a directory, serve `<dir>/index.html` when present.
 *   3. If the path has no extension, try `<path>/index.html` and `<path>.html`.
 *   4. Otherwise fall back to `index.html` (SPA fallback).
 *
 * Zero external dependencies. Reads from `dist/public/`.
 */
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import zlib from "node:zlib";
import { matchLegacy } from "./legacyRoutes.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..", "dist", "public");
const PORT = Number(process.env.PORT || 25893);
const HOST = "0.0.0.0";

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".mjs": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".gif": "image/gif",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".ttf": "font/ttf",
  ".otf": "font/otf",
  ".map": "application/json; charset=utf-8",
  ".webmanifest": "application/manifest+json",
  ".pdf": "application/pdf",
};

const SPA_FALLBACK = path.join(ROOT, "index.html");

/**
 * Cached SPA fallback HTML with `<meta name="robots" content="noindex,follow">`
 * injected so that 404 responses are not indexed by search engines.
 */
let cachedNoindexHtml = null;
function getNoindexHtml() {
  if (cachedNoindexHtml) return cachedNoindexHtml;
  try {
    const raw = fs.readFileSync(SPA_FALLBACK, "utf8");
    const meta = '<meta name="robots" content="noindex,follow">';
    cachedNoindexHtml = raw.includes("</head>")
      ? raw.replace("</head>", `  ${meta}\n  </head>`)
      : raw;
    return cachedNoindexHtml;
  } catch {
    return null;
  }
}

/** Returns the file stat or null if the path doesn't exist or isn't a regular file. */
function statFile(p) {
  try {
    const s = fs.statSync(p);
    return s;
  } catch {
    return null;
  }
}

/**
 * Resolve a request URL pathname to a concrete file path inside ROOT.
 * Returns null if the request escapes ROOT (path-traversal protection).
 */
function resolveFile(urlPath) {
  // Decode + drop query/fragment (already stripped by caller normally)
  let decoded;
  try {
    decoded = decodeURIComponent(urlPath);
  } catch {
    decoded = urlPath;
  }

  // Normalize and prevent traversal
  const safe = path
    .normalize(decoded)
    .replace(/^(\.\.[/\\])+/, "")
    .replace(/\\/g, "/");
  const abs = path.join(ROOT, safe);
  if (!abs.startsWith(ROOT)) return null;

  // 1. Exact file
  let st = statFile(abs);
  if (st && st.isFile()) return abs;

  // 2. Directory → index.html
  if (st && st.isDirectory()) {
    const idx = path.join(abs, "index.html");
    if (statFile(idx)?.isFile()) return idx;
  }

  // 3. Extensionless URL → try /<path>/index.html, then /<path>.html
  if (!path.extname(safe)) {
    const idx = path.join(abs, "index.html");
    if (statFile(idx)?.isFile()) return idx;
    const html = `${abs}.html`;
    if (statFile(html)?.isFile()) return html;
  }

  return null;
}

function sendFile(res, filePath, statusCode = 200, extraHeaders = {}, req = null) {
  const ext = path.extname(filePath).toLowerCase();
  const mime = MIME[ext] || "application/octet-stream";
  const isImmutable = /\/assets\//.test(filePath) || ext === ".woff2" || ext === ".woff";
  const cacheControl = isImmutable
    ? "public, max-age=31536000, immutable"
    : ext === ".html"
      ? "public, max-age=300, must-revalidate"
      : "public, max-age=3600";

  const headers = {
    "Content-Type": mime,
    "Cache-Control": cacheControl,
    "X-Content-Type-Options": "nosniff",
    ...extraHeaders,
  };

  // Compression: always gzip text assets in production (Replit proxy strips
  // Accept-Encoding so the client-check fails; all modern browsers/bots support gzip).
  const compressible = ext === ".html" || ext === ".css" || ext === ".js" || ext === ".json" || ext === ".xml" || ext === ".txt" || ext === ".svg";
  const shouldGzip = compressible;

  if (shouldGzip) {
    headers["Content-Encoding"] = "gzip";
    headers["Vary"] = "Accept-Encoding";
    res.writeHead(statusCode, headers);
    const readStream = fs.createReadStream(filePath);
    const gzipStream = zlib.createGzip({ level: 6 });
    readStream.pipe(gzipStream).pipe(res);
    readStream.on("error", () => {
      if (!res.headersSent) res.writeHead(500);
      res.end();
    });
    gzipStream.on("error", () => {
      if (!res.headersSent) res.writeHead(500);
      res.end();
    });
    return;
  }

  const stream = fs.createReadStream(filePath);
  res.writeHead(statusCode, headers);
  stream.pipe(res);
  stream.on("error", () => {
    if (!res.headersSent) res.writeHead(500);
    res.end();
  });
}

const server = http.createServer((req, res) => {
  const hostHeader = (req.headers.host || "").toLowerCase();
  const url = new URL(req.url || "/", `http://${hostHeader || "localhost"}`);
  const urlPath = url.pathname || "/";

  // Canonical host redirect: force apex domain (redacteurmemoire.com) to www.
  // Google had been crawling both versions and flagging the non-www as
  // "Alternate page with proper canonical tag", wasting crawl budget.
  // Replit/localhost hosts are excluded so dev/preview keeps working.
  if (
    hostHeader === "redacteurmemoire.com" ||
    hostHeader === "redacteurmemoire.com:443" ||
    hostHeader === "redacteurmemoire.com:80"
  ) {
    res.writeHead(301, {
      Location: `https://www.redacteurmemoire.com${req.url || "/"}`,
      "Cache-Control": "public, max-age=86400",
    });
    res.end();
    return;
  }

  // Legacy WordPress URLs: 301 redirect known mappings, 410 Gone for spam/system URLs.
  // Checked BEFORE the trailing-slash redirect so legacy/spam URLs return 410/301
  // DIRECTLY instead of going through a 308 hop (308 → 410), which slows Google's
  // deindexing. matchLegacy() normalizes trailing slashes internally, so both
  // `/category/foo/` and `/category/foo` match the same rule.
  // Pass path + query so patterns can match `?p=NNN`, `?author=N`, and `/wa/chat?...`.
  const legacy = matchLegacy(urlPath + (url.search || ""));
  if (legacy?.type === "redirect") {
    res.writeHead(301, {
      Location: legacy.target,
      "Cache-Control": "public, max-age=86400",
    });
    res.end();
    return;
  }
  if (legacy?.type === "gone") {
    res.writeHead(410, {
      "Content-Type": "text/plain; charset=utf-8",
      "X-Robots-Tag": "noindex",
      "Cache-Control": "public, max-age=86400",
    });
    res.end("410 Gone — Cette page a été définitivement supprimée.");
    return;
  }

  // Canonical redirect: strip trailing slash on non-root paths so we serve the
  // canonical URL we baked into the prerendered HTML (no trailing slash).
  if (urlPath.length > 1 && urlPath.endsWith("/")) {
    const target = urlPath.replace(/\/+$/, "") + (url.search || "");
    res.writeHead(308, { Location: target, "Cache-Control": "public, max-age=3600" });
    res.end();
    return;
  }

  // Try to resolve the requested path to an actual file.
  const resolved = resolveFile(urlPath);
  if (resolved) {
    sendFile(res, resolved, 200, {}, req);
    return;
  }

  // No file match and no legacy rule → real 404 with noindex meta so Google
  // drops these URLs from its index instead of treating them as soft 404.
  const noindexHtml = getNoindexHtml();
  if (noindexHtml) {
    res.writeHead(404, {
      "Content-Type": "text/html; charset=utf-8",
      "X-Robots-Tag": "noindex",
      "Cache-Control": "public, max-age=300, must-revalidate",
    });
    res.end(noindexHtml);
    return;
  }

  res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
  res.end("404 Not Found");
});

server.listen(PORT, HOST, () => {
  console.log(`[serve] redacteurmemoire production server listening on http://${HOST}:${PORT}`);
  console.log(`[serve] document root: ${ROOT}`);
});
