const BASE = "/api";

async function apiFetch<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE}${path}`, {
    credentials: "include",
    headers: { "Content-Type": "application/json", ...init?.headers },
    ...init,
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: res.statusText }));
    throw new Error(err.error ?? res.statusText);
  }
  return res.json() as Promise<T>;
}

export interface InvoiceItem {
  id?: number;
  description: string;
  quantity: string | number;
  unitPriceHt: string | number;
  tvaRate: string | number;
  totalHt: string | number;
  totalTtc: string | number;
}

export interface Invoice {
  id: number;
  invoiceNumber: string;
  clientName: string;
  clientEmail?: string | null;
  clientAddress?: string | null;
  clientIce?: string | null;
  clientIf?: string | null;
  status: "draft" | "sent" | "paid" | "cancelled";
  issueDate: string;
  dueDate?: string | null;
  notes?: string | null;
  totalHt: string;
  totalTva: string;
  totalTtc: string;
  createdAt: string;
  items: InvoiceItem[];
}

export interface DailyTracker {
  id: number;
  date: string;
  revenueCollected?: string | null;
  invoicesSent?: number | null;
  clientsCalled?: number | null;
  tasksCompleted?: number | null;
  hoursWorked?: string | null;
  notes?: string | null;
}

export interface DailyCheckin {
  id: number;
  date: string;
  type: "morning" | "evening";
  mood?: number | null;
  morningGoals?: string[] | null;
  eveningReview?: string | null;
  goalsCompleted?: boolean[] | null;
  wins?: string | null;
  blockers?: string | null;
  tomorrowPriority?: string | null;
  createdAt: string;
}

export const invoicesApi = {
  list: () => apiFetch<{ invoices: Invoice[] }>("/invoices"),
  get: (id: number) => apiFetch<{ invoice: Invoice }>(`/invoices/${id}`),
  create: (body: Omit<Invoice, "id" | "invoiceNumber" | "totalHt" | "totalTva" | "totalTtc" | "createdAt"> & { items: { description: string; quantity: number; unitPriceHt: number; tvaRate: number }[] }) =>
    apiFetch<{ invoice: Invoice }>("/invoices", { method: "POST", body: JSON.stringify(body) }),
  update: (id: number, body: Record<string, unknown>) =>
    apiFetch<{ invoice: Invoice }>(`/invoices/${id}`, { method: "PUT", body: JSON.stringify(body) }),
  delete: (id: number) =>
    apiFetch<{ success: boolean }>(`/invoices/${id}`, { method: "DELETE" }),
};

export const trackersApi = {
  list: () => apiFetch<{ trackers: DailyTracker[] }>("/trackers"),
  today: () => apiFetch<{ tracker: DailyTracker | null }>("/trackers/today"),
  upsert: (body: Partial<DailyTracker> & { date: string }) =>
    apiFetch<{ tracker: DailyTracker }>("/trackers", { method: "POST", body: JSON.stringify(body) }),
};

export const checkinsApi = {
  list: () => apiFetch<{ checkins: DailyCheckin[] }>("/checkins"),
  today: () => apiFetch<{ checkins: DailyCheckin[] }>("/checkins/today"),
  create: (body: Omit<DailyCheckin, "id" | "createdAt">) =>
    apiFetch<{ checkin: DailyCheckin }>("/checkins", { method: "POST", body: JSON.stringify(body) }),
};
