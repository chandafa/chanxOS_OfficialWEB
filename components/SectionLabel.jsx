export default function SectionLabel({ children }) {
  return (
    <div className="mb-5 inline-flex items-center gap-3 rounded-full border border-[var(--line)] bg-[var(--panel)] px-4 py-2 text-xs font-bold uppercase tracking-[0.25em] text-soft backdrop-blur-xl">
      <span className="size-1.5 rounded-full bg-[var(--brand)]" />
      {children}
    </div>
  );
}
