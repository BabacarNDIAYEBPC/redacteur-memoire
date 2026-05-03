import { pgTable, serial, text, integer, numeric, timestamp, jsonb } from "drizzle-orm/pg-core";

export const clients = pgTable("clients", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email"),
  phone: text("phone"),
  address: text("address"),
  company: text("company"),
  notes: text("notes"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const devis = pgTable("devis", {
  id: serial("id").primaryKey(),
  number: text("number").notNull().unique(),
  clientName: text("client_name").notNull(),
  clientEmail: text("client_email"),
  clientPhone: text("client_phone"),
  clientAddress: text("client_address"),
  subject: text("subject"),
  lines: jsonb("lines").$type<Array<{ description: string; quantity: number; unitPrice: number }>>().notNull(),
  totalHt: numeric("total_ht", { precision: 12, scale: 2 }).notNull(),
  totalTtc: numeric("total_ttc", { precision: 12, scale: 2 }).notNull(),
  depositPercent: numeric("deposit_percent", { precision: 5, scale: 2 }).notNull().default("30"),
  depositAmount: numeric("deposit_amount", { precision: 12, scale: 2 }).notNull(),
  validityDays: integer("validity_days").notNull().default(30),
  notes: text("notes"),
  status: text("status").notNull().default("draft"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const factures = pgTable("factures", {
  id: serial("id").primaryKey(),
  number: text("number").notNull().unique(),
  clientName: text("client_name").notNull(),
  clientEmail: text("client_email"),
  clientPhone: text("client_phone"),
  clientAddress: text("client_address"),
  subject: text("subject"),
  lines: jsonb("lines").$type<Array<{ description: string; quantity: number; unitPrice: number }>>().notNull(),
  totalHt: numeric("total_ht", { precision: 12, scale: 2 }).notNull(),
  totalTtc: numeric("total_ttc", { precision: 12, scale: 2 }).notNull(),
  paymentMethod: text("payment_method"),
  dueDays: integer("due_days").notNull().default(30),
  notes: text("notes"),
  devisId: integer("devis_id"),
  status: text("status").notNull().default("draft"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const contactMessages = pgTable("contact_messages", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  phone: text("phone"),
  service: text("service"),
  message: text("message").notNull(),
  wantsCallback: text("wants_callback").notNull().default("false"),
  status: text("status").notNull().default("new"),
  devisId: integer("devis_id"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const contracts = pgTable("contracts", {
  id: serial("id").primaryKey(),
  templateId: text("template_id").notNull(),
  title: text("title").notNull(),
  clientName: text("client_name").notNull(),
  clientEmail: text("client_email"),
  clientAddress: text("client_address"),
  content: text("content").notNull(),
  prompt: text("prompt"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});
