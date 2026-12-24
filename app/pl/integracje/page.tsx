import type { Metadata } from "next";
import IntegrationsPage from "@/components/pages/IntegrationsPage";
import { PAGES } from "@/lib/content/pages";

export const metadata: Metadata = {
  title: { absolute: `${PAGES.pl.integrations.meta.title} · Elliot` },
  description: PAGES.pl.integrations.meta.description,
  alternates: { canonical: "/pl/integracje", languages: { en: "/integrations", pl: "/pl/integracje" } },
  openGraph: { title: `${PAGES.pl.integrations.meta.title} · Elliot`, description: PAGES.pl.integrations.meta.description, locale: "pl_PL", url: "/pl/integracje" },
};

export default function Page() {
  return <IntegrationsPage locale="pl" />;
}
