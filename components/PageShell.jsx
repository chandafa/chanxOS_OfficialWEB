"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import CommandPalette from "@/components/CommandPalette";
import AmbientCanvas from "@/components/AmbientCanvas";
import CursorHalo from "@/components/CursorHalo";
import LenisProvider from "@/components/LenisProvider";
import { ThemeProvider } from "@/components/ThemeContext";

export default function PageShell({ children }) {
  const [commandOpen, setCommandOpen] = useState(false);

  return (
    <ThemeProvider>
      <LenisProvider />
      <div className="site-shell noise relative min-h-screen overflow-hidden">
        <AmbientCanvas />
        <CursorHalo />
        <Navbar onOpenCommand={() => setCommandOpen(true)} />
        <CommandPalette open={commandOpen} setOpen={setCommandOpen} />
        <div className="relative z-10">{children}</div>
      </div>
    </ThemeProvider>
  );
}
