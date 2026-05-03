import { Router, type IRouter } from "express";
import { db, contactMessages } from "@workspace/db";
import { desc, eq } from "drizzle-orm";
import { requireAdmin, parseId } from "../middleware/adminAuth.js";

const router: IRouter = Router();
router.use("/admin/messages", requireAdmin);

function serialize(row: typeof contactMessages.$inferSelect) {
  return {
    id: row.id,
    name: row.name,
    email: row.email,
    phone: row.phone ?? undefined,
    service: row.service ?? undefined,
    message: row.message,
    wantsCallback: row.wantsCallback === "true",
    status: row.status as "new" | "read" | "converted" | "archived",
    devisId: row.devisId ?? undefined,
    createdAt: row.createdAt.toISOString(),
  };
}

router.get("/admin/messages", async (_req, res) => {
  const rows = await db.select().from(contactMessages).orderBy(desc(contactMessages.createdAt));
  res.json(rows.map(serialize));
});

router.get("/admin/messages/:id", async (req, res) => {
  const id = parseId(req.params.id);
  if (id === null) { res.status(400).json({ error: "Identifiant invalide." }); return; }
  const [row] = await db.select().from(contactMessages).where(eq(contactMessages.id, id));
  if (!row) { res.status(404).json({ error: "Message introuvable." }); return; }
  res.json(serialize(row));
});

router.patch("/admin/messages/:id", async (req, res) => {
  const id = parseId(req.params.id);
  if (id === null) { res.status(400).json({ error: "Identifiant invalide." }); return; }
  const body = req.body as { status?: string; devisId?: number };
  const update: Partial<typeof contactMessages.$inferInsert> = {};
  if (body.status && ["new", "read", "converted", "archived"].includes(body.status)) {
    update.status = body.status;
  }
  if (typeof body.devisId === "number") update.devisId = body.devisId;
  if (Object.keys(update).length === 0) { res.status(400).json({ error: "Rien à mettre à jour." }); return; }
  const [row] = await db.update(contactMessages).set(update).where(eq(contactMessages.id, id)).returning();
  if (!row) { res.status(404).json({ error: "Message introuvable." }); return; }
  res.json(serialize(row));
});

router.delete("/admin/messages/:id", async (req, res) => {
  const id = parseId(req.params.id);
  if (id === null) { res.status(400).json({ error: "Identifiant invalide." }); return; }
  await db.delete(contactMessages).where(eq(contactMessages.id, id));
  res.json({ success: true });
});

export default router;
