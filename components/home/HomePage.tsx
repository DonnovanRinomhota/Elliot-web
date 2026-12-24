import { ButtonLink } from "@/components/ui/Button";
import { ElliotMark } from "@/components/ElliotLogoArt";
import { HomeIcon, IconTile } from "@/components/home/HomeIcon";
import Hero from "@/components/home/Hero";
import ScreenFrame from "@/components/showcase/ScreenFrame";
import ChatPreview from "@/components/site/ChatPreview";
import DashboardTabs from "@/components/site/DashboardTabs";
import ProductTour from "@/components/site/ProductTour";
import { Section, SectionHeader, MoreLink, Check } from "@/components/site/Section";
import { HOME, type Owner } from "@/lib/content/home";
import { PRICING } from "@/lib/site";
import { UI, type Locale } from "@/lib/i18n";

// The homepage (December 2026): problem → solution → product → trust →
// implementation → conversion. Every claim is something an agency can use
// today; details live on the Features, Integrations and Pricing pages.

const IDS = {
  en: { journey: "how-it-works", demo: "see-elliot", control: "control", setup: "implementation", pricing: "pricing" },
  pl: { journey: "jak-dziala", demo: "zobacz-elliota", control: "kontrola", setup: "wdrozenie", pricing: "cennik" },
};

const LINKS = {
  en: { how: "/how-it-works", demo: "/demo", contact: "/contact", features: "/features", handover: "/features#handover", integrations: "/integrations", pricing: "/pricing" },
  pl: { how: "/pl/jak-to-dziala", demo: "/pl/demo", contact: "/pl/kontakt", features: "/pl/funkcje", handover: "/pl/funkcje#przekazanie", integrations: "/pl/integracje", pricing: "/pl/cennik" },
};

const OWNER_DOT: Record<Owner, string> = {
  elliot: "bg-gold border-transparent text-[#0b1426]",
  shared: "border-[#e8c08e] bg-[#2a2418] text-[#f3d4a4]",
  agent: "border-white/40 bg-[#111a2b] text-white",
};

