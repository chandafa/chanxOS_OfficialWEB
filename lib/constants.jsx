import { Cpu, Layers3, ShieldCheck, Terminal } from "lucide-react";

export const repoUrl = "https://github.com/chandafa/chanxOS";

export const navLinks = [
  { label: "Vision", href: "#vision" },
  { label: "Features", href: "#features" },
  { label: "Architecture", href: "#architecture" },
  { label: "Build", href: "#build" },
];

export const socialLinks = [
  { label: "GitHub", href: repoUrl, external: true },
  { label: "Creator", href: "https://github.com/chandafa", external: true },
  { label: "Email", href: "mailto:hello@chanxos.dev" },
];

export const featureCards = [
  {
    icon: Terminal,
    title: "Linux-powered core",
    desc: "A clean base for developers, labs, and personal server workflows without unnecessary bloat.",
  },
  {
    icon: Layers3,
    title: "App-first dashboard",
    desc: "Designed around services, containers, storage, status, and one calm command center.",
  },
  {
    icon: ShieldCheck,
    title: "Secure by default",
    desc: "Clear permissions, isolated workloads, and practical defaults for everyday self-hosting.",
  },
  {
    icon: Cpu,
    title: "Built for experiments",
    desc: "Virtual machine friendly, hardware ready, and made for learning operating system internals.",
  },
];

export const architectureItems = [
  {
    number: "01",
    title: "Linux base",
    description: "Stable foundation for hardware, virtualization, networking, and storage.",
  },
  {
    number: "02",
    title: "System services",
    description: "Core services for auth, monitoring, app orchestration, and background tasks.",
  },
  {
    number: "03",
    title: "Web dashboard",
    description: "A calm interface for managing apps, files, resources, logs, and settings.",
  },
  {
    number: "04",
    title: "Developer workflow",
    description: "Built around testing, rebuilds, VM previews, and repeatable release steps.",
  },
];

export const buildCommands = [
  "git clone https://github.com/chandafa/chanxOS",
  "cd chanxOS",
  "npm install",
  "npm run dev",
];
