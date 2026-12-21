import { LinkIcon } from "lucide-react";
import { Link } from "react-router";
import { Button } from "@/components/ui/button";
import { MessageCard } from "./message-card";

/** Link de email vencido, já usado ou incompleto */
export function InvalidLinkCard({ recovery }: { recovery: boolean }) {
  return (
    <MessageCard icon={LinkIcon} title="Link inválido">
      <p>
        Este link venceu ou já foi usado.{" "}
        {recovery
          ? "Peça outro para criar uma nova senha."
          : "Entre com seu email e senha: se ainda faltar confirmar o email, você pode pedir outro link."}
      </p>
      {!recovery && (
        <Button asChild>
          <Link to="/login">Entrar</Link>
        </Button>
      )}
      <Button asChild variant={recovery ? "default" : "ghost"}>
        <Link to="/forgot-password">{recovery ? "Pedir outro link" : "Esqueci minha senha"}</Link>
      </Button>
    </MessageCard>
  );
}
