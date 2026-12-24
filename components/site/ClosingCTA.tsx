import { ButtonLink } from "@/components/ui/Button";
import { ElliotMark } from "@/components/ElliotLogoArt";
import { HOME } from "@/lib/content/home";
import { UI, type Locale } from "@/lib/i18n";

const CONTACT = { en: "/contact", pl: "/pl/kontakt" };

// The last section of the inner pages: the same invitation as the homepage's.
export default function ClosingCTA({ locale, where }: { locale: Locale; where: string }) {
  const t = HOME[locale].cta;
  const ui = UI[locale];
  return (
    <section className="relative overflow-hidden py-24 md:py-32">
      <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,#060c18_0%,#0a1a36_100%)]" />
      <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(760px_380px_at_50%_100%,rgba(47,107,255,0.2),transparent_70%)]" />
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="container-content relative max-w-3xl text-center">
        <ElliotMark size={44} className="mx-auto" />
        <h2 className="mt-7 text-balance text-[2.1rem] font-semibold leading-[1.08] tracking-[-0.035em] text-white md:text-[3rem]">{t.title}</h2>
        <p className="mx-auto mt-5 max-w-xl text-[17px] leading-relaxed text-white/70">{t.lead}</p>
        <div className="mt-9 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center sm:gap-4">
          <ButtonLink href={ui.bookHref} size="lg" arrow data-track="book_demo_click" data-track-where={where}>
            {t.primary}
          </ButtonLink>
          <ButtonLink href={CONTACT[locale]} variant="secondary" size="lg" data-track="contact_click" data-track-where={where}>
            {t.secondary}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
