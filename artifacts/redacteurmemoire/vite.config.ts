import { defineConfig, type Plugin, type Connect } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "path";
import runtimeErrorOverlay from "@replit/vite-plugin-runtime-error-modal";
import { resolveRedirect } from "./src/lib/seoRedirects";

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
