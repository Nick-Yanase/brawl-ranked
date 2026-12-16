import { profileInputSchema } from "@brawl/shared";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { type FormEvent, useState } from "react";
import { useNavigate } from "react-router";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { signOut } from "@/features/auth/sign-out";
import { keys } from "@/features/data/queries";
import { ApiError, api } from "@/lib/api";

export function OnboardingPage() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [error, setError] = useState<string | null>(null);

  const createProfile = useMutation({
    mutationFn: api.createProfile,
    onSuccess: (profile) => {
      queryClient.setQueryData(keys.profile, profile);
      queryClient.invalidateQueries({ queryKey: keys.myStats });
      navigate("/", { replace: true });
    },
    onError: async (err) => {
      // O perfil já foi criado (em outra aba, por exemplo): busca o existente e segue para o app
      if (err instanceof ApiError && err.code === "PROFILE_EXISTS") {
        await queryClient.invalidateQueries({ queryKey: keys.profile });
        navigate("/", { replace: true });
        return;
      }
      setError(err.message);
    },
  });

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    // Mesmo schema da API: valida e normaliza a tag antes de enviar
    const parsed = profileInputSchema.safeParse({
      name: form.get("name"),
      playerTag: form.get("playerTag"),
    });
    if (!parsed.success) return setError(parsed.error.issues[0]?.message ?? "Dados inválidos");
    setError(null);
    createProfile.mutate(parsed.data);
  }

  return (
    <main className="grid min-h-dvh place-items-center p-4">
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle>Conecte sua conta do Brawl Stars</CardTitle>
          <CardDescription>
            A tag fica no seu perfil dentro do jogo, abaixo do nome.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="grid gap-4">
            <div className="grid gap-2">
              <Label htmlFor="name">Seu nome</Label>
              <Input id="name" name="name" required />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="playerTag">Tag do jogador</Label>
              <Input
                id="playerTag"
                name="playerTag"
                placeholder="#2PP0Q8RY"
                autoCapitalize="characters"
                required
              />
            </div>
            {error && <p className="text-sm text-destructive">{error}</p>}
            <Button type="submit" disabled={createProfile.isPending}>
              {createProfile.isPending ? "Importando suas partidas…" : "Continuar"}
            </Button>
            <Button type="button" variant="ghost" onClick={() => signOut()}>
              Sair
            </Button>
          </form>
        </CardContent>
      </Card>
    </main>
  );
}
