import PageShell from "@/components/PageShell";
import SectionLabel from "@/components/SectionLabel";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Changelog — ChanxOS",
  description: "ChanxOS website and project changelog.",
};

const changes = [
  ["v2.0", "Awwwards website upgrade", "Added dark/light mode, command palette, 3D tilt dashboard card, additional pages, roadmap preview, and refined ChanxOS hero typography."],
  ["v1.0", "Initial landing page", "Added Next.js landing page, GSAP menu reveal, Three.js hero, Lenis smooth scroll, Canvas ambience, and GitHub CTA."],
];

export default function ChangelogPage() {
  return (
    <PageShell>
      <main className="mx-auto max-w-7xl px-5 pb-20 pt-36 sm:px-8 lg:px-10">
        <SectionLabel>Changelog</SectionLabel>
        <h1 className="max-w-5xl text-6xl font-black leading-[0.9] tracking-[-0.06em] sm:text-8xl lg:text-9xl">Every release should feel sharper.</h1>

        <section className="mt-20 space-y-4">
          {changes.map(([version, title, desc]) => (
            <article key={version} className="grid gap-5 rounded-[2rem] glass p-6 md:grid-cols-[8rem_1fr]">
              <p className="text-3xl font-black tracking-tight text-[var(--brand)]">{version}</p>
              <div>
                <h2 className="text-3xl font-black tracking-tight">{title}</h2>
                <p className="mt-3 max-w-3xl leading-relaxed text-muted">{desc}</p>
              </div>
            </article>
          ))}
        </section>
      </main>
      <Footer />
    </PageShell>
  );
}
