import { githubUrl } from "@/lib/site-data";

export default function Footer() {
  return (
    <footer className="relative z-10 px-5 py-10 sm:px-8 lg:px-10">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 border-t border-[var(--line)] pt-8 text-sm text-soft sm:flex-row">
        <p>© 2026 ChanxOS. Designed for builders.</p>
        <a href={githubUrl} target="_blank" rel="noreferrer" className="font-semibold tracking-tight text-muted hover:underline">
          github.com/chandafa/chanxOS
        </a>
      </div>
    </footer>
  );
}
