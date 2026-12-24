import type { Metadata } from "next";
import AboutPage from "@/components/pages/AboutPage";
import { PAGES } from "@/lib/content/pages";

export const metadata: Metadata = {
  title: { absolute: `${PAGES.pl.about.meta.title} · Elliot` },
  description: PAGES.pl.about.meta.description,
  alternates: { canonical: "/pl/o-nas", languages: { en: "/about", pl: "/pl/o-nas" } },
  openGraph: { title: `${PAGES.pl.about.meta.title} · Elliot`, description: PAGES.pl.about.meta.description, locale: "pl_PL", url: "/pl/o-nas" },
};

export default function Page() {
  return <AboutPage locale="pl" />;
}
