import express, { type Express } from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import path from "path";
import router from "./routes";
import { getRedirectUrl } from "./redirects";

const app: Express = express();

app.use((_req, res, next) => {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("X-Frame-Options", "SAMEORIGIN");
  res.setHeader("X-XSS-Protection", "1; mode=block");
  res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
  res.setHeader("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
  res.setHeader("Strict-Transport-Security", "max-age=31536000; includeSubDomains; preload");
  const isDev = process.env.NODE_ENV !== "production";
  const cspDirectives = [
    "default-src 'self'",
    "script-src 'self' 'unsafe-inline' https://www.youtube.com https://s.ytimg.com https://www.google.com https://www.gstatic.com",
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
    "font-src 'self' https://fonts.gstatic.com",
    "img-src 'self' data: https: blob:",
    "frame-src 'self' https://www.youtube.com https://www.google.com",
    isDev
      ? "connect-src 'self' https://www.redacteurmemoire.com https://redacteurmemoire.com https://*.replit.dev https://*.replit.app wss://*.replit.dev"
      : "connect-src 'self' https://www.redacteurmemoire.com https://redacteurmemoire.com",
    "media-src 'self' https:",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    isDev
      ? "frame-ancestors 'self' https://*.replit.dev https://*.replit.app"
      : "frame-ancestors 'self'",
    "upgrade-insecure-requests",
  ];
  res.setHeader("Content-Security-Policy", cspDirectives.join("; "));
  next();
});

app.use(cors({ origin: true, credentials: true }));
app.use(cookieParser());
app.use(express.json({ limit: "2mb" }));
app.use(express.urlencoded({ extended: true }));

app.use("/api", router);

app.use((req, res, next) => {
  if (req.path.startsWith("/api")) return next();
  const redirectTo = getRedirectUrl(req.path);
  if (redirectTo) {
    return res.redirect(301, redirectTo);
  }
  next();
});

if (process.env.NODE_ENV === "production") {
  const frontendDist = path.resolve(process.cwd(), "artifacts/redacteurmemoire/dist/public");
  app.use(express.static(frontendDist));
  app.get(/(.*)/, (_req, res) => {
    res.sendFile(path.join(frontendDist, "index.html"));
  });
}

export default app;
