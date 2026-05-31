"use client";

import { motion } from "motion/react";
import { ArrowRight, ArrowUpRight, Github, Mail, Sparkles, Terminal } from "lucide-react";
import PageShell from "@/components/PageShell";
import WireSphere from "@/components/WireSphere";
import TiltCard from "@/components/TiltCard";
import SectionLabel from "@/components/SectionLabel";
import SplitText from "@/components/SplitText";
import BootSequence from "@/components/BootSequence";
import Footer from "@/components/Footer";
import { architecture, features, githubUrl, roadmap } from "@/lib/site-data";

function SystemStatusCard() {
  return (
    <TiltCard className="group overflow-hidden rounded-[2.2rem] glass-strong p-3 shadow-glow">
      <div className="relative rounded-[1.65rem] border border-[var(--line)] bg-[#0a0f18]/[0.88] p-4 text-white">
        <div className="mb-5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="size-3 rounded-full bg-white/[0.20]" />
            <span className="size-3 rounded-full bg-white/[0.20]" />
            <span className="size-3 rounded-full bg-white/[0.20]" />
          </div>
          <div className="flex items-center gap-2">
            <span className="rounded-full bg-sky-200/[0.10] px-3 py-1 text-[10px] font-black uppercase tracking-[0.18em] text-sky-100">tilt.js</span>
            <span className="rounded-full bg-emerald-300/[0.10] px-3 py-1 text-xs font-bold text-emerald-200">running</span>
          </div>
        </div>

        <div className="grid gap-3">
          <div className="rounded-3xl bg-white/[0.06] p-5">
            <div className="mb-5 flex items-center justify-between gap-3">
              <div>
                <p className="text-xs uppercase tracking-[0.25em] text-white/[0.35]">system status</p>
                <h3 className="mt-2 text-xl font-black tracking-tight">dashboard.js</h3>
              </div>
              <div className="grid size-11 place-items-center rounded-2xl bg-white text-[#07080c]">
                <Terminal className="size-5" />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 text-center">
              {[
                ["CPU", "18%"],
                ["RAM", "2.1GB"],
                ["APPS", "12"],
              ].map(([label, value]) => (
                <div key={label} className="rounded-2xl bg-black/[0.25] p-4">
                  <p className="text-2xl font-black tracking-tight">{value}</p>
                  <p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-white/[0.35]">{label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {["Docker-ready apps", "Storage manager", "Network tools", "ISO build lab"].map((item) => (
              <div key={item} className="rounded-3xl border border-white/[0.12] bg-white/[0.045] p-4 text-sm font-semibold text-white/[0.70]">
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    </TiltCard>
  );
}

function Hero() {
  return (
    <section className="relative isolate flex min-h-screen items-center px-5 pb-16 pt-32 sm:px-8 lg:px-10">
      <WireSphere />
      <div className="relative z-10 mx-auto grid w-full max-w-7xl gap-12 lg:grid-cols-[0.95fr_0.82fr] lg:items-end">
        <div>
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="mb-6 inline-flex items-center gap-3 rounded-full border border-[var(--line)] bg-[var(--panel)] px-4 py-2 text-sm text-muted backdrop-blur-xl"
          >
            <span className="relative flex size-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--brand)] opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-[var(--brand)]" />
            </span>
            Early Linux-based OS experiment
          </motion.div>

          <h1 className="hero-title max-w-5xl text-[18vw] font-black sm:text-[13vw] lg:text-[7.7vw]">
            <span className="hero-word block">
              <SplitText delay={0.08}>Chanx</SplitText>
            </span>
            <span className="hero-word block text-muted">
              <SplitText delay={0.18}>OS</SplitText>
            </span>
          </h1>

          <motion.p
            initial={{ y: 24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.58, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 max-w-2xl text-balance text-lg leading-relaxed text-muted sm:text-xl"
          >
            A minimalist Linux-based operating system concept for makers, developers, and self-hosters — designed with a calm web dashboard, clean system flows, and a sharp developer experience.
          </motion.p>

          <motion.div
            initial={{ y: 24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.72, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10 flex flex-col gap-3 sm:flex-row"
          >
            <a href={githubUrl} target="_blank" rel="noreferrer" className="group inline-flex items-center justify-center gap-3 rounded-full invert-pill px-7 py-4 text-sm font-extrabold transition hover:scale-[0.985]">
              <Github className="size-4" />
              View GitHub
              <ArrowUpRight className="size-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
            <a href="#features" className="inline-flex items-center justify-center rounded-full border border-[var(--line-strong)] bg-[var(--panel)] px-7 py-4 text-sm font-bold text-muted backdrop-blur-xl transition hover:bg-[var(--panel-strong)]">
              Explore the system
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ y: 40, opacity: 0, scale: 0.96 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <SystemStatusCard />
        </motion.div>
      </div>
    </section>
  );
}

function Vision() {
  return (
    <section id="vision" className="relative z-10 px-5 py-24 sm:px-8 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <SectionLabel>Vision</SectionLabel>
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <h2 className="text-balance text-5xl font-black leading-[0.92] tracking-[-0.055em] sm:text-7xl lg:text-8xl">
            An operating system that feels less like setup, more like flow.
          </h2>
          <div className="space-y-6">
            <p className="max-w-2xl text-lg leading-relaxed text-muted">
              ChanxOS is shaped as a practical Linux distribution experiment: easy to test in a virtual machine, friendly for Docker-based services, and clean enough to become a personal server dashboard or developer playground.
            </p>
            <div className="grid grid-cols-3 gap-3 text-center">
              {[["0", "bloat goal"], ["4", "core layers"], ["∞", "experiments"]].map(([value, label]) => (
                <div key={label} className="rounded-[1.5rem] glass p-5">
                  <p className="text-3xl font-black tracking-[-0.05em]">{value}</p>
                  <p className="mt-1 text-xs font-bold uppercase tracking-[0.18em] text-soft">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Features() {
  return (
    <section id="features" className="relative z-10 px-5 py-20 sm:px-8 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <SectionLabel>Features</SectionLabel>
        <div className="mb-10 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <h2 className="max-w-3xl text-5xl font-black leading-[0.92] tracking-[-0.055em] sm:text-7xl">Not just a landing page. A system personality.</h2>
          <p className="max-w-md text-muted">Interactive features are built directly into the website: theme switching, command palette, 3D card tilt, canvas ambience, and WebGL motion.</p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.article
                key={feature.title}
                initial={{ y: 30, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.65, delay: index * 0.04, ease: [0.16, 1, 0.3, 1] }}
                className="group min-h-72 rounded-[2rem] glass p-6 transition duration-500 hover:-translate-y-2 hover:bg-[var(--panel-strong)]"
              >
                <div className="mb-12 grid size-12 place-items-center rounded-2xl invert-pill transition duration-500 group-hover:rotate-6 group-hover:scale-110">
                  <Icon className="size-5" />
                </div>
                <h3 className="text-2xl font-black tracking-tight">{feature.title}</h3>
                <p className="mt-4 leading-relaxed text-muted">{feature.desc}</p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Architecture() {
  return (
    <section id="architecture" className="relative z-10 px-5 py-24 sm:px-8 lg:px-10">
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <div>
          <SectionLabel>Architecture</SectionLabel>
          <h2 className="text-5xl font-black leading-[0.92] tracking-[-0.055em] sm:text-7xl">Clean layers. Clear control.</h2>
        </div>

        <div className="space-y-3">
          {architecture.map(([num, title, desc]) => (
            <motion.div
              key={num}
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="group grid gap-4 rounded-[2rem] glass p-5 sm:grid-cols-[5rem_1fr]"
            >
              <div className="text-4xl font-black tracking-[-0.06em] text-soft group-hover:text-[var(--brand)]">{num}</div>
              <div>
                <h3 className="text-2xl font-black tracking-tight">{title}</h3>
                <p className="mt-2 text-muted">{desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="relative z-10 px-5 py-24 sm:px-8 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <SectionLabel>Unique experience</SectionLabel>
        <div className="grid gap-5 lg:grid-cols-[1fr_0.88fr]">
          <div className="rounded-[2.4rem] glass-strong p-6 sm:p-8 lg:p-10">
            <div className="mb-14 flex items-center justify-between gap-4">
              <h2 className="max-w-3xl text-5xl font-black leading-[0.92] tracking-[-0.055em] sm:text-7xl">Command-driven. Visual-first.</h2>
              <Sparkles className="hidden size-10 text-[var(--brand)] sm:block" />
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              {[
                ["Ctrl K", "Open the ChanxOS command palette from anywhere."],
                ["Theme", "Switch between dark and light mode from the navbar."],
                ["3D UI", "The dashboard card reacts like a tilt.js interface."],
              ].map(([title, desc]) => (
                <div key={title} className="rounded-[1.5rem] border border-[var(--line)] bg-[var(--panel)] p-5">
                  <p className="text-2xl font-black tracking-tight">{title}</p>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{desc}</p>
                </div>
              ))}
            </div>
          </div>

          <BootSequence />
        </div>
      </div>
    </section>
  );
}

function RoadmapPreview() {
  return (
    <section className="relative z-10 px-5 py-24 sm:px-8 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <SectionLabel>Roadmap</SectionLabel>
        <div className="grid gap-5 lg:grid-cols-4">
          {roadmap.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ y: 24, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-[2rem] glass p-6"
            >
              <p className="text-xs font-black uppercase tracking-[0.24em] text-soft">{item.phase}</p>
              <h3 className="mt-8 text-2xl font-black tracking-tight">{item.title}</h3>
              <p className="mt-2 text-sm font-bold text-[var(--brand)]">{item.status}</p>
              <p className="mt-5 text-sm leading-relaxed text-muted">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section id="build" className="relative z-10 px-5 pb-10 pt-20 sm:px-8 lg:px-10">
      <div className="mx-auto max-w-7xl overflow-hidden rounded-[2.4rem] glass-strong p-6 sm:p-10 lg:p-14">
        <div className="grid gap-10 lg:grid-cols-[1fr_0.8fr] lg:items-end">
          <div>
            <SectionLabel>Build</SectionLabel>
            <h2 className="max-w-4xl text-5xl font-black leading-[0.92] tracking-[-0.055em] sm:text-7xl lg:text-8xl">Open the repo. Build the future.</h2>
          </div>
          <div className="space-y-5">
            <p className="text-lg leading-relaxed text-muted">ChanxOS is still an early-stage project, but the direction is clear: fast iteration, testable builds, and a beautiful interface for managing a Linux-powered environment.</p>
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
              <a href={githubUrl} target="_blank" rel="noreferrer" className="group inline-flex items-center justify-center gap-3 rounded-full invert-pill px-7 py-4 text-sm font-extrabold transition hover:scale-[0.985]">
                <Github className="size-4" />
                GitHub Repository
                <ArrowUpRight className="size-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
              <a href="mailto:hello@chanxos.dev" className="inline-flex items-center justify-center gap-3 rounded-full border border-[var(--line-strong)] px-7 py-4 text-sm font-bold text-muted transition hover:bg-[var(--panel-strong)]">
                <Mail className="size-4" />
                Contact
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <PageShell>
      <Hero />
      <Vision />
      <Features />
      <Architecture />
      <Experience />
      <RoadmapPreview />
      <CTA />
      <Footer />
    </PageShell>
  );
}
