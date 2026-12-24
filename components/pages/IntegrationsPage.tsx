import PageHero from "@/components/sections/PageHero";
import ClosingCTA from "@/components/site/ClosingCTA";
import { Section } from "@/components/site/Section";
import { IconTile } from "@/components/home/HomeIcon";
import { PAGES } from "@/lib/content/pages";
import { statusOf } from "@/lib/capabilities";
import type { Locale } from "@/lib/i18n";

// Integrations: the connections agencies can use today. Anything in testing or
// planned stays out until lib/capabilities.ts marks it "live".
export default function IntegrationsPage({ locale }: { locale: Locale }) {
  const t = PAGES[locale].integrations;
  const groups = t.groups
    .map((g) => ({ ...g, items: g.items.filter((item) => statusOf(item.cap) === "live") }))
    .filter((g) => g.items.length > 0);
  return (
    <>
      <PageHero eyebrow={t.hero.eyebrow} title={t.hero.title} description={t.hero.description} />

      <Section rule={false}>
        <div className="space-y-16">
          {groups.map((g) => (
            <div key={g.title} className="grid gap-6 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] lg:gap-14">
              <div>
                <h2 className="text-[1.6rem] font-semibold tracking-[-0.025em] text-white">{g.title}</h2>
                <p className="mt-2 text-[15px] leading-relaxed text-slate-600">{g.text}</p>
              </div>
              <ul className="grid gap-3 sm:grid-cols-2">
                {g.items.map((item) => (
                  <li key={item.name} className="surface flex gap-4 rounded-[18px] p-5">
                    <IconTile name={item.icon} size="sm" />
                    <span className="min-w-0">
                      <span className="block text-[15.5px] font-semibold text-white">{item.name}</span>
                      <span className="mt-1 block text-[14px] leading-snug text-slate-600">{item.text}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="surface mt-20 rounded-[22px] p-7 md:p-9 lg:max-w-3xl">
          <h2 className="text-[1.3rem] font-semibold text-white">{t.other.title}</h2>
          <p className="mt-3 text-[15px] leading-relaxed text-slate-600">{t.other.text}</p>
        </div>
      </Section>

      <ClosingCTA locale={locale} where="integrations" />
    </>
  );
}
