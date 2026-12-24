import PageHero from "@/components/sections/PageHero";
import { ButtonLink } from "@/components/ui/Button";
import { Section } from "@/components/site/Section";
import { PAGES } from "@/lib/content/pages";
import { CONTACT_EMAIL } from "@/lib/site";
import { UI, type Locale } from "@/lib/i18n";

const CONTACT = { en: "/contact", pl: "/pl/kontakt" };

// About: what Elliot is, how we work and where. No personal details by choice.
export default function AboutPage({ locale }: { locale: Locale }) {
  const t = PAGES[locale].about;
  const ui = UI[locale];
  return (
    <>
      <PageHero eyebrow={t.hero.eyebrow} title={t.hero.title} description={t.hero.description} />

      <Section rule={false}>
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] lg:gap-16">
          <h2 className="text-[1.9rem] font-semibold tracking-[-0.03em] text-white">{t.what.title}</h2>
          <div className="space-y-5 text-[17px] leading-relaxed text-white/75">
            {t.what.text.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
        </div>
      </Section>

      <Section tone="ink">
        <h2 className="text-[1.9rem] font-semibold tracking-[-0.03em] text-white">{t.principles.title}</h2>
        <ul className="mt-10 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-4">
          {t.principles.items.map((p, i) => (
            <li key={p.title} className="border-t border-white/[0.09] py-7">
              <span className="text-gold text-[13px] font-semibold tracking-[0.14em]">0{i + 1}</span>
              <h3 className="mt-3 text-[17px] font-semibold text-white">{p.title}</h3>
              <p className="mt-2 text-[14.5px] leading-relaxed text-slate-600">{p.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section>
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="text-[1.9rem] font-semibold tracking-[-0.03em] text-white">{t.where.title}</h2>
            <p className="mt-4 max-w-xl text-[17px] leading-relaxed text-white/75">{t.where.text}</p>
          </div>
          <div className="surface rounded-[24px] p-8">
            <h2 className="text-[1.4rem] font-semibold text-white">{t.contact.title}</h2>
            <p className="mt-3 text-[15.5px] leading-relaxed text-slate-600">{t.contact.text}</p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href={ui.bookHref} arrow data-track="book_demo_click" data-track-where="about">
                {t.contact.book}
              </ButtonLink>
              <ButtonLink href={CONTACT[locale]} variant="secondary" data-track="contact_click" data-track-where="about">
                {t.contact.write}
              </ButtonLink>
            </div>
            <a href={`mailto:${CONTACT_EMAIL}`} className="mt-6 inline-block text-[14.5px] font-medium text-white/75 underline-offset-4 hover:text-white hover:underline">
              {CONTACT_EMAIL}
            </a>
          </div>
        </div>
      </Section>
    </>
  );
}
