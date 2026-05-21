import { defineConfig, type Plugin, type Connect } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "path";
import { readFileSync } from "node:fs";
import runtimeErrorOverlay from "@replit/vite-plugin-runtime-error-modal";
import { resolveRedirect } from "./src/lib/seoRedirects";
import { getRouteMeta, rewriteHtmlMeta } from "./src/lib/seoMeta";

const PUBLIC_DIR = path.resolve(import.meta.dirname, "public");
const DIST_INDEX_HTML = path.resolve(import.meta.dirname, "dist/public/index.html");

const seoRedirectsMiddleware: Connect.NextHandleFunction = (req, res, next) => {
  if (!req.url) return next();
  const decision = resolveRedirect(req.url);
  if (!decision) return next();
  if (decision.status === 301) {
    res.writeHead(301, { Location: decision.target, "Cache-Control": "public, max-age=86400" });
    return res.end();
  }
  if (decision.status === 410) {
    res.statusCode = 410;
    res.setHeader("Content-Type", "text/html; charset=utf-8");
    res.setHeader("X-Robots-Tag", "noindex");
    return res.end(
      `<!doctype html><html lang="fr"><head><meta charset="utf-8"><title>410 — Page supprimée | Rédacteur Mémoire</title><meta name="robots" content="noindex"></head><body style="font-family:system-ui;max-width:640px;margin:80px auto;padding:0 20px;color:#1f2937"><h1>Cette page n'existe plus</h1><p>L'URL demandée a été supprimée définitivement.</p><p><a href="/" style="color:#1d4ed8">Retour à l'accueil</a> · <a href="/services" style="color:#1d4ed8">Voir nos services</a></p></body></html>`,
    );
  }
  return next();
};

function seoRedirectsPlugin(): Plugin {
  return {
    name: "seo-redirects",
    configureServer(server) {
      server.middlewares.use(seoRedirectsMiddleware);
    },
    configurePreviewServer(server) {
      server.middlewares.use(seoRedirectsMiddleware);
    },
  };
}

/**
 * Rewrites the HTML head per route so each URL gets its own canonical, title,
 * description and og:url. Without this, every URL declares canonical = "/" and
 * Google rejects all 5945 programmatic pages as duplicates of the homepage.
 *
 *  - In DEV: uses Vite's transformIndexHtml hook (knows the current URL via ctx.path)
 *  - In PREVIEW (production-like): a middleware reads dist/public/index.html,
 *    rewrites it, and serves it for any HTML request (SPA fallback).
 */
function seoMetaRewriterPlugin(): Plugin {
  return {
    name: "seo-meta-rewriter",
    transformIndexHtml: {
      order: "post",
      handler(html, ctx) {
        // Only run at request time (dev server). At BUILD time `ctx.server`
        // is undefined and `ctx.originalUrl` is missing — running there would
        // bake a per-build URL into dist/index.html, breaking preview/prod.
        if (!ctx.server || !ctx.originalUrl) return html;
        const urlPath = ctx.originalUrl.split("?")[0] || "/";
        const meta = getRouteMeta(urlPath, PUBLIC_DIR);
        return rewriteHtmlMeta(html, urlPath, meta);
      },
    },
    configurePreviewServer(server) {
      let cachedIndex: string | null = null;
      const getIndex = () => {
        if (cachedIndex === null) {
          cachedIndex = readFileSync(DIST_INDEX_HTML, "utf-8");
        }
        return cachedIndex;
      };

      // Run BEFORE the static file server: intercept any request that should
      // resolve to the SPA index.html (no file extension, no /assets/, no
      // /api/) and serve a per-URL rewritten copy.
      server.middlewares.use((req, res, next) => {
        if (!req.url) return next();
        if (req.method !== "GET" && req.method !== "HEAD") return next();
        const urlPath = req.url.split("?")[0];

        // Skip static assets, sitemaps, robots, JSON, images, fonts, etc.
        if (/\.[a-z0-9]{2,5}$/i.test(urlPath)) return next();
        if (urlPath.startsWith("/assets/")) return next();
        if (urlPath.startsWith("/api/")) return next();

        try {
          const meta = getRouteMeta(urlPath, PUBLIC_DIR);
          const rewritten = rewriteHtmlMeta(getIndex(), urlPath, meta);
          res.statusCode = 200;
          res.setHeader("Content-Type", "text/html; charset=utf-8");
          res.setHeader("Cache-Control", "public, max-age=300");
          res.end(rewritten);
        } catch (err) {
          // If anything fails (e.g. dist not built), fall through to default handler
          return next();
        }
      });
    },
  };
}

const rawPort = process.env.PORT;
const isBuild = process.argv.includes("build");

if (!rawPort && !isBuild) {
  throw new Error(
    "PORT environment variable is required but was not provided.",
  );
}

const port = Number(rawPort ?? "3000");

if (Number.isNaN(port) || port <= 0) {
  throw new Error(`Invalid PORT value: "${rawPort}"`);
}

const basePath = process.env.BASE_PATH ?? "/";

export default defineConfig({
  base: basePath,
  plugins: [
    seoRedirectsPlugin(),
    seoMetaRewriterPlugin(),
    react(),
    tailwindcss(),
    runtimeErrorOverlay(),
    ...(process.env.NODE_ENV !== "production" &&
    process.env.REPL_ID !== undefined
      ? [
          await import("@replit/vite-plugin-cartographer").then((m) =>
            m.cartographer({
              root: path.resolve(import.meta.dirname, ".."),
            }),
          ),
          await import("@replit/vite-plugin-dev-banner").then((m) =>
            m.devBanner(),
          ),
        ]
      : []),
  ],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "src"),
      "@assets": path.resolve(import.meta.dirname, "..", "..", "attached_assets"),
    },
    dedupe: ["react", "react-dom"],
  },
  root: path.resolve(import.meta.dirname),
  build: {
    outDir: path.resolve(import.meta.dirname, "dist/public"),
    emptyOutDir: true,
  },
  server: {
    port,
    host: "0.0.0.0",
    allowedHosts: true,
    fs: {
      strict: true,
      deny: ["**/.*"],
    },
  },
  preview: {
    port,
    host: "0.0.0.0",
    allowedHosts: true,
  },
});
