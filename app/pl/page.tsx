import type { Metadata } from "next";
import HomePage from "@/components/home/HomePage";

export const metadata: Metadata = {
  title: { absolute: "Elliot: recepcja AI dla biur nieruchomości" },
  description:
    "Elliot to asystent AI dla biur nieruchomości: odpowiada na zapytania w dzień i w nocy, kwalifikuje kupujących i najemców, dopasowuje oferty i umawia prezentacje w kalendarzach agentów. Agenci zachowują kontrolę.",
  alternates: { canonical: "/pl", languages: { en: "/", pl: "/pl" } },
  openGraph: {
    title: "Elliot: więcej zapytań zamienionych w prezentacje",
    description: "Recepcja AI dla biur nieruchomości. Elliot odpowiada, kwalifikuje, dopasowuje oferty i umawia prezentacje, a agenci zamykają transakcje.",
    locale: "pl_PL",
    url: "/pl",
  },
};

export default function Page() {
  return <HomePage locale="pl" />;
}
