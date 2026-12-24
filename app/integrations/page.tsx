import type { Metadata } from "next";
import IntegrationsPage from "@/components/pages/IntegrationsPage";
import { PAGES } from "@/lib/content/pages";

export const metadata: Metadata = {
  title: PAGES.en.integrations.meta.title,
  description: PAGES.en.integrations.meta.description,
  alternates: { canonical: "/integrations", languages: { en: "/integrations", pl: "/pl/integracje" } },
  openGraph: { title: `${PAGES.en.integrations.meta.title} · Elliot`, description: PAGES.en.integrations.meta.description, url: "/integrations" },
};

export default function Page() {
  return <IntegrationsPage locale="en" />;
}
