import { Router, type IRouter, type Request, type Response } from "express";
import { db, dailyTrackersTable } from "@workspace/db";
import { eq, and, desc, sql } from "drizzle-orm";

const router: IRouter = Router();

function requireAuth(req: Request, res: Response): boolean {
  if (!req.isAuthenticated()) {
    res.status(401).json({ error: "Unauthorized" });
    return false;
  }
  return true;
}

function todayDate(): string {
  return new Date().toISOString().split("T")[0];
}

router.get("/trackers", async (req: Request, res: Response) => {
  if (!requireAuth(req, res)) return;
  const userId = req.user!.id;

  const trackers = await db
    .select()
    .from(dailyTrackersTable)
    .where(eq(dailyTrackersTable.userId, userId))
    .orderBy(desc(dailyTrackersTable.date))
    .limit(30);

  res.json({ trackers });
});

router.get("/trackers/today", async (req: Request, res: Response) => {
  if (!requireAuth(req, res)) return;
  const userId = req.user!.id;
  const today = todayDate();

  const [tracker] = await db
    .select()
    .from(dailyTrackersTable)
    .where(
      and(
        eq(dailyTrackersTable.userId, userId),
        eq(dailyTrackersTable.date, today),
      ),
    );

  res.json({ tracker: tracker ?? null });
});

router.post("/trackers", async (req: Request, res: Response) => {
  if (!requireAuth(req, res)) return;
  const userId = req.user!.id;

  const { date, revenueCollected, invoicesSent, clientsCalled, tasksCompleted, hoursWorked, notes } = req.body as {
    date: string;
    revenueCollected?: number;
    invoicesSent?: number;
    clientsCalled?: number;
    tasksCompleted?: number;
    hoursWorked?: number;
    notes?: string;
  };

  if (!date) {
    res.status(400).json({ error: "date is required" });
    return;
  }

  const [tracker] = await db
    .insert(dailyTrackersTable)
    .values({
      userId,
      date,
      revenueCollected: revenueCollected != null ? String(revenueCollected) : null,
      invoicesSent: invoicesSent ?? null,
      clientsCalled: clientsCalled ?? null,
      tasksCompleted: tasksCompleted ?? null,
      hoursWorked: hoursWorked != null ? String(hoursWorked) : null,
      notes: notes ?? null,
    })
    .onConflictDoUpdate({
      target: [dailyTrackersTable.userId, dailyTrackersTable.date],
      set: {
        revenueCollected: sql`EXCLUDED.revenue_collected`,
        invoicesSent: sql`EXCLUDED.invoices_sent`,
        clientsCalled: sql`EXCLUDED.clients_called`,
        tasksCompleted: sql`EXCLUDED.tasks_completed`,
        hoursWorked: sql`EXCLUDED.hours_worked`,
        notes: sql`EXCLUDED.notes`,
        updatedAt: new Date(),
      },
    })
    .returning();

  res.json({ tracker });
});

export default router;
