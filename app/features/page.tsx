import type { Metadata } from "next";
import FeaturesPage from "@/components/pages/FeaturesPage";
import { PAGES } from "@/lib/content/pages";

export const metadata: Metadata = {
  title: PAGES.en.features.meta.title,
  description: PAGES.en.features.meta.description,
  alternates: { canonical: "/features", languages: { en: "/features", pl: "/pl/funkcje" } },
  openGraph: { title: `${PAGES.en.features.meta.title} · Elliot`, description: PAGES.en.features.meta.description, url: "/features" },
};

export default function Page() {
  return <FeaturesPage locale="en" />;
}
