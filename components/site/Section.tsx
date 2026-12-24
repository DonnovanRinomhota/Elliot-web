// Building blocks for the December 2026 pages: a section with one of three
// dark backgrounds, and its heading.

type Tone = "night" | "ink";

export function Section({
  id,
  tone = "night",
  rule = true,
  className = "",
  children,
}: {
  id?: string;
  tone?: Tone;
  /** A hairline at the top, to separate it from the section above. */
  rule?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  const bg = tone === "ink" ? "section-ink" : "section-night";
  return (
    <section id={id} className={`${bg} ${rule ? "section-rule" : ""} scroll-mt-24 py-24 md:py-32 ${className}`}>
      <div className="container-content">{children}</div>
    </section>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  lead,
  align = "left",
  as: Tag = "h2",
  className = "",
}: {
  eyebrow?: string;
  title: React.ReactNode;
  lead?: string;
  align?: "left" | "center";
  as?: "h1" | "h2";
  className?: string;
}) {
  const center = align === "center";
  return (
    <div className={`${center ? "mx-auto max-w-3xl text-center" : "max-w-3xl"} ${className}`}>
      {eyebrow && <p className={`eyebrow ${center ? "eyebrow-center" : ""} text-slate-600`}>{eyebrow}</p>}
      <Tag className="mt-5 text-balance text-[2.1rem] font-semibold leading-[1.08] tracking-[-0.035em] text-fg md:text-[3rem]">{title}</Tag>
      {lead && <p className={`mt-5 text-[17px] leading-relaxed text-slate-600 md:text-[18px] ${center ? "mx-auto max-w-2xl" : "max-w-2xl"}`}>{lead}</p>}
    </div>
  );
}

export function Check({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m3.5 8.5 3 3 6-6.5" />
    </svg>
  );
}

export function Arrow({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 10h11M11 5.5 15.5 10 11 14.5" />
    </svg>
  );
}

/** A text link with an arrow, for "see more" links under a section. */
export function MoreLink({ href, children, track, where }: { href: string; children: React.ReactNode; track?: string; where?: string }) {
  return (
    <a
      href={href}
      data-track={track}
      data-track-where={where}
      className="group inline-flex min-h-[44px] items-center gap-2 text-[15px] font-semibold text-[#e8c08e] underline-offset-4 transition-colors hover:text-[#f3d4a4] hover:underline"
    >
      {children}
      <Arrow className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
    </a>
  );
}
