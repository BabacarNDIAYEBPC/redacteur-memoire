import { Router, type IRouter } from "express";
import { CreateFactureBody, EmailFactureBody } from "@workspace/api-zod";
import { db, factures as facturesTable } from "@workspace/db";
import { desc, eq } from "drizzle-orm";
import { requireAdmin, parseId } from "../middleware/adminAuth.js";
import { generateDocPdf, fmtDateFr, addDays, insertWithUniqueNumber } from "../utils/generateDocPdf.js";
import { createTransporter, sendEmail, emailBase, COMPANY_EMAIL, SITE_NAME } from "../utils/mailer.js";

const router: IRouter = Router();

router.use("/admin/factures", requireAdmin);

function serializeFacture(row: typeof facturesTable.$inferSelect) {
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
    paymentMethod: row.paymentMethod ?? undefined,
    dueDays: row.dueDays,
    notes: row.notes ?? undefined,
    devisId: row.devisId ?? undefined,
    status: row.status as "draft" | "sent" | "paid" | "overdue",
    createdAt: row.createdAt.toISOString(),
  };
}

router.get("/admin/factures", async (_req, res) => {
  const rows = await db.select().from(facturesTable).orderBy(desc(facturesTable.createdAt));
  res.json(rows.map(serializeFacture));
});

router.get("/admin/factures/:id", async (req, res) => {
  const id = parseId(req.params.id);
  if (id === null) { res.status(400).json({ error: "Identifiant invalide." }); return; }
  const [row] = await db.select().from(facturesTable).where(eq(facturesTable.id, id));
  if (!row) {
    res.status(404).json({ error: "Facture introuvable." });
    return;
  }
  res.json(serializeFacture(row));
});

router.post("/admin/factures", async (req, res) => {
  const parsed = CreateFactureBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Données invalides.", details: parsed.error.message });
    return;
  }
  const d = parsed.data;
  const totalHt = d.lines.reduce((s, l) => s + l.quantity * l.unitPrice, 0);

  const created = await insertWithUniqueNumber("FAC", async (number) => {
    const [row] = await db.insert(facturesTable).values({
      number,
      clientName: d.clientName,
      clientEmail: d.clientEmail,
      clientPhone: d.clientPhone,
      clientAddress: d.clientAddress,
      subject: d.subject,
      lines: d.lines,
      totalHt: totalHt.toFixed(2),
      totalTtc: totalHt.toFixed(2),
      paymentMethod: d.paymentMethod,
      dueDays: d.dueDays ?? 30,
      notes: d.notes,
      devisId: d.devisId,
      status: "draft",
    }).returning();
    return row;
  });

  res.json(serializeFacture(created));
});

router.get("/admin/factures/:id/pdf", async (req, res) => {
  const id = parseId(req.params.id);
  if (id === null) { res.status(400).json({ error: "Identifiant invalide." }); return; }
  const [row] = await db.select().from(facturesTable).where(eq(facturesTable.id, id));
  if (!row) {
    res.status(404).json({ error: "Facture introuvable." });
    return;
  }
  const today = new Date(row.createdAt);
  const totalHt = Number(row.totalHt);
  const buffer = await generateDocPdf({
    type: "facture",
    number: row.number,
    date: fmtDateFr(today),
    dueDate: fmtDateFr(addDays(today, row.dueDays)),
    client: {
      name: row.clientName,
      email: row.clientEmail ?? undefined,
      phone: row.clientPhone ?? undefined,
      address: row.clientAddress ?? undefined,
    },
    subject: row.subject ?? undefined,
    lines: row.lines,
    totalHt,
    paymentMethod: row.paymentMethod ?? undefined,
    notes: row.notes ?? undefined,
  });
  res.setHeader("Content-Type", "application/pdf");
  res.setHeader("Content-Disposition", `inline; filename="Facture-${row.number}.pdf"`);
  res.send(buffer);
});

router.post("/admin/factures/:id/email", async (req, res) => {
  const id = parseId(req.params.id);
  if (id === null) { res.status(400).json({ error: "Identifiant invalide." }); return; }
  const [row] = await db.select().from(facturesTable).where(eq(facturesTable.id, id));
  if (!row) {
    res.status(404).json({ error: "Facture introuvable." });
    return;
  }
  const parsed = EmailFactureBody.safeParse(req.body ?? {});
  const to = parsed.success && parsed.data.to ? parsed.data.to : row.clientEmail;
  if (!to) {
    res.status(400).json({ error: "Adresse email manquante." });
    return;
  }
  const customMsg = parsed.success && parsed.data.message ? parsed.data.message : "";

  const today = new Date(row.createdAt);
  const totalHt = Number(row.totalHt);
  const buffer = await generateDocPdf({
    type: "facture",
    number: row.number,
    date: fmtDateFr(today),
    dueDate: fmtDateFr(addDays(today, row.dueDays)),
    client: {
      name: row.clientName,
      email: row.clientEmail ?? undefined,
      phone: row.clientPhone ?? undefined,
      address: row.clientAddress ?? undefined,
    },
    subject: row.subject ?? undefined,
    lines: row.lines,
    totalHt,
    paymentMethod: row.paymentMethod ?? undefined,
    notes: row.notes ?? undefined,
  });

  const transporter = createTransporter();
  const html = emailBase(`
    <h2 style="color: #0277BD; margin: 0 0 8px;">Bonjour ${row.clientName.split(" ")[0]},</h2>
    <p style="color: #374151; font-size: 14px; line-height: 1.7;">
      Veuillez trouver ci-joint votre <strong>facture n° ${row.number}</strong>${row.subject ? ` pour la prestation « ${row.subject} »` : ""}.
    </p>
    ${customMsg ? `<div style="background:#f8f9fa;border-left:4px solid #0277BD;padding:14px 18px;border-radius:8px;color:#374151;font-size:14px;line-height:1.6;margin:16px 0;">${customMsg.replace(/\n/g, "<br>")}</div>` : ""}
    <p style="color:#374151;font-size:14px;line-height:1.7;">
      Montant total : <strong>${totalHt.toFixed(2)} €</strong>.<br>
      Échéance : ${fmtDateFr(addDays(today, row.dueDays))}.
    </p>
    <p style="color:#374151;font-size:14px;">Merci pour votre confiance.<br><br>Cordialement,<br><strong>Babacar NDIAYE</strong><br>Rédacteur Mémoire</p>
  `);

  await sendEmail(transporter, {
    to,
    subject: `Votre facture n° ${row.number} — ${SITE_NAME}`,
    html,
    replyTo: COMPANY_EMAIL,
    attachments: [{ filename: `Facture-${row.number}.pdf`, content: buffer, contentType: "application/pdf" }],
  });

  await db.update(facturesTable).set({ status: "sent" }).where(eq(facturesTable.id, id));
  res.json({ success: true, message: "Facture envoyée." });
});

export default router;
