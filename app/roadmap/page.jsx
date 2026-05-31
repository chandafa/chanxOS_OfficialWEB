import PageShell from "@/components/PageShell";
import SectionLabel from "@/components/SectionLabel";
import Footer from "@/components/Footer";
import { roadmap } from "@/lib/site-data";

export const metadata = {
  title: "Roadmap — ChanxOS",
  description: "ChanxOS development roadmap and release direction.",
};

export default function RoadmapPage() {
  return (
    <PageShell>
      <main className="mx-auto max-w-7xl px-5 pb-20 pt-36 sm:px-8 lg:px-10">
        <SectionLabel>Roadmap</SectionLabel>
        <h1 className="max-w-5xl text-6xl font-black leading-[0.9] tracking-[-0.06em] sm:text-8xl lg:text-9xl">From website identity to testable OS builds.</h1>

        <section className="mt-20 space-y-4">
          {roadmap.map((item, index) => (
            <article key={item.title} className="grid gap-5 rounded-[2rem] glass p-6 md:grid-cols-[10rem_1fr_10rem] md:items-center">
              <p className="text-xs font-black uppercase tracking-[0.24em] text-soft">{item.phase}</p>
              <div>
                <h2 className="text-3xl font-black tracking-tight">{item.title}</h2>
                <p className="mt-3 max-w-2xl leading-relaxed text-muted">{item.desc}</p>
              </div>
              <p className="rounded-full border border-[var(--line)] px-4 py-2 text-center text-sm font-black text-[var(--brand)]">{item.status}</p>
            </article>
          ))}
        </section>
      </main>
      <Footer />
    </PageShell>
  );
}
