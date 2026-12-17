import { cn } from "cn";
import type * as React from "react";

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "h-11 w-full min-w-0 rounded-sm border-2 border-black bg-input px-3 py-1 text-base text-input-foreground shadow-[inset_0_3px_0_rgb(0_0_0/0.15)] outline-none placeholder:text-input-foreground/60 focus-visible:ring-3 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-60 aria-invalid:ring-3 aria-invalid:ring-destructive",
        className,
      )}
      {...props}
    />
  );
}

export { Input };
