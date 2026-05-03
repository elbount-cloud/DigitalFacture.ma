import { Router, type IRouter, type Request, type Response } from "express";
import { db, dailyCheckinsTable } from "@workspace/db";
import { eq, and, desc } from "drizzle-orm";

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

router.get("/checkins", async (req: Request, res: Response) => {
  if (!requireAuth(req, res)) return;
  const userId = req.user!.id;

  const checkins = await db
    .select()
    .from(dailyCheckinsTable)
    .where(eq(dailyCheckinsTable.userId, userId))
    .orderBy(desc(dailyCheckinsTable.createdAt))
    .limit(30);

  res.json({ checkins });
});

router.get("/checkins/today", async (req: Request, res: Response) => {
  if (!requireAuth(req, res)) return;
  const userId = req.user!.id;
  const today = todayDate();

  const checkins = await db
    .select()
    .from(dailyCheckinsTable)
    .where(
      and(
        eq(dailyCheckinsTable.userId, userId),
        eq(dailyCheckinsTable.date, today),
      ),
    );

  res.json({ checkins });
});

router.post("/checkins", async (req: Request, res: Response) => {
  if (!requireAuth(req, res)) return;
  const userId = req.user!.id;

  const {
    date,
    type,
    mood,
    morningGoals,
    eveningReview,
    goalsCompleted,
    wins,
    blockers,
    tomorrowPriority,
  } = req.body as {
    date: string;
    type: "morning" | "evening";
    mood?: number;
    morningGoals?: string[];
    eveningReview?: string;
    goalsCompleted?: boolean[];
    wins?: string;
    blockers?: string;
    tomorrowPriority?: string;
  };

  if (!date || !type) {
    res.status(400).json({ error: "date and type are required" });
    return;
  }

  const [checkin] = await db
    .insert(dailyCheckinsTable)
    .values({
      userId,
      date,
      type,
      mood: mood ?? null,
      morningGoals: morningGoals ?? null,
      eveningReview: eveningReview ?? null,
      goalsCompleted: goalsCompleted ?? null,
      wins: wins ?? null,
      blockers: blockers ?? null,
      tomorrowPriority: tomorrowPriority ?? null,
    })
    .returning();

  res.status(201).json({ checkin });
});

export default router;
