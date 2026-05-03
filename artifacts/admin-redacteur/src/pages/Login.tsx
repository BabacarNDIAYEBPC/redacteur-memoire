import { useState } from "react";
import { useLocation } from "wouter";
import { useAdminLogin, getAdminMeQueryKey } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Lock, AlertCircle } from "lucide-react";

export function LoginPage() {
  const [, navigate] = useLocation();
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const qc = useQueryClient();

  const login = useAdminLogin({
    mutation: {
      onSuccess: async () => {
        await qc.invalidateQueries({ queryKey: getAdminMeQueryKey() });
        navigate("/");
      },
      onError: () => setError("Mot de passe incorrect."),
    },
  });

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    login.mutate({ data: { password } });
  }

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-gradient-to-br from-slate-50 via-sky-50 to-cyan-50 p-4">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-600 to-cyan-400 shadow-lg shadow-sky-500/30 mb-4">
            <Lock className="h-7 w-7 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-slate-900">Espace administrateur</h1>
          <p className="mt-1 text-sm text-slate-500">Rédacteur Mémoire — Babacar NDIAYE</p>
        </div>

        <Card className="border-slate-200 shadow-xl shadow-slate-200/40">
          <CardHeader>
            <CardTitle className="text-lg">Connexion</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={submit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="password">Mot de passe</Label>
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  autoFocus
                  required
                  data-testid="input-password"
                />
              </div>

              {error && (
                <div className="flex items-center gap-2 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
                  <AlertCircle className="h-4 w-4" /> {error}
                </div>
              )}

              <Button
                type="submit"
                className="w-full bg-gradient-to-r from-sky-600 to-cyan-500 hover:from-sky-700 hover:to-cyan-600"
                disabled={login.isPending || password.length === 0}
                data-testid="button-login"
              >
                {login.isPending ? "Connexion…" : "Se connecter"}
              </Button>
            </form>
          </CardContent>
        </Card>

        <p className="mt-6 text-center text-xs text-slate-400">
          Accès strictement personnel — toute connexion est journalisée.
        </p>
      </div>
    </div>
  );
}
