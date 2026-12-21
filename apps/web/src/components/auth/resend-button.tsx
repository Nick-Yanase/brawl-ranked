import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";

/** O Supabase só aceita um novo email para o mesmo endereço depois de 1 minuto */
const WAIT_SECONDS = 60;

export function ResendButton({
  justSent,
  onResend,
}: {
  justSent: boolean;
  onResend: () => Promise<string | null>;
}) {
  const [wait, setWait] = useState(justSent ? WAIT_SECONDS : 0);
  const [sending, setSending] = useState(false);

  useEffect(() => {
    if (wait === 0) return;
    const timer = setTimeout(() => setWait(wait - 1), 1000);
    return () => clearTimeout(timer);
  }, [wait]);

  async function handleClick() {
    setSending(true);
    const error = await onResend();
    setSending(false);
    if (error) {
      toast.error(error);
      return;
    }
    toast.success("Email enviado");
    setWait(WAIT_SECONDS);
  }

  return (
    <Button variant="secondary" onClick={handleClick} disabled={sending || wait > 0}>
      {wait > 0 ? `Reenviar em ${wait}s` : "Reenviar email"}
    </Button>
  );
}
