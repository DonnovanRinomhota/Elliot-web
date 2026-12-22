import type { Metadata } from "next";
import PageHero from "@/components/sections/PageHero";
import DemoRequestForm from "@/components/DemoRequestForm";
import { CONTACT_EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "Kontakt · Elliot" },
  description: "Opowiedz nam o swoim biurze i umów krótką prezentację Elliota skonfigurowanego pod Twoje oferty.",
  alternates: { canonical: "/pl/kontakt", languages: { en: "/contact", pl: "/pl/kontakt" } },
};

export default function Page() {
  return (
    <>
      <PageHero
        eyebrow="Kontakt"
        title="Napisz do nas."
        description="Napisz kilka słów o swoim biurze, a odezwiemy się. Wolisz od razu wybrać termin? Umów rozmowę na stronie rezerwacji."
      />
      <section className="section-light pb-24 pt-14">
        <div className="container-content max-w-2xl">
          <DemoRequestForm locale="pl" />
          <p className="mt-8 text-center text-[15px] text-slate-600">
            Wolisz e-mail? Napisz na{" "}
            <a href={`mailto:${CONTACT_EMAIL}`} className="font-semibold text-[#8a5a2b] underline underline-offset-4">
              {CONTACT_EMAIL}
            </a>
          </p>
        </div>
      </section>
    </>
  );
}
