"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Command, Github } from "lucide-react";
import { githubUrl, navLinks } from "@/lib/site-data";

export default function CommandPalette({ open, setOpen }) {
  useEffect(() => {
    const onKeyDown = (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((current) => !current);
      }
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [setOpen]);

  const actions = [
    ...navLinks.slice(0, 8),
    { label: "Open GitHub", href: githubUrl, external: true, icon: Github },
  ];

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[60] grid place-items-start bg-black/[0.40] px-4 pt-28 backdrop-blur-sm sm:place-items-center sm:pt-0"
          onMouseDown={() => setOpen(false)}
        >
          <motion.div
            initial={{ y: 28, scale: 0.96, opacity: 0 }}
            animate={{ y: 0, scale: 1, opacity: 1 }}
            exit={{ y: 18, scale: 0.98, opacity: 0 }}
            transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
            onMouseDown={(event) => event.stopPropagation()}
            className="w-full max-w-2xl overflow-hidden rounded-[2rem] border border-white/[0.12] bg-[#080b11]/[0.92] text-white shadow-2xl shadow-black/[0.35] backdrop-blur-2xl"
          >
            <div className="flex items-center gap-3 border-b border-white/[0.10] px-5 py-4">
              <Command className="size-5 text-white/[0.50]" />
              <input
                autoFocus
                placeholder="Type a command..."
                className="w-full bg-transparent text-lg font-semibold outline-none placeholder:text-white/[0.30]"
              />
              <span className="rounded-full border border-white/[0.10] px-3 py-1 text-xs font-bold text-white/[0.40]">ESC</span>
            </div>

            <div className="max-h-[58vh] overflow-y-auto p-2 hide-scrollbar">
              {actions.map((action) => {
                const Icon = action.icon;
                return (
                  <a
                    key={action.label}
                    href={action.href}
                    target={action.external ? "_blank" : undefined}
                    rel={action.external ? "noreferrer" : undefined}
                    onClick={() => setOpen(false)}
                    className="group flex items-center justify-between rounded-3xl px-4 py-4 transition hover:bg-white/[0.08]"
                  >
                    <span className="flex items-center gap-3 text-sm font-bold">
                      {Icon ? <Icon className="size-4 text-white/[0.45]" /> : <span className="size-2 rounded-full bg-sky-200" />}
                      {action.label}
                    </span>
                    <ArrowUpRight className="size-4 text-white/[0.30] transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
                  </a>
                );
              })}
            </div>

            <div className="border-t border-white/[0.10] px-5 py-4 text-xs font-semibold uppercase tracking-[0.22em] text-white/[0.30]">
              ChanxOS command center · Ctrl K
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
