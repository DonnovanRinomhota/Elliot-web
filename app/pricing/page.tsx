import type { Metadata } from "next";
import PricingPage from "@/components/pages/PricingPage";
import { PAGES } from "@/lib/content/pages";

export const metadata: Metadata = {
  title: PAGES.en.pricing.meta.title,
  description: PAGES.en.pricing.meta.description,
  alternates: { canonical: "/pricing", languages: { en: "/pricing", pl: "/pl/cennik" } },
  openGraph: { title: `${PAGES.en.pricing.meta.title} · Elliot`, description: PAGES.en.pricing.meta.description, url: "/pricing" },
};

export default function Page() {
  return <PricingPage locale="en" />;
}
