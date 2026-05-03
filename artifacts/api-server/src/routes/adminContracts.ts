import { Router, type IRouter } from "express";
import Anthropic from "@anthropic-ai/sdk";
import { GenerateContractBody, UpdateContractBody } from "@workspace/api-zod";
import { db, contracts as contractsTable } from "@workspace/db";
import { desc, eq } from "drizzle-orm";
import { requireAdmin, parseId } from "../middleware/adminAuth.js";
import { CONTRACT_TEMPLATES, getContractTemplate } from "../utils/contractTemplates.js";
import { generateContractPdf, fmtDateFr } from "../utils/generateDocPdf.js";

const router: IRouter = Router();

router.use("/admin/contracts", requireAdmin);
router.use("/admin/contract-templates", requireAdmin);

router.get("/admin/contract-templates", (_req, res) => {
  res.json(CONTRACT_TEMPLATES);
});

router.get("/admin/contracts", async (_req, res) => {
  const rows = await db.select().from(contractsTable).orderBy(desc(contractsTable.createdAt));
  res.json(rows.map(r => ({
    id: r.id,
    templateId: r.templateId,
    title: r.title,
    clientName: r.clientName,
    clientEmail: r.clientEmail ?? undefined,
    clientAddress: r.clientAddress ?? undefined,
    content: r.content,
    prompt: r.prompt ?? undefined,
    createdAt: r.createdAt.toISOString(),
  })));
});

router.get("/admin/contracts/:id", async (req, res) => {
  const id = parseId(req.params.id);
  if (id === null) { res.status(400).json({ error: "Identifiant invalide." }); return; }
  const [row] = await db.select().from(contractsTable).where(eq(contractsTable.id, id));
  if (!row) {
    res.status(404).json({ error: "Contrat introuvable." });
    return;
  }
  res.json({
    id: row.id,
    templateId: row.templateId,
    title: row.title,
    clientName: row.clientName,
    clientEmail: row.clientEmail ?? undefined,
    clientAddress: row.clientAddress ?? undefined,
    content: row.content,
    prompt: row.prompt ?? undefined,
    createdAt: row.createdAt.toISOString(),
  });
});

router.post("/admin/contracts", async (req, res) => {
  const parsed = GenerateContractBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Données invalides." });
    return;
  }
  const { templateId, clientName, clientEmail, clientAddress, title, prompt } = parsed.data;
  const tmpl = getContractTemplate(templateId);
  if (!tmpl) {
    res.status(400).json({ error: "Modèle de contrat introuvable." });
    return;
  }

  const baseURL = process.env.AI_INTEGRATIONS_ANTHROPIC_BASE_URL;
  const apiKey = process.env.AI_INTEGRATIONS_ANTHROPIC_API_KEY;
  if (!baseURL || !apiKey) {
    res.status(500).json({ error: "Intégration Anthropic non configurée." });
    return;
  }

  const client = new Anthropic({ baseURL, apiKey });
  const userMsg = `Le client est : ${clientName}${clientEmail ? ` (${clientEmail})` : ""}${clientAddress ? `, adresse : ${clientAddress}` : ""}.

Détails à intégrer dans le contrat :
${prompt}

Date du contrat : ${fmtDateFr()}.`;

  let generated = "";
  try {
    const resp = await client.messages.create({
      model: "claude-sonnet-4-6",
      max_tokens: 4000,
      system: tmpl.systemPrompt,
      messages: [{ role: "user", content: userMsg }],
    });
    for (const block of resp.content) {
      if (block.type === "text") generated += block.text;
    }
  } catch (err) {
    console.error("[Anthropic] Generation error:", err);
    res.status(500).json({ error: "Erreur lors de la génération du contrat par l'IA." });
    return;
  }

  const finalTitle = title?.trim() || tmpl.title;

  const [created] = await db.insert(contractsTable).values({
    templateId,
    title: finalTitle,
    clientName,
    clientEmail,
    clientAddress,
    content: generated.trim(),
    prompt,
  }).returning();

  res.json({
    id: created.id,
    templateId: created.templateId,
    title: created.title,
    clientName: created.clientName,
    clientEmail: created.clientEmail ?? undefined,
    clientAddress: created.clientAddress ?? undefined,
    content: created.content,
    prompt: created.prompt ?? undefined,
    createdAt: created.createdAt.toISOString(),
  });
});

router.patch("/admin/contracts/:id", async (req, res) => {
  const id = parseId(req.params.id);
  if (id === null) { res.status(400).json({ error: "Identifiant invalide." }); return; }
  const parsed = UpdateContractBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Données invalides." });
    return;
  }
  const updates: Record<string, string> = {};
  for (const [k, v] of Object.entries(parsed.data)) {
    if (typeof v === "string") updates[k] = v;
  }
  if (Object.keys(updates).length === 0) {
    res.status(400).json({ error: "Aucune modification à enregistrer." });
    return;
  }
  const [updated] = await db.update(contractsTable).set(updates).where(eq(contractsTable.id, id)).returning();
  if (!updated) {
    res.status(404).json({ error: "Contrat introuvable." });
    return;
  }
  res.json({
    id: updated.id,
    templateId: updated.templateId,
    title: updated.title,
    clientName: updated.clientName,
    clientEmail: updated.clientEmail ?? undefined,
    clientAddress: updated.clientAddress ?? undefined,
    content: updated.content,
    prompt: updated.prompt ?? undefined,
    createdAt: updated.createdAt.toISOString(),
  });
});

router.get("/admin/contracts/:id/pdf", async (req, res) => {
  const id = parseId(req.params.id);
  if (id === null) { res.status(400).json({ error: "Identifiant invalide." }); return; }
  const [row] = await db.select().from(contractsTable).where(eq(contractsTable.id, id));
  if (!row) {
    res.status(404).json({ error: "Contrat introuvable." });
    return;
  }
  const buffer = await generateContractPdf({
    title: row.title,
    clientName: row.clientName,
    clientAddress: row.clientAddress ?? undefined,
    date: fmtDateFr(new Date(row.createdAt)),
    contentMarkdown: row.content,
  });
  const safeTitle = row.title.replace(/[^a-zA-Z0-9-_]/g, "_").slice(0, 60);
  res.setHeader("Content-Type", "application/pdf");
  res.setHeader("Content-Disposition", `inline; filename="${safeTitle}-${row.id}.pdf"`);
  res.send(buffer);
});

export default router;
