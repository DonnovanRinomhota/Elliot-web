import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button";
import { ElliotMark } from "@/components/ElliotLogoArt";
import { TRUST } from "@/lib/content/trust";
import { OWNER, PRICING } from "@/lib/site";
import { UI, type Locale } from "@/lib/i18n";
import founder from "@/public/images/photos/founder.webp";

// Why Elliot (vs a typical chatbot), Pricing and Founder: the homepage's
// answers to "why trust this?".

const DEMO = { en: "/demo", pl: "/pl/demo" };
export const TRUST_IDS = {
  en: { compare: "why-elliot", pricing: "pricing", founder: "founder" },
  pl: { compare: "dlaczego-elliot", pricing: "cennik", founder: "tworca" },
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

export function FounderSection({ locale }: { locale: Locale }) {
  const t = TRUST[locale].founder;
  const ui = UI[locale];
  return (
    <section id={TRUST_IDS[locale].founder} className="section-sky scroll-mt-24 py-24 md:py-32">
      <div className="container-content grid items-center gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
        <figure className="mx-auto w-full max-w-[360px]">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] ring-1 ring-white/15">
            <Image src={founder} alt={t.photoAlt} fill placeholder="blur" sizes="(min-width: 1024px) 360px, 80vw" className="object-cover object-top" />
          </div>
          <figcaption className="mt-5 text-center">
            <span className="block text-[17px] font-semibold text-fg">{OWNER.name}</span>
            <span className="mt-1 block text-[14px] text-slate-600">{t.role}</span>
          </figcaption>
        </figure>
        <div>
          <p className="eyebrow">{t.eyebrow}</p>
          <h2 className="mt-5 text-[2.1rem] font-semibold leading-[1.08] tracking-[-0.035em] text-fg md:text-[3rem]">{t.title}</h2>
          <div className="mt-7 space-y-4">
            {t.paragraphs.map((p) => (
              <p key={p.slice(0, 24)} className="text-[17px] leading-relaxed text-slate-700">
                {p}
              </p>
            ))}
          </div>
          <div className="mt-9 flex flex-wrap gap-3">
            <ButtonLink href={ui.bookHref} arrow>
              {t.book}
            </ButtonLink>
            <a
              href={OWNER.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="glass inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[14.5px] font-medium text-white transition-all duration-200 hover:bg-white/[0.08]"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
                <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.07 2.07 0 1 1 0-4.13 2.07 2.07 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
              </svg>
              {t.linkedin}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
