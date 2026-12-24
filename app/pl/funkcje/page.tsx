import type { Metadata } from "next";
import FeaturesPage from "@/components/pages/FeaturesPage";
import { PAGES } from "@/lib/content/pages";

export const metadata: Metadata = {
  title: { absolute: `${PAGES.pl.features.meta.title} · Elliot` },
  description: PAGES.pl.features.meta.description,
  alternates: { canonical: "/pl/funkcje", languages: { en: "/features", pl: "/pl/funkcje" } },
  openGraph: { title: `${PAGES.pl.features.meta.title} · Elliot`, description: PAGES.pl.features.meta.description, locale: "pl_PL", url: "/pl/funkcje" },
};

export default function Page() {
  return <FeaturesPage locale="pl" />;
}
