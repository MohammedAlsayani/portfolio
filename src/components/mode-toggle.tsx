"use client";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { MoonIcon, SunIcon } from "@radix-ui/react-icons";
import { useTheme } from "next-themes";

export function ModeToggle({ className, label }: { className?: string; label: string }) {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <Button
      type="button"
      variant="link"
      size="icon"
      aria-label={label}
      className={cn(className)}
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
    >
      {/* CSS-driven so the right icon shows before hydration: sun in dark mode, moon in light. */}
      <SunIcon aria-hidden="true" className="hidden h-full w-full dark:block" />
      <MoonIcon aria-hidden="true" className="h-full w-full dark:hidden" />
    </Button>
  );
}