export default function HomePage({ locale }: { locale: Locale }) {
  const t = HOME[locale];
  const ui = UI[locale];
  const ids = IDS[locale];
  const links = LINKS[locale];
  const money = (n: number) => (locale === "pl" ? `${n} ${PRICING.currency}` : `${PRICING.currency}${n}`);

  return (
    <>
      {/* 01 · Hero */}
      <Hero t={t.hero} bookHref={ui.bookHref} tourHref={`#${ids.demo}`} />

      {/* 02 · The problem */}
      <Section tone="ink" rule={false}>
        <div className="grid gap-14 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-20">
          <SectionHeader eyebrow={t.problem.eyebrow} title={t.problem.title} lead={t.problem.lead} />
          <ul className="grid gap-x-10 sm:grid-cols-2">
            {t.problem.items.map((p, i) => (
              <li key={p.title} className="reveal border-t border-white/[0.09] py-7" style={{ transitionDelay: `${i * 70}ms` }}>
                <span className="text-[#e8c08e]">
                  <HomeIcon name={p.icon} className="h-7 w-7" />
                </span>
                <h3 className="mt-4 text-[18px] font-semibold tracking-[-0.01em] text-white">{p.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-slate-600">{p.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* 03 · The solution: five stages */}
      <Section id={ids.journey}>
        <SectionHeader eyebrow={t.journey.eyebrow} title={t.journey.title} lead={t.journey.lead} align="center" />
        <ul className="mt-10 flex flex-wrap justify-center gap-x-6 gap-y-2 text-[13.5px] text-white/70">
          {(["elliot", "shared", "agent"] as const).map((k) => (
            <li key={k} className="flex items-center gap-2">
              <span aria-hidden="true" className={`h-3 w-3 rounded-full border ${OWNER_DOT[k]}`} />
              {t.journey.legend[k]}
            </li>
          ))}
        </ul>
        <ol className="relative mt-14 grid gap-0 lg:grid-cols-5 lg:gap-6">
          {/* the line joining the steps */}
          <span aria-hidden="true" className="absolute left-[19px] top-5 bottom-5 w-px bg-gradient-to-b from-[#e8c08e]/60 via-white/15 to-white/10 lg:inset-x-[10%] lg:bottom-auto lg:top-[19px] lg:h-px lg:w-auto lg:bg-gradient-to-r" />
          {t.journey.stages.map((s, i) => (
            <li key={s.name} className="reveal relative flex gap-5 pb-10 last:pb-0 lg:flex-col lg:items-center lg:gap-0 lg:pb-0 lg:text-center" style={{ transitionDelay: `${i * 80}ms` }}>
              <span className={`relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border text-[14px] font-semibold ${OWNER_DOT[s.owner]}`}>{i + 1}</span>
              <div className="lg:mt-6">
                <h3 className="flex items-center gap-2 text-[18px] font-semibold tracking-[-0.01em] text-white lg:justify-center">
                  <span className="text-white/55">
                    <HomeIcon name={s.icon} className="h-[18px] w-[18px]" />
                  </span>
                  {s.name}
                </h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-slate-600">{s.text}</p>
                <p className="sr-only">{t.journey.legend[s.owner]}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="mt-14 flex flex-col items-center gap-4 text-center">
          <p className="max-w-xl text-[14px] text-white/55">{t.journey.note}</p>
          <MoreLink href={links.how}>{t.journey.link}</MoreLink>
        </div>
      </Section>

      {/* 04 · The product */}
      <Section id={ids.demo} tone="ink">
        <SectionHeader eyebrow={t.demo.eyebrow} title={t.demo.title} lead={t.demo.lead} align="center" />

        <div className="mt-16 grid gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-10">
          <div>
            <p className="text-[12.5px] font-semibold uppercase tracking-[0.14em] text-[#9cbcff]">{t.demo.client.label}</p>
            <h3 className="mt-3 text-[22px] font-semibold leading-tight tracking-[-0.02em] text-white">{t.demo.client.title}</h3>
            <ChatPreview header={t.demo.client.header} headerSub={t.demo.client.headerSub} lines={t.demo.client.lines} className="mt-6" />
            <p className="mt-3 text-[12.5px] text-white/45">{t.demo.client.note}</p>
          </div>
          <div className="flex flex-col">
            <p className="text-[12.5px] font-semibold uppercase tracking-[0.14em] text-[#9cbcff]">{t.demo.video.label}</p>
            <h3 className="mt-3 text-[22px] font-semibold leading-tight tracking-[-0.02em] text-white">{t.demo.video.title}</h3>
            <div className="mt-6">
              <ProductTour play={t.demo.video.play} length={t.demo.video.length} captions={t.demo.video.captions} where="home" />
            </div>
            <p className="mt-3 text-[12.5px] text-white/45">{t.demo.video.text}</p>
            <div className="surface mt-auto flex flex-col gap-5 rounded-[20px] p-6 sm:flex-row sm:items-center sm:justify-between lg:mt-8">
              <p className="text-[15px] leading-relaxed text-white/80">{t.demo.client.ctaText}</p>
              <ButtonLink href={links.demo} variant="secondary" arrow className="shrink-0" data-track="live_demo_click" data-track-where="home-demo">
                {t.demo.client.cta}
              </ButtonLink>
            </div>
          </div>
        </div>

        <div className="mt-24">
          <p className="text-[12.5px] font-semibold uppercase tracking-[0.14em] text-[#9cbcff]">{t.demo.team.label}</p>
          <h3 className="mt-3 text-[22px] font-semibold leading-tight tracking-[-0.02em] text-white md:text-[26px]">{t.demo.team.title}</h3>
          <p className="mt-2 text-[15px] text-slate-600">{t.demo.team.text}</p>
          <div className="mt-8">
            <DashboardTabs locale={locale} keys={t.demo.team.screens} label={t.demo.team.label} />
          </div>
        </div>
      </Section>

      {/* Proof, without invented numbers */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-20">
          <SectionHeader eyebrow={t.proof.eyebrow} title={t.proof.title} lead={t.proof.lead} />
          <div>
            <ul className="grid gap-4 sm:grid-cols-2">
              {t.proof.items.map((p) => (
                <li key={p.title} className="surface rounded-[20px] p-6">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#2f6bff]/30 bg-[#2f6bff]/10 text-[#9cbcff]">
                    <HomeIcon name={p.icon} className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 text-[17px] font-semibold text-white">{p.title}</h3>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-slate-600">{p.text}</p>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-[13.5px] text-white/50">{t.proof.note}</p>
          </div>
        </div>
      </Section>

      {/* 05 · Human control and trust */}
      <Section id={ids.control} tone="ink">
        <div className="grid items-start gap-14 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
          <div>
            <SectionHeader eyebrow={t.control.eyebrow} title={t.control.title} lead={t.control.lead} />
            <div className="mt-9 rounded-[20px] border-l-2 border-[#e8c08e] bg-white/[0.03] py-5 pl-6 pr-5">
              <p className="text-[15px] italic text-white/60">{t.control.question}</p>
              <p className="mt-2 text-[18px] font-semibold text-white">{t.control.answer}</p>
            </div>
            <ul className="mt-9 space-y-5">
              {t.control.items.map((c) => (
                <li key={c.title} className="flex gap-4">
                  <span className="mt-0.5 text-[#e8c08e]">
                    <HomeIcon name={c.icon} className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block text-[15.5px] font-semibold text-white">{c.title}</span>
                    <span className="mt-1 block text-[14.5px] leading-relaxed text-slate-600">{c.text}</span>
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-9">
              <MoreLink href={links.handover}>{t.control.link}</MoreLink>
            </div>
          </div>
          <div className="space-y-8 lg:sticky lg:top-28">
            <figure>
              <ScreenFrame screen="inbox" alt={t.control.screenAlt} sizes="(min-width: 1024px) 660px, 100vw" />
              <figcaption className="mt-3 text-[13px] text-white/50">{t.control.caption}</figcaption>
            </figure>
            <figure>
              <ScreenFrame screen="approvals" alt={t.control.approvalsAlt} sizes="(min-width: 1024px) 660px, 100vw" />
              <figcaption className="mt-3 text-[13px] text-white/50">{t.control.approvalsCaption}</figcaption>
            </figure>
          </div>
        </div>
      </Section>

      {/* 06 · Implementation, integrations and price */}
      <Section id={ids.setup}>
        <SectionHeader eyebrow={t.setup.eyebrow} title={t.setup.title} lead={t.setup.lead} />
        <ul className="mt-14 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
          {t.setup.areas.map((a) => (
            <li key={a.title} className="border-t border-white/[0.09] py-7">
              <IconTile name={a.icon} size="sm" />
              <h3 className="mt-5 text-[17px] font-semibold text-white">{a.title}</h3>
              <p className="mt-2 text-[14.5px] leading-relaxed text-slate-600">{a.text}</p>
            </li>
          ))}
        </ul>

        <div className="mt-12 grid gap-8 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
          <div className="surface rounded-[24px] p-7 md:p-9">
            <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-white/60">{t.setup.stepsTitle}</p>
            <ol className="mt-6 grid gap-6 md:grid-cols-3">
              {t.setup.steps.map((s, i) => (
                <li key={s.title}>
                  <span className="text-gold text-[13px] font-semibold tracking-[0.14em]">0{i + 1}</span>
                  <h3 className="mt-2 text-[18px] font-semibold text-white">{s.title}</h3>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-slate-600">{s.text}</p>
                </li>
              ))}
            </ol>
            <div className="mt-8 flex flex-col gap-3 border-t border-white/[0.08] pt-6 md:flex-row md:items-center md:justify-between md:gap-8">
              <p className="text-[14.5px] leading-relaxed text-white/70">{t.setup.integrations}</p>
              <span className="shrink-0">
                <MoreLink href={links.integrations}>{t.setup.integrationsLink}</MoreLink>
              </span>
            </div>
          </div>

          <div id={ids.pricing} className="scroll-mt-28 rounded-[24px] border border-[#d9a56c]/30 bg-[linear-gradient(160deg,rgba(217,165,108,0.10),rgba(217,165,108,0.02))] p-7 md:p-9">
            <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-[#f3d4a4]">{t.setup.priceLabel}</p>
            <p className="mt-5 flex flex-wrap items-baseline gap-x-2 text-white">
              <span className="text-[15px] text-white/60">{t.setup.priceFrom}</span>
              <span className="text-[3rem] font-semibold leading-none tracking-[-0.04em]">{money(PRICING.monthlyFrom)}</span>
              <span className="text-[15px] text-white/60">{t.setup.perMonth}</span>
            </p>
            <p className="mt-3 text-[15px] text-white/75">
              {t.setup.setupFrom} <span className="font-semibold text-white">{money(PRICING.setupFrom)}</span>
            </p>
            <p className="mt-3 text-[13px] leading-relaxed text-white/50">{t.setup.priceNote}</p>
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
              <ButtonLink href={ui.bookHref} arrow data-track="book_demo_click" data-track-where="home-pricing">
                {ui.book}
              </ButtonLink>
              <MoreLink href={links.pricing} track="pricing_click" where="home-pricing">
                {t.setup.priceLink}
              </MoreLink>
            </div>
          </div>
        </div>
      </Section>

      {/* 07 · Conversion */}
      <section className="relative overflow-hidden py-28 md:py-36">
        <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,#060c18_0%,#0a1a36_100%)]" />
        <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(760px_380px_at_50%_100%,rgba(47,107,255,0.22),transparent_70%)]" />
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        <div className="container-content relative max-w-3xl text-center">
          <ElliotMark size={48} className="mx-auto" />
          <h2 className="mt-8 text-balance text-[2.3rem] font-semibold leading-[1.06] tracking-[-0.035em] text-white md:text-[3.4rem]">{t.cta.title}</h2>
          <p className="mx-auto mt-5 max-w-xl text-[17px] leading-relaxed text-white/70">{t.cta.lead}</p>
          <div className="mt-10 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center sm:gap-4">
            <ButtonLink href={ui.bookHref} size="lg" arrow data-track="book_demo_click" data-track-where="home-final">
              {t.cta.primary}
            </ButtonLink>
            <ButtonLink href={links.contact} variant="secondary" size="lg" data-track="contact_click" data-track-where="home-final">
              {t.cta.secondary}
            </ButtonLink>
          </div>
          <p className="mx-auto mt-8 flex max-w-lg items-start justify-center gap-2 text-left text-[14px] leading-relaxed text-white/55 sm:items-center sm:text-center">
            <span className="mt-0.5 shrink-0 text-[#e8c08e] sm:mt-0">
              <Check />
            </span>
            {t.cta.note}
          </p>
        </div>
      </section>
    </>
  );
}
