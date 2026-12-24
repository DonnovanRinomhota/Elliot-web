import type { Metadata } from "next";
import PricingPage from "@/components/pages/PricingPage";
import { PAGES } from "@/lib/content/pages";

export const metadata: Metadata = {
  title: { absolute: `${PAGES.pl.pricing.meta.title} · Elliot` },
  description: PAGES.pl.pricing.meta.description,
  alternates: { canonical: "/pl/cennik", languages: { en: "/pricing", pl: "/pl/cennik" } },
  openGraph: { title: `${PAGES.pl.pricing.meta.title} · Elliot`, description: PAGES.pl.pricing.meta.description, locale: "pl_PL", url: "/pl/cennik" },
};

export default function Page() {
  return <PricingPage locale="pl" />;
}
