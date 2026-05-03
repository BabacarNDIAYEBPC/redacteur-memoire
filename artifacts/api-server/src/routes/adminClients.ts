import { Router, type IRouter } from "express";
import { CreateClientBody } from "@workspace/api-zod";
import { db, clients } from "@workspace/db";
import { desc } from "drizzle-orm";
import { requireAdmin } from "../middleware/adminAuth.js";

const router: IRouter = Router();

router.use("/admin/clients", requireAdmin);

router.get("/admin/clients", async (_req, res) => {
  const rows = await db.select().from(clients).orderBy(desc(clients.createdAt));
  res.json(rows.map(r => ({ ...r, createdAt: r.createdAt.toISOString() })));
});

router.post("/admin/clients", async (req, res) => {
  const parsed = CreateClientBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Données invalides." });
    return;
  }
  const [created] = await db.insert(clients).values(parsed.data).returning();
  res.json({ ...created, createdAt: created.createdAt.toISOString() });
});

export default router;
