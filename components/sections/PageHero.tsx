// The top of every inner page: the homepage's deep navy, shorter.
export default function PageHero({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string;
  title: string;
  description: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="relative overflow-hidden pb-20 pt-36 md:pb-24 md:pt-44">
      <div aria-hidden="true" className="absolute inset-0 bg-[#050b17]" />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(800px_420px_at_82%_0%,rgba(47,107,255,0.16),transparent_65%),radial-gradient(600px_300px_at_5%_100%,rgba(217,165,108,0.07),transparent_70%)]"
      />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="container-content relative">
        <div className="max-w-3xl">
          <p className="eyebrow text-white/80">{eyebrow}</p>
          <h1 className="mt-6 text-balance text-[2.5rem] font-semibold leading-[1.05] tracking-[-0.04em] text-white md:text-[3.5rem]">{title}</h1>
          <p className="mt-6 max-w-2xl text-[17.5px] leading-relaxed text-white/70">{description}</p>
        </div>
        {children}
      </div>
    </section>
  );
}
