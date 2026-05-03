import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import LandingPage from "@/pages/Landing";
import DashboardPage from "@/pages/Dashboard";
import DailyTrackerPage from "@/pages/DailyTracker";
import DailyCheckinPage from "@/pages/DailyCheckin";
import InvoicesPage from "@/pages/Invoices";
import InvoiceCreatorPage from "@/pages/InvoiceCreator";

const queryClient = new QueryClient({
  defaultOptions: { queries: { retry: 1, staleTime: 30_000 } },
});

function Spinner() {
  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "var(--bg)" }}>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "16px" }}>
        <div style={{ width: 32, height: 32, border: "2px solid var(--border-strong)", borderTopColor: "var(--brand-gold)", borderRadius: "50%", animation: "spin 1s linear infinite" }} />
        <p style={{ color: "var(--text-3)", fontFamily: "var(--sans)", fontSize: "12px", letterSpacing: "0.08em", textTransform: "uppercase" }}>Chargement…</p>
      </div>
    </div>
  );
}

function useAuth() {
  const [state, setState] = React.useState<{ loading: boolean; user: Record<string,unknown> | null }>({ loading: true, user: null });
  React.useEffect(() => {
    fetch("/api/auth/user", { credentials: "include" })
      .then(r => r.ok ? r.json() : null)
      .then(data => setState({ loading: false, user: data?.user ?? null }))
      .catch(() => setState({ loading: false, user: null }));
  }, []);
  return state;
}

function AuthGuard({ children }: { children: React.ReactNode }) {
  const { loading, user } = useAuth();
  if (loading) return <Spinner />;
  if (!user) {
    window.location.href = "/api/login";
    return <Spinner />;
  }
  return <>{children}</>;
}

import React from "react";

function AppRouter() {
  return (
    <Switch>
      <Route path="/" component={LandingPage} />
      <Route path="/dashboard">
        <AuthGuard><DashboardPage /></AuthGuard>
      </Route>
      <Route path="/tracker">
        <AuthGuard><DailyTrackerPage /></AuthGuard>
      </Route>
      <Route path="/checkin">
        <AuthGuard><DailyCheckinPage /></AuthGuard>
      </Route>
      <Route path="/invoices">
        <AuthGuard><InvoicesPage /></AuthGuard>
      </Route>
      <Route path="/invoices/new">
        <AuthGuard><InvoiceCreatorPage /></AuthGuard>
      </Route>
      <Route path="/invoices/:id/edit">
        {(params: { id: string }) => <AuthGuard><InvoiceCreatorPage editId={Number(params.id)} /></AuthGuard>}
      </Route>
    </Switch>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <WouterRouter base={import.meta.env.BASE_URL?.replace(/\/$/, "") || ""}>
        <AppRouter />
      </WouterRouter>
    </QueryClientProvider>
  );
}
