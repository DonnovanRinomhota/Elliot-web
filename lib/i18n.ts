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
  ["/features", "/pl/funkcje"],
  ["/integrations", "/pl/integracje"],
  ["/pricing", "/pl/cennik"],
  ["/about", "/pl/o-nas"],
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
      { href: "/features", label: "Features" },
      { href: "/integrations", label: "Integrations" },
      { href: "/pricing", label: "Pricing" },
      { href: "/about", label: "About" },
    ],
    talk: "Talk to Elliot",
    book: "Book a demo",
    signIn: "Sign in",
    bookHref: "/book",
    home: "/",
    menuOpen: "Open menu",
    menuClose: "Close menu",
    switchLabel: "Polski",
    switchAria: "Przełącz na język polski",
    footer: {
      tagline: "The AI front office for estate agencies: Elliot turns incoming property enquiries into qualified prospects and organised viewings.",
      columns: [
        {
          title: "Product",
          links: [
            { href: "/features", label: "Features" },
            { href: "/how-it-works", label: "How it works" },
            { href: "/integrations", label: "Integrations" },
            { href: "/pricing", label: "Pricing" },
            { href: "/demo", label: "Live demo" },
          ],
        },
        {
          title: "Company",
          links: [
            { href: "/about", label: "About" },
            { href: "/industries/real-estate", label: "For estate agencies" },
            { href: "/managed-advertising", label: "Managed advertising" },
            { href: "/book", label: "Book a demo" },
            { href: "/contact", label: "Contact" },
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
      operator: "Made in Warsaw, Poland.",
    },
  },
  pl: {
    nav: [
      { href: "/pl/funkcje", label: "Funkcje" },
      { href: "/pl/integracje", label: "Integracje" },
      { href: "/pl/cennik", label: "Cennik" },
      { href: "/pl/o-nas", label: "O nas" },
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
      tagline: "Recepcja AI dla biur nieruchomości: Elliot zamienia przychodzące zapytania w zakwalifikowanych klientów i umówione prezentacje.",
      columns: [
        {
          title: "Produkt",
          links: [
            { href: "/pl/funkcje", label: "Funkcje" },
            { href: "/pl/jak-to-dziala", label: "Jak to działa" },
            { href: "/pl/integracje", label: "Integracje" },
            { href: "/pl/cennik", label: "Cennik" },
            { href: "/pl/demo", label: "Demo na żywo" },
          ],
        },
        {
          title: "Firma",
          links: [
            { href: "/pl/o-nas", label: "O nas" },
            { href: "/pl/nieruchomosci", label: "Dla biur nieruchomości" },
            { href: "/pl/obsluga-reklam", label: "Obsługa reklam" },
            { href: "/pl/rezerwacja", label: "Umów prezentację" },
            { href: "/pl/kontakt", label: "Kontakt" },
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
      operator: "Stworzone w Warszawie.",
    },
  },
} as const;
