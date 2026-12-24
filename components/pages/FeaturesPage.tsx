import PageHero from "@/components/sections/PageHero";
import Security from "@/components/sections/Security";
import ScreenFrame from "@/components/showcase/ScreenFrame";
import ClosingCTA from "@/components/site/ClosingCTA";
import StatusBadge from "@/components/site/StatusBadge";
import { Section, SectionHeader, Check } from "@/components/site/Section";
import { IconTile } from "@/components/home/HomeIcon";
import { ElliotMark } from "@/components/ElliotLogoArt";
import { PAGES } from "@/lib/content/pages";
import { statusOf } from "@/lib/capabilities";
import type { Locale } from "@/lib/i18n";

// Features: seven categories, each with what Elliot does, a label on anything
// not yet available, and a real dashboard screen.
export default function FeaturesPage({ locale }: { locale: Locale }) {
  const t = PAGES[locale].features;
  return (
    <>
      <PageHero eyebrow={t.hero.eyebrow} title={t.hero.title} description={t.hero.description}>
        <nav aria-label={t.jump} className="mt-10 flex flex-wrap gap-2">
          {t.categories.map((c) => (
            <a key={c.id} href={`#${c.id}`} className="rounded-full border border-white/15 bg-white/[0.03] px-4 py-2 text-[14px] text-white/80 transition-colors hover:bg-white/[0.08] hover:text-white">
              {c.title}
            </a>
          ))}
        </nav>
      </PageHero>

      {t.categories.map((c, i) => (
        <Section key={c.id} id={c.id} tone={i % 2 ? "ink" : "night"} rule={i > 0}>
          <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
            <div className={i % 2 ? "lg:order-2" : ""}>
              <div className="flex items-center gap-4">
                <IconTile name={c.icon} />
                <span className="text-gold text-[13px] font-semibold tracking-[0.14em]">0{i + 1}</span>
              </div>
              <h2 className="mt-6 text-[2rem] font-semibold leading-[1.1] tracking-[-0.03em] text-white md:text-[2.4rem]">{c.title}</h2>
              <p className="mt-4 text-[17px] leading-relaxed text-slate-600">{c.text}</p>
              <ul className="mt-8 divide-y divide-white/[0.07] border-y border-white/[0.07]">
                {c.items.map((item) => {
                  const status = statusOf(item.cap);
                  return (
                    <li key={item.name} className="flex gap-4 py-4">
                      <span className={`mt-1 ${status === "live" ? "text-[#e8c08e]" : "text-white/35"}`}>
                        <Check />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                          <span className={`text-[15.5px] font-semibold ${status === "live" ? "text-white" : "text-white/70"}`}>{item.name}</span>
                          <StatusBadge status={status} locale={locale} />
                        </span>
                        <span className="mt-1 block text-[14.5px] leading-relaxed text-slate-600">{item.text}</span>
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
            <ScreenFrame screen={c.screen} alt={c.screenAlt} sizes="(min-width: 1024px) 600px, 100vw" className={`lg:sticky lg:top-28 ${i % 2 ? "lg:order-1" : ""}`} />
          </div>
        </Section>
      ))}

      {/* How Elliot differs from a typical chatbot */}
      <Section tone="ink">
        <SectionHeader eyebrow={t.compare.eyebrow} title={t.compare.title} lead={t.compare.lead} align="center" />
        <div className="surface mx-auto mt-14 max-w-5xl overflow-hidden rounded-[24px]">
          <div className="hidden grid-cols-[0.55fr_1fr_1.35fr] border-b border-white/10 px-7 py-4 text-[12.5px] font-semibold uppercase tracking-[0.12em] md:grid">
            <span />
            <span className="text-white/50">{t.compare.genericLabel}</span>
            <span className="flex items-center gap-2 text-[#f3d4a4]">
              <ElliotMark size={14} /> {t.compare.elliotLabel}
            </span>
          </div>
          <ul>
            {t.compare.rows.map((r) => (
              <li key={r.topic} className="grid gap-2 border-b border-white/[0.07] px-7 py-5 last:border-b-0 md:grid-cols-[0.55fr_1fr_1.35fr] md:items-center md:gap-6">
                <span className="text-[15px] font-semibold text-white">{r.topic}</span>
                <span className="text-[14.5px] leading-snug text-white/50">
                  <span className="sr-only">{t.compare.genericLabel}: </span>
                  {r.generic}
                </span>
                <span className="flex gap-2.5 text-[14.5px] leading-snug text-white">
                  <span className="mt-0.5 text-[#e8c08e]">
                    <Check />
                  </span>
                  <span>
                    <span className="sr-only">{t.compare.elliotLabel}: </span>
                    {r.elliot}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div className="mx-auto mt-10 max-w-5xl rounded-[20px] border border-dashed border-white/15 px-7 py-6">
          <p className="flex items-center gap-3 text-[15px] font-semibold text-white">
            {t.roadmap.title} <StatusBadge status="planned" locale={locale} />
          </p>
          <p className="mt-2 text-[14.5px] text-slate-600">{t.roadmap.text}</p>
          <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-[14.5px] text-white/70">
            {t.roadmap.items.map((x) => (
              <li key={x}>· {x}</li>
            ))}
          </ul>
        </div>
      </Section>

      <Security locale={locale} />
      <ClosingCTA locale={locale} where="features" />
    </>
  );
}
