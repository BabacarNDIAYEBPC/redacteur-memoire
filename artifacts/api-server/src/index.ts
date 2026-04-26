import app from "./app";
import { initWhatsApp } from "./services/whatsapp.js";

process.on("uncaughtException", (err) => {
  console.error("[FATAL] Uncaught exception (kept alive):", err.message);
});
process.on("unhandledRejection", (reason) => {
  console.error("[FATAL] Unhandled rejection (kept alive):", reason);
});

const rawPort = process.env["PORT"];

if (!rawPort) {
  throw new Error(
    "PORT environment variable is required but was not provided.",
  );
}

const port = Number(rawPort);

if (Number.isNaN(port) || port <= 0) {
  throw new Error(`Invalid PORT value: "${rawPort}"`);
}

app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
  initWhatsApp().catch((err) => console.error("[WA] Init error:", err));
});
