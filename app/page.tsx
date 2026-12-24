import type { Metadata } from "next";
import HomePage from "@/components/home/HomePage";

export const metadata: Metadata = {
  title: { absolute: "Elliot: the AI front office for real estate agencies" },
  alternates: { canonical: "/", languages: { en: "/", pl: "/pl" } },
};

export default function Page() {
  return <HomePage locale="en" />;
}
