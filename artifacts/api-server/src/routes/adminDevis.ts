import { Router, type IRouter } from "express";
import { CreateDevisBody, EmailDevisBody } from "@workspace/api-zod";
import { db, devis as devisTable } from "@workspace/db";
import { desc, eq } from "drizzle-orm";
import { requireAdmin, parseId } from "../middleware/adminAuth.js";
import { generateDocPdf, fmtDateFr, addDays, insertWithUniqueNumber } from "../utils/generateDocPdf.js";
import { createTransporter, sendEmail, emailBase, COMPANY_EMAIL, SITE_NAME } from "../utils/mailer.js";

const router: IRouter = Router();

router.use("/admin/devis", requireAdmin);

function serializeDevis(row: typeof devisTable.$inferSelect) {
  return {
    id: row.id,
    number: row.number,
    clientName: row.clientName,
    clientEmail: row.clientEmail ?? undefined,
    clientPhone: row.clientPhone ?? undefined,
    clientAddress: row.clientAddress ?? undefined,
    subject: row.subject ?? undefined,
    lines: row.lines,
    totalHt: Number(row.totalHt),
    totalTtc: Number(row.totalTtc),
    depositPercent: Number(row.depositPercent),
    depositAmount: Number(row.depositAmount),
    validityDays: row.validityDays,
    notes: row.notes ?? undefined,
    status: row.status as "draft" | "sent" | "accepted" | "refused",
    createdAt: row.createdAt.toISOString(),
  };
}

router.get("/admin/devis", async (_req, res) => {
  const rows = await db.select().from(devisTable).orderBy(desc(devisTable.createdAt));
  res.json(rows.map(serializeDevis));
});

router.get("/admin/devis/:id", async (req, res) => {
  const id = parseId(req.params.id);
  if (id === null) { res.status(400).json({ error: "Identifiant invalide." }); return; }
  const [row] = await db.select().from(devisTable).where(eq(devisTable.id, id));
  if (!row) {
    res.status(404).json({ error: "Devis introuvable." });
    return;
  }
  res.json(serializeDevis(row));
});

router.post("/admin/devis", async (req, res) => {
  const parsed = CreateDevisBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Données invalides.", details: parsed.error.message });
    return;
  }
  const d = parsed.data;
  const totalHt = d.lines.reduce((s, l) => s + l.quantity * l.unitPrice, 0);
  const depositPercent = d.depositPercent ?? 30;
  const depositAmount = (totalHt * depositPercent) / 100;

  const created = await insertWithUniqueNumber("DEV", async (number) => {
    const [row] = await db.insert(devisTable).values({
      number,
      clientName: d.clientName,
      clientEmail: d.clientEmail,
      clientPhone: d.clientPhone,
      clientAddress: d.clientAddress,
      subject: d.subject,
      lines: d.lines,
      totalHt: totalHt.toFixed(2),
      totalTtc: totalHt.toFixed(2),
      depositPercent: depositPercent.toFixed(2),
      depositAmount: depositAmount.toFixed(2),
      validityDays: d.validityDays ?? 30,
      notes: d.notes,
      status: "draft",
    }).returning();
    return row;
  });

  res.json(serializeDevis(created));
});

// PDF generated on-demand from stored data
router.get("/admin/devis/:id/pdf", async (req, res) => {
  const id = parseId(req.params.id);
  if (id === null) { res.status(400).json({ error: "Identifiant invalide." }); return; }
  const [row] = await db.select().from(devisTable).where(eq(devisTable.id, id));
  if (!row) {
    res.status(404).json({ error: "Devis introuvable." });
    return;
  }
  const today = new Date(row.createdAt);
  const totalHt = Number(row.totalHt);
  const depositAmount = Number(row.depositAmount);
  const buffer = await generateDocPdf({
    type: "devis",
    number: row.number,
    date: fmtDateFr(today),
    validUntil: fmtDateFr(addDays(today, row.validityDays)),
    client: {
      name: row.clientName,
      email: row.clientEmail ?? undefined,
      phone: row.clientPhone ?? undefined,
      address: row.clientAddress ?? undefined,
    },
    subject: row.subject ?? undefined,
    lines: row.lines,
    totalHt,
    depositPercent: Number(row.depositPercent),
    depositAmount,
    notes: row.notes ?? undefined,
  });
  res.setHeader("Content-Type", "application/pdf");
  res.setHeader("Content-Disposition", `inline; filename="Devis-${row.number}.pdf"`);
  res.send(buffer);
});

router.post("/admin/devis/:id/email", async (req, res) => {
  const id = parseId(req.params.id);
  if (id === null) { res.status(400).json({ error: "Identifiant invalide." }); return; }
  const [row] = await db.select().from(devisTable).where(eq(devisTable.id, id));
  if (!row) {
    res.status(404).json({ error: "Devis introuvable." });
    return;
  }
  const parsed = EmailDevisBody.safeParse(req.body ?? {});
  const to = parsed.success && parsed.data.to ? parsed.data.to : row.clientEmail;
  if (!to) {
    res.status(400).json({ error: "Adresse email manquante." });
    return;
  }
  const customMsg = parsed.success && parsed.data.message ? parsed.data.message : "";

  const today = new Date(row.createdAt);
  const totalHt = Number(row.totalHt);
  const depositAmount = Number(row.depositAmount);
  const buffer = await generateDocPdf({
    type: "devis",
    number: row.number,
    date: fmtDateFr(today),
    validUntil: fmtDateFr(addDays(today, row.validityDays)),
    client: {
      name: row.clientName,
      email: row.clientEmail ?? undefined,
      phone: row.clientPhone ?? undefined,
      address: row.clientAddress ?? undefined,
    },
    subject: row.subject ?? undefined,
    lines: row.lines,
    totalHt,
    depositPercent: Number(row.depositPercent),
    depositAmount,
    notes: row.notes ?? undefined,
  });

  const transporter = createTransporter();
  const html = emailBase(`
    <p style="margin: 0 0 14px; color: #1F2937;">Bonjour ${row.clientName.split(" ")[0]},</p>
    <p style="margin: 0 0 14px;">
      Veuillez trouver ci-joint votre devis <strong>n° ${row.number}</strong>${row.subject ? ` pour la prestation « ${row.subject} »` : ""}.
    </p>
    ${customMsg ? `<div style="border-left: 2px solid #1E6FA8; padding: 8px 14px; margin: 14px 0; color: #4B5563; font-size: 13.5px;">${customMsg.replace(/\n/g, "<br>")}</div>` : ""}
    <p style="margin: 0 0 14px;">
      Montant : <strong>${totalHt.toFixed(2)} €</strong> — Acompte de validation : <strong>${depositAmount.toFixed(2)} € (${Number(row.depositPercent)} %)</strong>.<br>
      Devis valable ${row.validityDays} jours.
    </p>
    <p style="margin: 0 0 8px;">Nous restons à votre disposition pour toute question.</p>
    <p style="margin: 18px 0 0; color: #1F2937;">Cordialement,<br>L'équipe Rédacteur Mémoire</p>
  `);

  await sendEmail(transporter, {
    to,
    subject: `Votre devis n° ${row.number} — ${SITE_NAME}`,
    html,
    replyTo: COMPANY_EMAIL,
    attachments: [{ filename: `Devis-${row.number}.pdf`, content: buffer, contentType: "application/pdf" }],
  });

  await db.update(devisTable).set({ status: "sent" }).where(eq(devisTable.id, id));
  res.json({ success: true, message: "Devis envoyé." });
});

export default router;
