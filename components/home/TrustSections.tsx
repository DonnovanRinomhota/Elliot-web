import { ButtonLink } from "@/components/ui/Button";
import { ElliotMark } from "@/components/ElliotLogoArt";
import { TRUST } from "@/lib/content/trust";
import { PRICING } from "@/lib/site";
import { UI, type Locale } from "@/lib/i18n";

// Why Elliot (vs a typical chatbot) and Pricing: the homepage's
// answers to "why trust this?".

const DEMO = { en: "/demo", pl: "/pl/demo" };
export const TRUST_IDS = {
  en: { compare: "why-elliot", pricing: "pricing" },
  pl: { compare: "dlaczego-elliot", pricing: "cennik" },
};

function Check({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m3.5 8.5 3 3 6-6.5" />
    </svg>
  );
}

function Heading({ eyebrow, title, lead }: { eyebrow: string; title: string; lead?: string }) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <p className="eyebrow eyebrow-center text-slate-600">{eyebrow}</p>
      <h2 className="mt-5 text-[2.1rem] font-semibold leading-[1.08] tracking-[-0.035em] text-fg md:text-[3rem]">{title}</h2>
      {lead && <p className="mx-auto mt-5 max-w-2xl text-[17px] leading-relaxed text-slate-600">{lead}</p>}
    </div>
  );
}

export function CompareSection({ locale }: { locale: Locale }) {
  const t = TRUST[locale].compare;
  return (
    <section id={TRUST_IDS[locale].compare} className="section-sky scroll-mt-24 py-24 md:py-28">
      <div className="container-content">
        <Heading eyebrow={t.eyebrow} title={t.title} lead={t.lead} />
        <div className="glass mx-auto mt-14 max-w-5xl overflow-hidden rounded-[28px]">
          <div className="hidden grid-cols-[0.55fr_1fr_1.35fr] border-b border-white/10 px-7 py-4 text-[13px] font-semibold uppercase tracking-[0.1em] md:grid">
            <span />
            <span className="text-white/60">{t.genericLabel}</span>
            <span className="flex items-center gap-2 text-[#f3d4a4]">
              <ElliotMark size={15} /> {t.elliotLabel}
            </span>
          </div>
          <ul>
            {t.rows.map((r) => (
              <li key={r.topic} className="grid gap-2 border-b border-white/[0.07] px-7 py-5 last:border-b-0 md:grid-cols-[0.55fr_1fr_1.35fr] md:items-center md:gap-6">
                <span className="text-[15px] font-semibold text-fg">{r.topic}</span>
                <span className="flex gap-2.5 text-[14.5px] leading-snug text-white/60">
                  <span aria-hidden="true" className="mt-[1px] text-white/40">
                    ✕
                  </span>
                  <span>
                    <span className="sr-only">{t.genericLabel}: </span>
                    {r.generic}
                  </span>
                </span>
                <span className="flex gap-2.5 text-[14.5px] leading-snug text-fg">
                  <span className="mt-0.5 text-[#e8c08e]">
                    <Check />
                  </span>
                  <span>
                    <span className="sr-only">{t.elliotLabel}: </span>
                    {r.elliot}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div className="mx-auto mt-8 flex max-w-5xl flex-col items-start justify-between gap-5 rounded-[24px] border border-[#d9a56c]/35 bg-[#d9a56c]/[0.08] px-7 py-6 md:flex-row md:items-center">
          <div>
            <p className="text-[18px] font-semibold text-fg">{t.demoTitle}</p>
            <p className="mt-1.5 text-[14.5px] leading-relaxed text-slate-700">{t.demoText}</p>
          </div>
          <ButtonLink href={DEMO[locale]} arrow className="shrink-0">
            {t.demoButton}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}

export function PricingSection({ locale }: { locale: Locale }) {
  const t = TRUST[locale].pricing;
  const ui = UI[locale];
  const money = (n: number) => (locale === "pl" ? `${n} ${PRICING.currency}` : `${PRICING.currency}${n}`);
  return (
    <section id={TRUST_IDS[locale].pricing} className="section-night scroll-mt-24 py-24 md:py-32">
      <div className="container-content">
        <Heading eyebrow={t.eyebrow} title={t.title} lead={t.lead} />
        <div className="glass mx-auto mt-14 grid max-w-5xl overflow-hidden rounded-[28px] lg:grid-cols-[0.9fr_1.1fr]">
          <div className="flex flex-col border-b border-white/10 p-8 md:p-10 lg:border-b-0 lg:border-r">
            <p className="text-[15px] font-semibold text-[#f3d4a4]">{t.planName}</p>
            <p className="mt-6 flex items-baseline gap-2 text-fg">
              <span className="text-[15px] text-slate-600">{t.from}</span>
              <span className="text-[3.4rem] font-semibold leading-none tracking-[-0.04em]">{money(PRICING.monthlyFrom)}</span>
              <span className="text-[15px] text-slate-600">{t.perMonth}</span>
            </p>
            <p className="mt-3 text-[15px] text-slate-700">
              + {t.setupLabel} <span className="font-semibold text-fg">{money(PRICING.setupFrom)}</span>
            </p>
            <p className="mt-2 text-[13px] text-slate-600">{t.setupNote}</p>
            <p className="mt-8 text-[13px] font-semibold uppercase tracking-[0.1em] text-white/75">{t.setupTitle}</p>
            <ul className="mt-3 space-y-2">
              {t.setupItems.map((x) => (
                <li key={x} className="flex gap-2.5 text-[14px] leading-snug text-slate-700">
                  <span aria-hidden="true" className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-white/60" />
                  {x}
                </li>
              ))}
            </ul>
            <div className="mt-auto flex flex-wrap gap-3 pt-9">
              <ButtonLink href={ui.bookHref} arrow>
                {t.primary}
              </ButtonLink>
              <ButtonLink href={DEMO[locale]} variant="secondary">
                {t.secondary}
              </ButtonLink>
            </div>
          </div>
          <div className="p-8 md:p-10">
            <p className="text-[13px] font-semibold uppercase tracking-[0.1em] text-[#f3d4a4]">{t.includedTitle}</p>
            <ul className="mt-5 space-y-3.5">
              {t.included.map((x) => (
                <li key={x} className="flex gap-3 text-[15px] leading-snug text-fg">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#d9a56c]/15 text-[#e8c08e]">
                    <Check className="h-3 w-3" />
                  </span>
                  {x}
                </li>
              ))}
            </ul>
            <p className="mt-8 border-t border-white/10 pt-6 text-[14px] leading-relaxed text-slate-600">{t.note}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
