import PageHero from "@/components/sections/PageHero";
import ClosingCTA from "@/components/site/ClosingCTA";
import StatusBadge from "@/components/site/StatusBadge";
import { Section } from "@/components/site/Section";
import { IconTile } from "@/components/home/HomeIcon";
import { PAGES } from "@/lib/content/pages";
import { statusOf, type Status } from "@/lib/capabilities";
import type { Locale } from "@/lib/i18n";

// Integrations: every connection with its real status (lib/capabilities.ts).
export default function IntegrationsPage({ locale }: { locale: Locale }) {
  const t = PAGES[locale].integrations;
  return (
    <>
      <PageHero eyebrow={t.hero.eyebrow} title={t.hero.title} description={t.hero.description} />

      <Section rule={false}>
        <div className="space-y-16">
          {t.groups.map((g) => (
            <div key={g.title} className="grid gap-6 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] lg:gap-14">
              <div>
                <h2 className="text-[1.6rem] font-semibold tracking-[-0.025em] text-white">{g.title}</h2>
                <p className="mt-2 text-[15px] leading-relaxed text-slate-600">{g.text}</p>
              </div>
              <ul className="grid gap-3 sm:grid-cols-2">
                {g.items.map((item) => {
                  const status = statusOf(item.cap);
                  return (
                    <li key={item.name} className={`surface flex gap-4 rounded-[18px] p-5 ${status === "live" ? "" : "opacity-90"}`}>
                      <IconTile name={item.icon} size="sm" />
                      <span className="min-w-0">
                        <span className="block text-[15.5px] font-semibold text-white">{item.name}</span>
                        <span className="mt-1 block text-[14px] leading-snug text-slate-600">{item.text}</span>
                        <span className="mt-3 block">
                          <StatusBadge status={status} locale={locale} showLive />
                        </span>
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="ink">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="text-[1.6rem] font-semibold tracking-[-0.025em] text-white">{t.legendTitle}</h2>
            <dl className="mt-6 space-y-4">
              {(["live", "testing", "planned"] as Status[]).map((s) => (
                <div key={s} className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
                  <dt className="sm:w-40">
                    <StatusBadge status={s} locale={locale} showLive />
                  </dt>
                  <dd className="text-[14.5px] text-slate-600">{t.legend[s]}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="surface rounded-[22px] p-7">
            <h2 className="text-[1.3rem] font-semibold text-white">{t.other.title}</h2>
            <p className="mt-3 text-[15px] leading-relaxed text-slate-600">{t.other.text}</p>
          </div>
        </div>
      </Section>

      <ClosingCTA locale={locale} where="integrations" />
    </>
  );
}
