import { RefreshCw } from "lucide-react";
import type { ReactNode } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ThemeToggle } from "@/features/theme/theme-toggle";

const buttons = [
  { variant: "default", label: "Principal" },
  { variant: "secondary", label: "Secundário" },
  { variant: "success", label: "Confirmar" },
  { variant: "outline", label: "Neutro" },
  { variant: "destructive", label: "Perigo" },
  { variant: "ghost", label: "Discreto" },
  { variant: "link", label: "Link" },
] as const;

/** Vitrine dos componentes, disponível só em desenvolvimento */
export function UiPreviewPage() {
  return (
    <main className="mx-auto grid max-w-3xl gap-8 p-4 pb-12">
      <header className="flex items-center justify-between">
        <h1 className="game-text text-3xl uppercase">Componentes</h1>
        <ThemeToggle />
      </header>

      <Section title="Textos">
        <p className="game-text text-4xl uppercase">Vitória! Seleção nº 1</p>
        <p>Texto comum: seu desempenho nas partidas ranqueadas, mapa por mapa.</p>
        <p className="text-sm text-muted-foreground">Texto de apoio: atualizado há 5 minutos.</p>
        <p className="text-sm text-destructive">Mensagem de erro fora de um card.</p>
      </Section>

      <Section title="Botões">
        <div className="flex flex-wrap items-center gap-4">
          {buttons.map(({ variant, label }) => (
            <Button key={variant} variant={variant}>
              {label}
            </Button>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <Button size="lg">Jogar</Button>
          <Button size="sm">Pequeno</Button>
          <Button disabled>Desabilitado</Button>
          <Button variant="outline" size="icon" aria-label="Sincronizar">
            <RefreshCw />
          </Button>
          <Button variant="secondary" onClick={() => toast.success("3 partidas novas")}>
            Ver aviso
          </Button>
        </div>
      </Section>

      <Section title="Cards e campos">
        <div className="grid gap-4 sm:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Com campos</CardTitle>
              <CardDescription>Descrição no cabeçalho.</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4">
              <div className="grid gap-2">
                <Label htmlFor="preview-tag">Tag do jogador</Label>
                <Input id="preview-tag" placeholder="#2PP0Q8RY" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="preview-invalid">Campo com erro</Label>
                <Input id="preview-invalid" defaultValue="xyz!" aria-invalid />
                <p className="text-sm text-destructive">Tag inválida</p>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="preview-disabled">Campo desabilitado</Label>
                <Input id="preview-disabled" defaultValue="Bloqueado" disabled />
              </div>
              <Button>Continuar</Button>
              <Button variant="ghost">Sair</Button>
            </CardContent>
          </Card>
          <Card className="self-start">
            <CardHeader>
              <CardTitle>Com rodapé</CardTitle>
            </CardHeader>
            <CardContent>
              <p>Texto comum dentro do card.</p>
              <p className="text-muted-foreground">Texto de apoio dentro do card.</p>
            </CardContent>
            <CardFooter>Rodapé do card</CardFooter>
          </Card>
        </div>
      </Section>

      <Section title="Abas">
        <Tabs defaultValue="maps">
          <TabsList>
            <TabsTrigger value="maps">Mapas</TabsTrigger>
            <TabsTrigger value="brawlers">Brawlers</TabsTrigger>
            <TabsTrigger value="draft">Draft</TabsTrigger>
          </TabsList>
          <TabsContent value="maps">Conteúdo de mapas</TabsContent>
          <TabsContent value="brawlers">Conteúdo de brawlers</TabsContent>
          <TabsContent value="draft">Conteúdo do draft</TabsContent>
        </Tabs>
      </Section>
    </main>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="grid gap-4">
      <h2 className="game-text text-xl uppercase">{title}</h2>
      {children}
    </section>
  );
}
