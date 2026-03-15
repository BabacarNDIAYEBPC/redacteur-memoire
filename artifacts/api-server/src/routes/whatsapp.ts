import { Router, type IRouter } from "express";
import { getWhatsAppStatus } from "../services/whatsapp.js";

const router: IRouter = Router();

router.get("/whatsapp/status", (_req, res) => {
  const status = getWhatsAppStatus();
  res.json({
    connected: status.connected,
    connecting: status.connecting,
    hasQR: !!status.qr,
  });
});

router.get("/whatsapp/qr", (_req, res) => {
  const status = getWhatsAppStatus();
  if (status.connected) {
    res.json({ connected: true, message: "Déjà connecté — aucun QR nécessaire." });
    return;
  }
  if (!status.qr) {
    res.json({ connected: false, qr: null, message: "QR code en cours de génération…" });
    return;
  }
  res.json({ connected: false, qr: status.qr });
});

export default router;
