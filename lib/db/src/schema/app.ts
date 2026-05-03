import {
  pgTable,
  serial,
  text,
  varchar,
  timestamp,
  numeric,
  integer,
  jsonb,
  date,
  unique,
} from "drizzle-orm/pg-core";
import { usersTable } from "./auth";

export const invoicesTable = pgTable("invoices", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id")
    .notNull()
    .references(() => usersTable.id),
  invoiceNumber: varchar("invoice_number").notNull(),
  clientName: varchar("client_name").notNull(),
  clientEmail: varchar("client_email"),
  clientAddress: text("client_address"),
  clientIce: varchar("client_ice"),
  clientIf: varchar("client_if"),
  status: varchar("status").notNull().default("draft"),
  issueDate: date("issue_date").notNull(),
  dueDate: date("due_date"),
  notes: text("notes"),
  totalHt: numeric("total_ht", { precision: 12, scale: 2 }).notNull().default("0"),
  totalTva: numeric("total_tva", { precision: 12, scale: 2 }).notNull().default("0"),
  totalTtc: numeric("total_ttc", { precision: 12, scale: 2 }).notNull().default("0"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .notNull()
    .defaultNow()
    .$onUpdate(() => new Date()),
});

export const invoiceItemsTable = pgTable("invoice_items", {
  id: serial("id").primaryKey(),
  invoiceId: integer("invoice_id")
    .notNull()
    .references(() => invoicesTable.id, { onDelete: "cascade" }),
  description: text("description").notNull(),
  quantity: numeric("quantity", { precision: 10, scale: 2 }).notNull().default("1"),
  unitPriceHt: numeric("unit_price_ht", { precision: 12, scale: 2 }).notNull(),
  tvaRate: numeric("tva_rate", { precision: 5, scale: 2 }).notNull().default("20"),
  totalHt: numeric("total_ht", { precision: 12, scale: 2 }).notNull(),
  totalTtc: numeric("total_ttc", { precision: 12, scale: 2 }).notNull(),
});

export const dailyTrackersTable = pgTable(
  "daily_trackers",
  {
    id: serial("id").primaryKey(),
    userId: varchar("user_id")
      .notNull()
      .references(() => usersTable.id),
    date: date("date").notNull(),
    revenueCollected: numeric("revenue_collected", { precision: 12, scale: 2 }).default("0"),
    invoicesSent: integer("invoices_sent").default(0),
    clientsCalled: integer("clients_called").default(0),
    tasksCompleted: integer("tasks_completed").default(0),
    hoursWorked: numeric("hours_worked", { precision: 4, scale: 1 }).default("0"),
    notes: text("notes"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow()
      .$onUpdate(() => new Date()),
  },
  (t) => [unique("daily_trackers_user_date").on(t.userId, t.date)],
);

export const dailyCheckinsTable = pgTable("daily_checkins", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id")
    .notNull()
    .references(() => usersTable.id),
  date: date("date").notNull(),
  type: varchar("type").notNull(),
  mood: integer("mood"),
  morningGoals: jsonb("morning_goals").$type<string[]>(),
  eveningReview: text("evening_review"),
  goalsCompleted: jsonb("goals_completed").$type<boolean[]>(),
  wins: text("wins"),
  blockers: text("blockers"),
  tomorrowPriority: text("tomorrow_priority"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export type Invoice = typeof invoicesTable.$inferSelect;
export type InvoiceItem = typeof invoiceItemsTable.$inferSelect;
export type DailyTracker = typeof dailyTrackersTable.$inferSelect;
export type DailyCheckin = typeof dailyCheckinsTable.$inferSelect;
