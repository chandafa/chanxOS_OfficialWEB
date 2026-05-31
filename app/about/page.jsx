import PageShell from "@/components/PageShell";
import SectionLabel from "@/components/SectionLabel";
import Footer from "@/components/Footer";

export const metadata = {
  title: "About — ChanxOS",
  description: "About the ChanxOS operating system concept and design direction.",
};

export default function AboutPage() {
  return (
    <PageShell>
      <main className="mx-auto max-w-7xl px-5 pb-20 pt-36 sm:px-8 lg:px-10">
        <SectionLabel>About</SectionLabel>
        <div className="grid gap-10 lg:grid-cols-[1fr_0.8fr] lg:items-end">
          <h1 className="text-6xl font-black leading-[0.9] tracking-[-0.06em] sm:text-8xl lg:text-9xl">ChanxOS is a Linux idea with a creator soul.</h1>
          <p className="text-lg leading-relaxed text-muted">
            ChanxOS is positioned as an experimental Linux-based operating system for learning, building, testing, and eventually managing self-hosted workflows through a clean dashboard experience.
          </p>
        </div>

        <section className="mt-20 grid gap-4 md:grid-cols-3">
          {[
            ["Minimal", "Simple, clear, and focused on workflows that matter."],
            ["Developer-first", "Designed around terminal, services, builds, GitHub, and repeatable testing."],
            ["Dashboard-ready", "A web interface concept that makes Linux feel visual, calm, and controllable."],
          ].map(([title, desc]) => (
            <article key={title} className="rounded-[2rem] glass p-7">
              <h2 className="text-3xl font-black tracking-tight">{title}</h2>
              <p className="mt-4 leading-relaxed text-muted">{desc}</p>
            </article>
          ))}
        </section>
      </main>
      <Footer />
    </PageShell>
  );
}
