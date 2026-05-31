import PageShell from "@/components/PageShell";
import SectionLabel from "@/components/SectionLabel";
import Footer from "@/components/Footer";
import { githubUrl } from "@/lib/site-data";

export const metadata = {
  title: "Download — ChanxOS",
  description: "Download and build information for ChanxOS.",
};

export default function DownloadPage() {
  return (
    <PageShell>
      <main className="mx-auto max-w-7xl px-5 pb-20 pt-36 sm:px-8 lg:px-10">
        <SectionLabel>Download</SectionLabel>
        <div className="grid gap-10 lg:grid-cols-[1fr_0.8fr] lg:items-end">
          <h1 className="text-6xl font-black leading-[0.9] tracking-[-0.06em] sm:text-8xl lg:text-9xl">ISO builds are coming soon.</h1>
          <p className="text-lg leading-relaxed text-muted">
            The website is ready as the public front door. When ChanxOS has a tested ISO or VM image, this page can host downloads, checksums, release notes, and known issues.
          </p>
        </div>

        <section className="mt-20 grid gap-4 md:grid-cols-3">
          {[
            ["ISO Image", "Coming soon", "Primary installation image after stable test builds."],
            ["VM Image", "Planned", "Quick testing image for VirtualBox or QEMU."],
            ["Checksums", "Required", "SHA256 verification before installation or sharing."],
          ].map(([title, status, desc]) => (
            <article key={title} className="rounded-[2rem] glass p-7">
              <p className="text-sm font-black text-[var(--brand)]">{status}</p>
              <h2 className="mt-8 text-3xl font-black tracking-tight">{title}</h2>
              <p className="mt-4 leading-relaxed text-muted">{desc}</p>
            </article>
          ))}
        </section>

        <a href={githubUrl} target="_blank" rel="noreferrer" className="mt-10 inline-flex rounded-full invert-pill px-7 py-4 text-sm font-black">
          Follow progress on GitHub
        </a>
      </main>
      <Footer />
    </PageShell>
  );
}
