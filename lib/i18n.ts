// Minimal two-language setup: English at "/", Polish under "/pl".
// No i18n library: plain objects are enough. Every page exists in both
// languages (PAGE_TWINS); app/sitemap.ts is built from the same list.

export type Locale = "en" | "pl";

export function localeFromPath(pathname: string | null | undefined): Locale {
  if (!pathname) return "en";
  return pathname === "/pl" || pathname.startsWith("/pl/") ? "pl" : "en";
}

/** Pages that exist in both languages, so the language switch lands on the twin. */
export const PAGE_TWINS: [en: string, pl: string][] = [
  ["/", "/pl"],
  ["/product", "/pl/produkt"],
  ["/how-it-works", "/pl/jak-to-dziala"],
  ["/industries/real-estate", "/pl/nieruchomosci"],
  ["/managed-advertising", "/pl/obsluga-reklam"],
  ["/contact", "/pl/kontakt"],
  ["/book", "/pl/rezerwacja"],
  ["/demo", "/pl/demo"],
  ["/privacy", "/pl/prywatnosc"],
  ["/terms", "/pl/regulamin"],
];

export function twinPath(pathname: string, target: Locale): string {
  const current = localeFromPath(pathname);
  if (current === target) return pathname;
  const match = PAGE_TWINS.find(([en, pl]) => (current === "en" ? en : pl) === pathname);
  if (match) return target === "en" ? match[0] : match[1];
  return target === "en" ? "/" : "/pl";
}

export const UI = {
  en: {
    nav: [
      { href: "/product", label: "Product" },
      { href: "/how-it-works", label: "How it works" },
      { href: "/industries/real-estate", label: "Real estate" },
      { href: "/managed-advertising", label: "Advertising" },
      { href: "/#pricing", label: "Pricing" },
      { href: "/contact", label: "Contact" },
    ],
    talk: "Talk to Elliot",
    book: "Request a demo",
    signIn: "Sign in",
    bookHref: "/book",
    home: "/",
    menuOpen: "Open menu",
    menuClose: "Close menu",
    switchLabel: "Polski",
    switchAria: "Przełącz na język polski",
    footer: {
      tagline:
        "Revenue operations for real estate agencies: Elliot keeps every enquiry moving, from the first message to the viewing and the agent's follow-up.",
      columns: [
        {
          title: "Product",
          links: [
            { href: "/product", label: "Overview" },
            { href: "/how-it-works", label: "How it works" },
            { href: "/industries/real-estate", label: "Real estate" },
            { href: "/managed-advertising", label: "Managed advertising" },
            { href: "/#pricing", label: "Pricing" },
          ],
        },
        {
          title: "Get in touch",
          links: [
            { href: "/book", label: "Book a call" },
            { href: "/demo", label: "Live demo" },
            { href: "/contact", label: "Contact form" },
          ],
        },
        {
          title: "Legal",
          links: [
            { href: "/privacy", label: "Privacy policy" },
            { href: "/terms", label: "Terms of use" },
          ],
        },
      ],
      operator: "Made in Poland.",
    },
  },
  pl: {
    nav: [
      { href: "/pl/produkt", label: "Produkt" },
      { href: "/pl/jak-to-dziala", label: "Jak to działa" },
      { href: "/pl/nieruchomosci", label: "Nieruchomości" },
      { href: "/pl/obsluga-reklam", label: "Reklamy" },
      { href: "/pl#cennik", label: "Cennik" },
      { href: "/pl/kontakt", label: "Kontakt" },
    ],
    talk: "Porozmawiaj z Elliotem",
    book: "Umów prezentację",
    signIn: "Zaloguj się",
    bookHref: "/pl/rezerwacja",
    home: "/pl",
    menuOpen: "Otwórz menu",
    menuClose: "Zamknij menu",
    switchLabel: "English",
    switchAria: "Switch to English",
    footer: {
      tagline:
        "Obsługa sprzedaży dla biur nieruchomości: Elliot prowadzi każde zapytanie, od pierwszej wiadomości po prezentację i kontakt agenta.",
      columns: [
        {
          title: "Produkt",
          links: [
            { href: "/pl/produkt", label: "Przegląd" },
            { href: "/pl/jak-to-dziala", label: "Jak to działa" },
            { href: "/pl/nieruchomosci", label: "Nieruchomości" },
            { href: "/pl/obsluga-reklam", label: "Obsługa reklam" },
            { href: "/pl#cennik", label: "Cennik" },
          ],
        },
        {
          title: "Kontakt",
          links: [
            { href: "/pl/rezerwacja", label: "Umów rozmowę" },
            { href: "/pl/demo", label: "Demo na żywo" },
            { href: "/pl/kontakt", label: "Formularz kontaktowy" },
          ],
        },
        {
          title: "Informacje prawne",
          links: [
            { href: "/pl/prywatnosc", label: "Polityka prywatności" },
            { href: "/pl/regulamin", label: "Regulamin" },
          ],
        },
      ],
      operator: "Stworzone w Polsce.",
    },
  },
} as const;
