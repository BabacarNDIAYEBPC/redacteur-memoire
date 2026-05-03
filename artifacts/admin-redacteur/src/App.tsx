import { Switch, Route, Router as WouterRouter, useLocation } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useAdminMe } from "@workspace/api-client-react";
import { useEffect, type ReactNode } from "react";
import NotFound from "@/pages/not-found";
import { LoginPage } from "@/pages/Login";
import { AdminLayout } from "@/pages/Layout";
import { DashboardPage } from "@/pages/Dashboard";
import { DevisListPage, DevisNewPage, DevisDetailPage } from "@/pages/DevisPages";
import { FacturesListPage, FactureNewPage, FactureDetailPage } from "@/pages/FacturePages";
import { ContractsListPage, ContractNewPage, ContractDetailPage } from "@/pages/ContractPages";
import { MessagesListPage, MessageDetailPage } from "@/pages/MessagesPage";
import { Loader2 } from "lucide-react";

const queryClient = new QueryClient({
  defaultOptions: { queries: { retry: false, refetchOnWindowFocus: false } },
});

function AuthGate({ children }: { children: ReactNode }) {
  const [location, navigate] = useLocation();
  const { data, isLoading, isError } = useAdminMe();

  useEffect(() => {
    if (!isLoading && (isError || !data?.authenticated) && location !== "/login") {
      navigate("/login");
    }
    if (!isLoading && data?.authenticated && location === "/login") {
      navigate("/");
    }
  }, [isLoading, data, isError, location, navigate]);

  if (location === "/login") return <>{children}</>;

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <Loader2 className="h-6 w-6 animate-spin text-slate-400" />
      </div>
    );
  }

  if (!data?.authenticated) return null;

  return <AdminLayout>{children}</AdminLayout>;
}

function Routes() {
  return (
    <Switch>
      <Route path="/login"><LoginPage /></Route>
      <Route path="/"><DashboardPage /></Route>
      <Route path="/messages"><MessagesListPage /></Route>
      <Route path="/messages/:id">{(params) => <MessageDetailPage id={Number(params.id)} />}</Route>
      <Route path="/devis"><DevisListPage /></Route>
      <Route path="/devis/nouveau"><DevisNewPage /></Route>
      <Route path="/devis/:id">{(params) => <DevisDetailPage id={Number(params.id)} />}</Route>
      <Route path="/factures"><FacturesListPage /></Route>
      <Route path="/factures/nouveau"><FactureNewPage /></Route>
      <Route path="/factures/:id">{(params) => <FactureDetailPage id={Number(params.id)} />}</Route>
      <Route path="/contrats"><ContractsListPage /></Route>
      <Route path="/contrats/nouveau"><ContractNewPage /></Route>
      <Route path="/contrats/:id">{(params) => <ContractDetailPage id={Number(params.id)} />}</Route>
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <AuthGate>
            <Routes />
          </AuthGate>
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
