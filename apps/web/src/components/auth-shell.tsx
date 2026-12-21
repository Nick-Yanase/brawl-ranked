import type { ReactNode } from "react";
import { Brand } from "./brand";
import { FanNotice } from "./fan-notice";

/** Moldura das telas antes do app: login, cadastro e conexão da conta */
export function AuthShell({ children }: { children: ReactNode }) {
  return (
    <main className="grid min-h-dvh place-content-center justify-items-center gap-6 p-4">
      <Brand size="lg" />
      <div className="w-full max-w-sm min-w-[min(24rem,calc(100vw-2rem))]">{children}</div>
      <FanNotice className="max-w-sm" />
    </main>
  );
}
