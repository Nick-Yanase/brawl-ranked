import { registerSW } from "virtual:pwa-register";
import { toast } from "sonner";

/** Deixa o app disponível sem internet e avisa quando há versão nova */
export function registerPwa() {
  const update = registerSW({
    onNeedRefresh() {
      toast("Nova versão disponível", {
        duration: Number.POSITIVE_INFINITY,
        action: { label: "Atualizar", onClick: () => update(true) },
      });
    },
  });
}
