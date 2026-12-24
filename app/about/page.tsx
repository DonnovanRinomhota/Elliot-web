import type { Metadata } from "next";
import AboutPage from "@/components/pages/AboutPage";
import { PAGES } from "@/lib/content/pages";

export const metadata: Metadata = {
  title: PAGES.en.about.meta.title,
  description: PAGES.en.about.meta.description,
  alternates: { canonical: "/about", languages: { en: "/about", pl: "/pl/o-nas" } },
  openGraph: { title: `${PAGES.en.about.meta.title} · Elliot`, description: PAGES.en.about.meta.description, url: "/about" },
};

export default function Page() {
  return <AboutPage locale="en" />;
}
