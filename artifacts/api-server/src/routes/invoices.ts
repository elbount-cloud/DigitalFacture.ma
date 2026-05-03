import { Router, type IRouter, type Request, type Response } from "express";
import { db, invoicesTable, invoiceItemsTable } from "@workspace/db";
import { eq, and, desc } from "drizzle-orm";

const router: IRouter = Router();

function requireAuth(req: Request, res: Response): boolean {
  if (!req.isAuthenticated()) {
    res.status(401).json({ error: "Unauthorized" });
    return false;
  }
  return true;
}

function generateInvoiceNumber(existingCount: number): string {
  const year = new Date().getFullYear();
  const num = String(existingCount + 1).padStart(4, "0");
  return `FAC-${year}-${num}`;
}

function calcTotals(items: { quantity: number; unitPriceHt: number; tvaRate: number }[]) {
  let totalHt = 0;
  let totalTva = 0;
  for (const item of items) {
    const ht = item.quantity * item.unitPriceHt;
    const tva = ht * (item.tvaRate / 100);
    totalHt += ht;
    totalTva += tva;
  }
  return {
    totalHt: totalHt.toFixed(2),
    totalTva: totalTva.toFixed(2),
    totalTtc: (totalHt + totalTva).toFixed(2),
  };
}

router.get("/invoices", async (req: Request, res: Response) => {
  if (!requireAuth(req, res)) return;
  const userId = req.user!.id;

  const invoices = await db
    .select()
    .from(invoicesTable)
    .where(eq(invoicesTable.userId, userId))
    .orderBy(desc(invoicesTable.createdAt));

  const items = await db
    .select()
    .from(invoiceItemsTable)
    .where(
      invoices.length > 0
        ? eq(invoiceItemsTable.invoiceId, invoicesTable.id)
        : eq(invoiceItemsTable.invoiceId, -1),
    );

  const invoicesWithItems = invoices.map((inv) => ({
    ...inv,
    items: items.filter((i) => i.invoiceId === inv.id),
  }));

  res.json({ invoices: invoicesWithItems });
});

router.post("/invoices", async (req: Request, res: Response) => {
  if (!requireAuth(req, res)) return;
  const userId = req.user!.id;

  const { clientName, clientEmail, clientAddress, clientIce, clientIf, issueDate, dueDate, notes, items } = req.body as {
    clientName: string;
    clientEmail?: string;
    clientAddress?: string;
    clientIce?: string;
    clientIf?: string;
    issueDate: string;
    dueDate?: string;
    notes?: string;
    items: { description: string; quantity: number; unitPriceHt: number; tvaRate: number }[];
  };

  if (!clientName || !issueDate || !items?.length) {
    res.status(400).json({ error: "Missing required fields" });
    return;
  }

  const existingCount = await db.$count(invoicesTable, eq(invoicesTable.userId, userId));
  const invoiceNumber = generateInvoiceNumber(existingCount);
  const totals = calcTotals(items);

  const [invoice] = await db
    .insert(invoicesTable)
    .values({
      userId,
      invoiceNumber,
      clientName,
      clientEmail: clientEmail ?? null,
      clientAddress: clientAddress ?? null,
      clientIce: clientIce ?? null,
      clientIf: clientIf ?? null,
      issueDate,
      dueDate: dueDate ?? null,
      notes: notes ?? null,
      ...totals,
    })
    .returning();

  const invoiceItems = await db
    .insert(invoiceItemsTable)
    .values(
      items.map((item) => {
        const ht = item.quantity * item.unitPriceHt;
        const ttc = ht * (1 + item.tvaRate / 100);
        return {
          invoiceId: invoice.id,
          description: item.description,
          quantity: String(item.quantity),
          unitPriceHt: String(item.unitPriceHt),
          tvaRate: String(item.tvaRate),
          totalHt: ht.toFixed(2),
          totalTtc: ttc.toFixed(2),
        };
      }),
    )
    .returning();

  res.status(201).json({ invoice: { ...invoice, items: invoiceItems } });
});

router.get("/invoices/:id", async (req: Request, res: Response) => {
  if (!requireAuth(req, res)) return;
  const userId = req.user!.id;
  const id = Number(req.params.id);

  const [invoice] = await db
    .select()
    .from(invoicesTable)
    .where(and(eq(invoicesTable.id, id), eq(invoicesTable.userId, userId)));

  if (!invoice) {
    res.status(404).json({ error: "Invoice not found" });
    return;
  }

  const items = await db
    .select()
    .from(invoiceItemsTable)
    .where(eq(invoiceItemsTable.invoiceId, id));

  res.json({ invoice: { ...invoice, items } });
});

router.put("/invoices/:id", async (req: Request, res: Response) => {
  if (!requireAuth(req, res)) return;
  const userId = req.user!.id;
  const id = Number(req.params.id);

  const [existing] = await db
    .select()
    .from(invoicesTable)
    .where(and(eq(invoicesTable.id, id), eq(invoicesTable.userId, userId)));

  if (!existing) {
    res.status(404).json({ error: "Invoice not found" });
    return;
  }

  const { clientName, clientEmail, clientAddress, clientIce, clientIf, status, issueDate, dueDate, notes, items } = req.body as {
    clientName?: string;
    clientEmail?: string;
    clientAddress?: string;
    clientIce?: string;
    clientIf?: string;
    status?: string;
    issueDate?: string;
    dueDate?: string;
    notes?: string;
    items?: { description: string; quantity: number; unitPriceHt: number; tvaRate: number }[];
  };

  const totals = items ? calcTotals(items) : {};

  const [updated] = await db
    .update(invoicesTable)
    .set({
      ...(clientName && { clientName }),
      ...(clientEmail !== undefined && { clientEmail }),
      ...(clientAddress !== undefined && { clientAddress }),
      ...(clientIce !== undefined && { clientIce }),
      ...(clientIf !== undefined && { clientIf }),
      ...(status && { status }),
      ...(issueDate && { issueDate }),
      ...(dueDate !== undefined && { dueDate }),
      ...(notes !== undefined && { notes }),
      ...totals,
    })
    .where(and(eq(invoicesTable.id, id), eq(invoicesTable.userId, userId)))
    .returning();

  let invoiceItems;
  if (items) {
    await db.delete(invoiceItemsTable).where(eq(invoiceItemsTable.invoiceId, id));
    invoiceItems = await db
      .insert(invoiceItemsTable)
      .values(
        items.map((item) => {
          const ht = item.quantity * item.unitPriceHt;
          const ttc = ht * (1 + item.tvaRate / 100);
          return {
            invoiceId: id,
            description: item.description,
            quantity: String(item.quantity),
            unitPriceHt: String(item.unitPriceHt),
            tvaRate: String(item.tvaRate),
            totalHt: ht.toFixed(2),
            totalTtc: ttc.toFixed(2),
          };
        }),
      )
      .returning();
  } else {
    invoiceItems = await db
      .select()
      .from(invoiceItemsTable)
      .where(eq(invoiceItemsTable.invoiceId, id));
  }

  res.json({ invoice: { ...updated, items: invoiceItems } });
});

router.delete("/invoices/:id", async (req: Request, res: Response) => {
  if (!requireAuth(req, res)) return;
  const userId = req.user!.id;
  const id = Number(req.params.id);

  const [deleted] = await db
    .delete(invoicesTable)
    .where(and(eq(invoicesTable.id, id), eq(invoicesTable.userId, userId)))
    .returning();

  if (!deleted) {
    res.status(404).json({ error: "Invoice not found" });
    return;
  }

  res.json({ success: true });
});

export default router;
