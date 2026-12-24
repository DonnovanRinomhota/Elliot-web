import PageHero from "@/components/sections/PageHero";
import ClosingCTA from "@/components/site/ClosingCTA";
import { ButtonLink } from "@/components/ui/Button";
import { Section, Check, MoreLink } from "@/components/site/Section";
import { PAGES } from "@/lib/content/pages";
import { PRICING } from "@/lib/site";
import { UI, type Locale } from "@/lib/i18n";

const LINKS = { en: { demo: "/demo", integrations: "/integrations" }, pl: { demo: "/pl/demo", integrations: "/pl/integracje" } };

// Pricing: the subscription and the setup side by side, then the details
// an agency needs before booking. Amounts come from PRICING in lib/site.ts.
export default function PricingPage({ locale }: { locale: Locale }) {
  const t = PAGES[locale].pricing;
  const ui = UI[locale];
  const links = LINKS[locale];
  const money = (n: number) => (locale === "pl" ? `${n} ${PRICING.currency}` : `${PRICING.currency}${n}`);

  return (
    <>
      <PageHero eyebrow={t.hero.eyebrow} title={t.hero.title} description={t.hero.description} />

      <Section rule={false}>
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
          <article className="rounded-[26px] border border-[#d9a56c]/30 bg-[linear-gradient(160deg,rgba(217,165,108,0.10),rgba(217,165,108,0.02))] p-8 md:p-10">
            <h2 className="text-[15px] font-semibold uppercase tracking-[0.14em] text-[#f3d4a4]">{t.plan.name}</h2>
            <p className="mt-2 text-[15px] text-white/70">{t.plan.tagline}</p>
            <p className="mt-7 flex flex-wrap items-baseline gap-x-2 text-white">
              <span className="text-[15px] text-white/60">{t.plan.from}</span>
              <span className="text-[3.6rem] font-semibold leading-none tracking-[-0.045em]">{money(PRICING.monthlyFrom)}</span>
              <span className="text-[15px] text-white/60">{t.plan.perMonth}</span>
            </p>
            <p className="mt-3 text-[13px] text-white/50">{t.plan.vat}</p>
            <p className="mt-8 text-[12.5px] font-semibold uppercase tracking-[0.14em] text-white/60">{t.plan.includedTitle}</p>
            <ul className="mt-4 space-y-3">
              {t.plan.included.map((x) => (
                <li key={x} className="flex gap-3 text-[15px] leading-snug text-white">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#d9a56c]/15 text-[#e8c08e]">
                    <Check className="h-3 w-3" />
                  </span>
                  {x}
                </li>
              ))}
            </ul>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <ButtonLink href={ui.bookHref} size="lg" arrow data-track="book_demo_click" data-track-where="pricing">
                {t.primary}
              </ButtonLink>
              <ButtonLink href={links.demo} variant="secondary" size="lg" data-track="live_demo_click" data-track-where="pricing">
                {t.secondary}
              </ButtonLink>
            </div>
          </article>

          <article className="surface rounded-[26px] p-8 md:p-10">
            <h2 className="text-[15px] font-semibold uppercase tracking-[0.14em] text-white/80">{t.setup.name}</h2>
            <p className="mt-2 text-[15px] text-white/70">{t.setup.tagline}</p>
            <p className="mt-7 flex flex-wrap items-baseline gap-x-2 text-white">
              <span className="text-[15px] text-white/60">{t.setup.from}</span>
              <span className="text-[2.8rem] font-semibold leading-none tracking-[-0.04em]">{money(PRICING.setupFrom)}</span>
              <span className="text-[15px] text-white/60">{t.setup.oneOff}</span>
            </p>
            <p className="mt-3 text-[13px] text-white/50">{t.plan.vat}</p>
            <p className="mt-8 text-[12.5px] font-semibold uppercase tracking-[0.14em] text-white/60">{t.setup.coversTitle}</p>
            <ul className="mt-4 space-y-3">
              {t.setup.covers.map((x) => (
                <li key={x} className="flex gap-3 text-[14.5px] leading-snug text-white/85">
                  <span aria-hidden="true" className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-white/50" />
                  {x}
                </li>
              ))}
            </ul>
          </article>
        </div>
      </Section>

      <Section tone="ink">
        <dl className="mx-auto grid max-w-5xl gap-x-14 gap-y-10 md:grid-cols-2">
          {t.details.map((d) => (
            <div key={d.q}>
              <dt className="text-[17px] font-semibold text-white">{d.q}</dt>
              <dd className="mt-2 text-[15px] leading-relaxed text-slate-600">{d.a}</dd>
            </div>
          ))}
        </dl>
        <div className="mx-auto mt-12 max-w-5xl">
          <MoreLink href={links.integrations}>{t.integrationsLink}</MoreLink>
        </div>
      </Section>

      <ClosingCTA locale={locale} where="pricing-bottom" />
    </>
  );
}
