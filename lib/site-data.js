import { Terminal, ShieldCheck, Cpu, Layers3, Boxes, Gauge, Sparkles, Workflow } from "lucide-react";

export const githubUrl = "https://github.com/chandafa/chanxOS";

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "Vision", href: "/#vision" },
  { label: "Features", href: "/#features" },
  { label: "Architecture", href: "/#architecture" },
  { label: "Experience", href: "/#experience" },
  { label: "About", href: "/about" },
  { label: "Docs", href: "/docs" },
  { label: "Roadmap", href: "/roadmap" },
  { label: "Download", href: "/download" },
  { label: "Changelog", href: "/changelog" },
];

export const socials = [
  { label: "GitHub", href: githubUrl },
  { label: "Creator", href: "https://github.com/chandafa" },
  { label: "Email", href: "mailto:hello@chanxos.dev" },
];

export const features = [
  {
    icon: Terminal,
    title: "Linux-powered core",
    desc: "A clean base for developers, OS labs, and personal server workflows without unnecessary bloat.",
  },
  {
    icon: Layers3,
    title: "Dashboard-first OS",
    desc: "Manage services, storage, apps, logs, and system status from one calm interface.",
  },
  {
    icon: ShieldCheck,
    title: "Secure by default",
    desc: "Practical defaults, isolated workloads, simple permissions, and transparent system controls.",
  },
  {
    icon: Cpu,
    title: "VM-friendly builds",
    desc: "Designed to be tested quickly in VirtualBox, QEMU, or real hardware when the build is ready.",
  },
  {
    icon: Boxes,
    title: "Container-ready apps",
    desc: "A future-ready layer for self-hosted apps, services, packages, and local experiments.",
  },
  {
    icon: Gauge,
    title: "Live system pulse",
    desc: "Beautiful real-time inspired cards for CPU, memory, network, storage, and app health.",
  },
  {
    icon: Workflow,
    title: "Flow-based setup",
    desc: "Installer screens and onboarding are designed like a guided journey, not a boring wizard.",
  },
  {
    icon: Sparkles,
    title: "Creator-grade interface",
    desc: "Premium interactions with GSAP, Motion, Three.js, Lenis, and Canvas-backed effects.",
  },
];

export const architecture = [
  ["01", "Linux base", "Stable foundation for hardware, virtualization, networking, and storage."],
  ["02", "System services", "Core services for auth, monitoring, app orchestration, and background tasks."],
  ["03", "Web dashboard", "A calm interface for managing apps, files, resources, logs, and settings."],
  ["04", "Developer workflow", "Repeatable builds, VM previews, package scripts, and release notes."],
];

export const roadmap = [
  {
    phase: "Phase 01",
    title: "Website identity",
    status: "Ready",
    desc: "Awwwards-inspired landing page, brand direction, documentation shell, and GitHub CTA.",
  },
  {
    phase: "Phase 02",
    title: "Build lab",
    status: "In progress",
    desc: "ISO structure, repeatable VM testing workflow, package selection, and installer concept.",
  },
  {
    phase: "Phase 03",
    title: "Dashboard prototype",
    status: "Planned",
    desc: "System monitor, services manager, storage overview, logs, and app cards.",
  },
  {
    phase: "Phase 04",
    title: "Developer release",
    status: "Future",
    desc: "Public test image, checksums, docs, known issues, and community feedback loop.",
  },
];

export const docs = [
  {
    title: "Quick start",
    slug: "quick-start",
    desc: "Prepare the project, run the website, and understand the folder structure.",
  },
  {
    title: "Build concept",
    slug: "build-concept",
    desc: "High-level direction for the Linux base, image builds, and VM validation.",
  },
  {
    title: "Design system",
    slug: "design-system",
    desc: "Typography, dark/light mode, glass panels, motion rules, and interaction language.",
  },
  {
    title: "Contribution guide",
    slug: "contribution-guide",
    desc: "How contributors can propose ideas, report bugs, and submit improvements.",
  },
];
