import { Router, type IRouter } from "express";
import { AdminLoginBody } from "@workspace/api-zod";
import {
  checkPassword,
  clearSessionCookie,
  isAuthenticated,
  makeSessionCookie,
  getRateLimitState,
  recordLoginFailure,
  recordLoginSuccess,
} from "../middleware/adminAuth.js";

function clientIp(req: { ip?: string; headers: Record<string, string | string[] | undefined> }): string {
  const fwd = req.headers["x-forwarded-for"];
  if (typeof fwd === "string" && fwd.length > 0) return fwd.split(",")[0].trim();
  return req.ip ?? "unknown";
}

const router: IRouter = Router();

router.post("/admin/login", (req, res) => {
  const ip = clientIp(req);
  const rate = getRateLimitState(ip);
  if (!rate.allowed) {
    res.status(429).json({ error: `Trop de tentatives. Réessayez dans ${Math.ceil((rate.retryAfterSec ?? 60) / 60)} minute(s).` });
    return;
  }
  const parsed = AdminLoginBody.safeParse(req.body);
  if (!parsed.success) {
    recordLoginFailure(ip);
    res.status(401).json({ error: "Mot de passe requis." });
    return;
  }
  if (!checkPassword(parsed.data.password)) {
    recordLoginFailure(ip);
    res.status(401).json({ error: "Mot de passe incorrect." });
    return;
  }
  recordLoginSuccess(ip);
  const cookie = makeSessionCookie();
  res.cookie(cookie.name, cookie.value, cookie.options);
  res.json({ authenticated: true });
});

router.post("/admin/logout", (_req, res) => {
  const c = clearSessionCookie();
  res.clearCookie(c.name, c.options);
  res.json({ authenticated: false });
});

router.get("/admin/me", (req, res) => {
  res.json({ authenticated: isAuthenticated(req) });
});

export default router;
