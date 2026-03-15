import { Router, type IRouter } from "express";
import { getWhatsAppStatus, getWhatsAppQR } from "../services/whatsapp.js";

const router: IRouter = Router();

router.get("/whatsapp/status", (_req, res) => {
  const status = getWhatsAppStatus();
  res.json({
    connected: status.connected,
    connecting: status.connecting,
    hasQR: status.hasQR,
    available: status.available,
  });
});

router.get("/whatsapp/qr", (_req, res) => {
  const status = getWhatsAppStatus();
  if (status.connected) {
    res.json({ connected: true, message: "Déjà connecté — aucun QR nécessaire." });
    return;
  }
  const qr = getWhatsAppQR();
  if (!qr) {
    res.json({ connected: false, qr: null, message: "QR code en cours de génération…" });
    return;
  }
  res.json({ connected: false, qr });
});

export default router;
