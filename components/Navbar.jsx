"use client";

import { useState } from "react";
import { Menu, Moon, Sun, Command } from "lucide-react";
import FullscreenMenu from "@/components/FullscreenMenu";
import { useTheme } from "@/components/ThemeContext";

export default function Navbar({ onOpenCommand }) {
  const [open, setOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  return (
    <>
      <header className="fixed left-0 right-0 top-0 z-40 px-4 py-4 sm:px-6 lg:px-10">
        <div className="mx-auto flex max-w-7xl items-center justify-between rounded-full glass-strong px-3 py-3">
          <a href="/" className="group flex items-center gap-3 pl-1">
            <div className="relative grid size-10 place-items-center overflow-hidden rounded-full invert-pill text-sm font-black">
              <span className="relative z-10">CX</span>
              <span className="absolute inset-0 translate-y-full bg-[var(--brand)] transition-transform duration-500 group-hover:translate-y-0" />
            </div>
            <div className="leading-none">
              <p className="text-sm font-bold tracking-tight">ChanxOS</p>
              <p className="hidden text-[10px] uppercase tracking-[0.28em] text-soft sm:block">Linux Reimagined</p>
            </div>
          </a>

          <div className="flex items-center gap-2">
            <button
              onClick={onOpenCommand}
              className="hidden h-11 items-center gap-2 rounded-full border border-[var(--line)] px-4 text-sm font-bold text-muted transition hover:bg-[var(--panel-strong)] md:inline-flex"
              aria-label="Open command palette"
            >
              <Command className="size-4" />
              <span className="text-soft">Ctrl K</span>
            </button>

            <button
              onClick={toggleTheme}
              className="inline-grid size-11 place-items-center rounded-full border border-[var(--line)] text-muted transition hover:bg-[var(--panel-strong)]"
              aria-label="Toggle dark or light mode"
              title="Toggle dark/light mode"
            >
              {theme === "dark" ? <Sun className="size-4" /> : <Moon className="size-4" />}
            </button>

            <button
              onClick={() => setOpen(true)}
              className="group inline-flex h-11 items-center gap-3 rounded-full invert-pill px-5 text-sm font-bold transition hover:scale-[0.98]"
              aria-label="Open navigation menu"
            >
              Menu
              <Menu className="size-4 transition group-hover:rotate-90" />
            </button>
          </div>
        </div>
      </header>

      <FullscreenMenu open={open} setOpen={setOpen} />
    </>
  );
}
