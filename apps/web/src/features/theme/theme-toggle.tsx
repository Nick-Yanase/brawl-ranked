import { Monitor, Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { type Theme, useTheme } from "./theme-provider";

const next: Record<Theme, Theme> = { light: "dark", dark: "system", system: "light" };
const labels: Record<Theme, string> = {
  light: "Tema claro",
  dark: "Tema escuro",
  system: "Tema do sistema",
};

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const Icon = theme === "light" ? Sun : theme === "dark" ? Moon : Monitor;
  return (
    <Button
      variant="ghost"
      size="icon"
      aria-label={labels[theme]}
      title={labels[theme]}
      onClick={() => setTheme(next[theme])}
    >
      <Icon className="size-5" />
    </Button>
  );
}
