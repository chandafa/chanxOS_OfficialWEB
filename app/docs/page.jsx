import PageShell from "@/components/PageShell";
import SectionLabel from "@/components/SectionLabel";
import Footer from "@/components/Footer";
import { docs } from "@/lib/site-data";

export const metadata = {
  title: "Docs — ChanxOS",
  description: "Documentation index for ChanxOS website and operating system concept.",
};

export default function DocsPage() {
  return (
    <PageShell>
      <main className="mx-auto max-w-7xl px-5 pb-20 pt-36 sm:px-8 lg:px-10">
        <SectionLabel>Docs</SectionLabel>
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1fr] lg:items-end">
          <h1 className="text-6xl font-black leading-[0.9] tracking-[-0.06em] sm:text-8xl lg:text-9xl">System notes for builders.</h1>
          <p className="text-lg leading-relaxed text-muted">
            This documentation page is a starter shell for ChanxOS. Add installation notes, ISO build steps, VM testing checklist, UI system rules, and contribution guidelines here.
          </p>
        </div>

        <section className="mt-20 grid gap-4 md:grid-cols-2">
          {docs.map((item) => (
            <article key={item.slug} className="group rounded-[2rem] glass p-7 transition hover:-translate-y-1 hover:bg-[var(--panel-strong)]">
              <p className="text-xs font-black uppercase tracking-[0.24em] text-soft">/{item.slug}</p>
              <h2 className="mt-8 text-3xl font-black tracking-tight">{item.title}</h2>
              <p className="mt-4 leading-relaxed text-muted">{item.desc}</p>
            </article>
          ))}
        </section>

        <section className="mt-10 rounded-[2rem] border border-[var(--line)] bg-black/[0.60] p-6 font-mono text-sm text-emerald-200">
          <p><span className="text-white/[0.35]">$</span> npm install</p>
          <p><span className="text-white/[0.35]">$</span> npm run dev</p>
          <p><span className="text-white/[0.35]">$</span> open http://localhost:3000</p>
        </section>
      </main>
      <Footer />
    </PageShell>
  );
}
