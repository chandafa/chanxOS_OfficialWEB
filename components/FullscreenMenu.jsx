"use client";

import { useLayoutEffect, useRef } from "react";
import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";
import gsap from "gsap";
import { githubUrl, navLinks, socials } from "@/lib/site-data";

export default function FullscreenMenu({ open, setOpen }) {
  const overlayRef = useRef(null);
  const linkRefs = useRef([]);

  useLayoutEffect(() => {
    if (!overlayRef.current || !open) return;

    gsap.fromTo(
      overlayRef.current,
      { clipPath: "inset(0 0 100% 0)" },
      { clipPath: "inset(0 0 0% 0)", duration: 0.86, ease: "power4.inOut" }
    );

    gsap.fromTo(
      linkRefs.current,
      { yPercent: 118, rotate: 4, opacity: 0 },
      { yPercent: 0, rotate: 0, opacity: 1, duration: 0.95, stagger: 0.055, delay: 0.22, ease: "power4.out" }
    );
  }, [open]);

  const closeMenu = () => {
    if (!overlayRef.current) return setOpen(false);
    gsap.to(overlayRef.current, {
      clipPath: "inset(0 0 100% 0)",
      duration: 0.68,
      ease: "power4.inOut",
      onComplete: () => setOpen(false),
    });
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          ref={overlayRef}
          initial={false}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-[#f6f8fc] text-[#07080c]"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(55,112,255,0.22),transparent_32%),radial-gradient(circle_at_82%_70%,rgba(0,0,0,0.08),transparent_30%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(7,8,12,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(7,8,12,0.05)_1px,transparent_1px)] bg-[size:72px_72px]" />

          <div className="relative flex h-full flex-col px-5 py-5 sm:px-8 lg:px-14">
            <div className="flex items-center justify-between">
              <a href="/" onClick={closeMenu} className="group flex items-center gap-3">
                <div className="grid size-11 place-items-center rounded-full bg-[#07080c] text-sm font-black text-white">CX</div>
                <span className="text-sm font-semibold tracking-tight">ChanxOS</span>
              </a>

              <button
                onClick={closeMenu}
                className="group inline-flex h-12 items-center gap-3 rounded-full border border-black/10 bg-white/[0.55] px-5 text-sm font-semibold backdrop-blur-xl transition hover:bg-white"
                aria-label="Close navigation menu"
              >
                Close
                <X className="size-4 transition group-hover:rotate-90" />
              </button>
            </div>

            <div className="grid flex-1 items-center gap-10 overflow-y-auto py-8 lg:grid-cols-[1fr_0.55fr]">
              <nav className="space-y-1">
                {navLinks.map((item, index) => (
                  <div key={item.label} className="overflow-hidden">
                    <a
                      ref={(el) => (linkRefs.current[index] = el)}
                      href={item.href}
                      onClick={closeMenu}
                      className="group relative block w-fit text-[16vw] font-black uppercase leading-[0.86] tracking-[-0.085em] text-[#07080c] sm:text-[11vw] lg:text-[5.8vw]"
                    >
                      <span className="absolute left-0 top-1/2 h-[0.085em] w-0 -translate-y-1/2 bg-[#07080c] transition-all duration-500 ease-out group-hover:w-full" />
                      <span className="inline-block transition-transform duration-500 ease-out group-hover:translate-x-5 group-hover:text-black/45">
                        {item.label}
                      </span>
                    </a>
                  </div>
                ))}
              </nav>

              <div className="grid gap-8 text-sm text-black/60 lg:self-end lg:pb-16">
                <div className="rounded-[2rem] border border-black/10 bg-white/[0.45] p-5 backdrop-blur-xl">
                  <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-black/35">Repository</p>
                  <a href={githubUrl} target="_blank" rel="noreferrer" className="break-all text-lg font-black tracking-tight text-black underline-offset-4 hover:underline">
                    github.com/chandafa/chanxOS
                  </a>
                </div>

                <div>
                  <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-black/35">Social & Contact</p>
                  <div className="flex flex-wrap gap-3">
                    {socials.map((item) => (
                      <a key={item.label} className="rounded-full border border-black/10 px-4 py-2 font-semibold text-black transition hover:bg-black hover:text-white" href={item.href} target={item.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
                        {item.label}
                      </a>
                    ))}
                  </div>
                </div>

                <p className="max-w-sm leading-relaxed">Fullscreen navigation with GSAP reveal, large typography, hover strike animation, and clean Awwwards-style composition.</p>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
