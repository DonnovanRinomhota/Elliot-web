// Copy for the How-it-works page and the data-and-trust section of the
// Features page, in both languages. Statuses: lib/capabilities.ts.

import type { Locale } from "@/lib/i18n";
import { assertSameShape, resolveStatuses } from "@/lib/capabilities";
import type { ScreenKey } from "@/lib/content/screens";

type Heading = { eyebrow: string; title: string; description: string };

type Content = {
  security: Heading & { points: { title: string; detail: string }[] };
  howMeta: { title: string; description: string };
  howHero: Heading;
  steps: Heading & { items: { title: string; detail: string }[] };
  lifecycle: Heading & {
    stages: { title: string; detail: string }[];
    exampleLabel: string;
    example: { label: string; text: string }[];
    /** Words inside the pictures of the example. */
    exampleVisual: {
      booking: string;
      bookingValue: string;
      calendar: string;
      calendarValue: string;
      from: string;
      to: string;
      notified: string;
    };
  };
  dashboard: Heading & { screenAlt: string; caption: string };
};

const RAW: Record<Locale, Content> = {
  en: {
    security: {
      eyebrow: "Data and trust",
      title: "Your clients' details, handled carefully.",
      description: "Agencies hold sensitive information. Elliot is built so it stays yours.",
      points: [
        { title: "Your data, kept apart", detail: "Each agency's data is separated from every other agency's by the database itself, not just by the app." },
        { title: "Clients know it's an AI", detail: "Elliot says it's an AI assistant from the first message and passes clients to a person whenever they ask." },
        { title: "Files stay private", detail: "Documents clients email are stored privately, and only your team can open them." },
        { title: "Everything on record", detail: "Every message, booking and hand-over is saved, so you can check what Elliot said and did." },
        { title: "You see every visit", detail: "If the Elliot team opens your dashboard to help, you see when and what they looked at." },
        { title: "GDPR", detail: "You remain the controller of your clients' data; we process it for you under a data processing agreement. Details are in the privacy policy." },
      ],
    },
    howMeta: {
      title: "How It Works",
      description: "How Elliot is set up for an estate agency: connect your channels and calendars, teach it your listings, set the rules, and go live.",
    },
    howHero: {
      eyebrow: "How it works",
      title: "From first call to answering your clients.",
      description: "Setting Elliot up is closer to onboarding a new colleague than installing software. We do it with you, and Elliot is usually ready within days.",
    },
    steps: {
      eyebrow: "How it works",
      title: "Eight steps, done with you.",
      description: "We set Elliot up with you, and once it is live it answers around the clock.",
      items: [
        { title: "Map your workflow", detail: "How enquiries reach you today, who handles what, and where they get stuck." },
        { title: "Connect your channels", detail: "Your website chat and email inbox, and WhatsApp[[whatsapp]] if you use it." },
        { title: "Import and check listings", detail: "From a spreadsheet or ASARI CRM[[asari]]. We check prices, areas and availability come through correctly." },
        { title: "Set knowledge and rules", detail: "Your fees, areas and FAQs, what Elliot does on its own and what waits for your approval." },
        { title: "Connect calendars and owners", detail: "Your agents' Google Calendars, who takes viewings and who gets which leads." },
        { title: "Test the whole journey", detail: "You try it as a client would, from the first message to a booked viewing, before any client talks to Elliot." },
        { title: "Go live", detail: "Elliot starts answering your clients on the channels you've chosen." },
        { title: "Monitor and improve", detail: "We review conversations with you and adjust answers and rules as you go." },
      ],
    },
    lifecycle: {
      eyebrow: "Before and after go-live",
      title: "Set up. Try. Go live. Review.",
      description: "Elliot isn't switched on blind: you try it with your own listings first.",
      stages: [
        { title: "Set up", detail: "We load your listings, fees and FAQs and set the rules with you." },
        { title: "Try", detail: "You ask Elliot what your clients would ask, before any client talks to it." },
        { title: "Go live", detail: "Elliot is switched on for your website chat and email, and WhatsApp[[whatsapp]] where connected." },
        { title: "Review", detail: "Read any conversation, see the leads and viewings, and tell us what to adjust." },
      ],
      exampleLabel: "Example: what one message sets in motion",
      example: [
        { label: "Client", text: "“Can I move my viewing to Friday?”" },
        { label: "Elliot checks", text: "the client's booking and the agent's calendar" },
        { label: "Elliot does", text: "moves the viewing to Friday 14:00, updates the calendar, tells the agent" },
        { label: "Elliot replies", text: "“Done. Your viewing is now on Friday at 14:00.”" },
      ],
      exampleVisual: {
        booking: "Booking",
        bookingValue: "Thu 17:00 · ul. Puławska 145",
        calendar: "Ola's calendar",
        calendarValue: "Fri 14:00 is free",
        from: "Thu 17:00",
        to: "Fri 14:00",
        notified: "Ola notified",
      },
    },
    dashboard: {
      eyebrow: "After go-live",
      title: "Everything Elliot does, in one place.",
      description: "Your team sees every conversation, lead and viewing Elliot handles. The dashboard is in English.",
      screenAlt: "The Elliot dashboard's overview, with sample data",
      caption: "Real Elliot dashboard, shown with sample data.",
    },
  },

  pl: {
    security: {
      eyebrow: "Dane i zaufanie",
      title: "Dane Twoich klientów pod dobrą opieką.",
      description: "Biura przechowują wrażliwe informacje. Elliot jest zbudowany tak, by pozostały Twoje.",
      points: [
        { title: "Twoje dane, oddzielone", detail: "Dane każdego biura są oddzielone od danych pozostałych na poziomie samej bazy danych, a nie tylko aplikacji." },
        { title: "Klient wie, że to AI", detail: "Elliot od pierwszej wiadomości mówi, że jest asystentem AI, i przekazuje klienta człowiekowi, gdy tylko ten o to poprosi." },
        { title: "Pliki pozostają prywatne", detail: "Dokumenty przesyłane przez klientów e-mailem są przechowywane prywatnie i tylko Twój zespół może je otworzyć." },
        { title: "Wszystko zapisane", detail: "Każda wiadomość, rezerwacja i przekazanie są zapisane, więc sprawdzisz, co Elliot powiedział i zrobił." },
        { title: "Widzisz każdą wizytę", detail: "Jeśli zespół Elliota otworzy Twój panel, żeby pomóc, widzisz, kiedy to zrobił i co oglądał." },
        { title: "RODO", detail: "Pozostajesz administratorem danych swoich klientów; przetwarzamy je dla Ciebie na podstawie umowy powierzenia. Szczegóły są w polityce prywatności." },
      ],
    },
    howMeta: {
      title: "Jak to działa",
      description: "Jak wygląda wdrożenie Elliota w biurze nieruchomości: podłączenie kanałów i kalendarzy, nauka ofert, ustalenie zasad i start.",
    },
    howHero: {
      eyebrow: "Jak to działa",
      title: "Od pierwszej rozmowy do odpowiadania Twoim klientom.",
      description: "Wdrożenie Elliota bardziej przypomina wprowadzenie nowego pracownika niż instalację programu. Robimy to razem z Tobą, a Elliot jest zwykle gotowy w kilka dni.",
    },
    steps: {
      eyebrow: "Jak to działa",
      title: "Osiem kroków, razem z Tobą.",
      description: "Konfigurujemy Elliota razem z Tobą, a po uruchomieniu odpowiada przez całą dobę.",
      items: [
        { title: "Mapa procesu", detail: "Jak dziś trafiają do Ciebie zapytania, kto czym się zajmuje i gdzie sprawy utykają." },
        { title: "Podłączenie kanałów", detail: "Czat na stronie i skrzynka e-mail, a także WhatsApp[[whatsapp]], jeśli z niego korzystasz." },
        { title: "Import i sprawdzenie ofert", detail: "Z arkusza lub z ASARI CRM[[asari]]. Sprawdzamy, czy ceny, lokalizacje i dostępność wczytują się poprawnie." },
        { title: "Wiedza i zasady", detail: "Twoje opłaty, lokalizacje i FAQ, co Elliot robi sam, a co czeka na Twoją zgodę." },
        { title: "Kalendarze i opiekunowie", detail: "Kalendarze Google agentów, kto prowadzi prezentacje i kto dostaje których klientów." },
        { title: "Test całej ścieżki", detail: "Sprawdzasz Elliota jak klient, od pierwszej wiadomości po umówioną prezentację, zanim porozmawia z nim jakikolwiek klient." },
        { title: "Start", detail: "Elliot zaczyna odpowiadać Twoim klientom w wybranych kanałach." },
        { title: "Obserwacja i poprawki", detail: "Razem przeglądamy rozmowy i na bieżąco poprawiamy odpowiedzi i zasady." },
      ],
    },
    lifecycle: {
      eyebrow: "Przed startem i po nim",
      title: "Konfiguracja. Próba. Start. Przegląd.",
      description: "Elliot nie jest włączany w ciemno: najpierw wypróbujesz go na własnych ofertach.",
      stages: [
        { title: "Konfiguracja", detail: "Wczytujemy Twoje oferty, opłaty i najczęstsze pytania i ustalamy z Tobą zasady." },
        { title: "Próba", detail: "Zadajesz Elliotowi pytania, jakie zadają Twoi klienci, zanim porozmawia z nim jakikolwiek klient." },
        { title: "Start", detail: "Elliot zostaje włączony na czacie na stronie i w e-mailu, a tam, gdzie jest podłączony, także na WhatsAppie[[whatsapp]]." },
        { title: "Przegląd", detail: "Czytasz dowolną rozmowę, widzisz klientów i prezentacje i mówisz nam, co poprawić." },
      ],
      exampleLabel: "Przykład: co uruchamia jedna wiadomość",
      example: [
        { label: "Klient", text: "„Czy mogę przenieść prezentację na piątek?”" },
        { label: "Elliot sprawdza", text: "rezerwację klienta i kalendarz agenta" },
        { label: "Elliot robi", text: "przenosi prezentację na piątek 14:00, aktualizuje kalendarz, informuje agenta" },
        { label: "Elliot odpowiada", text: "„Gotowe. Prezentacja jest teraz w piątek o 14:00.”" },
      ],
      exampleVisual: {
        booking: "Rezerwacja",
        bookingValue: "czw. 17:00 · ul. Puławska 145",
        calendar: "Kalendarz Oli",
        calendarValue: "pt. 14:00 jest wolne",
        from: "czw. 17:00",
        to: "pt. 14:00",
        notified: "Ola powiadomiona",
      },
    },
    dashboard: {
      eyebrow: "Po starcie",
      title: "Wszystko, co robi Elliot, w jednym miejscu.",
      description: "Twój zespół widzi każdą rozmowę, klienta i prezentację, którymi zajmuje się Elliot. Panel jest po angielsku.",
      screenAlt: "Przegląd w panelu Elliota, na danych przykładowych",
      caption: "Prawdziwy panel Elliota, na danych przykładowych.",
    },
  },
};

assertSameShape("product", RAW.en, RAW.pl);

export const PRODUCT: Record<Locale, Content> = {
  en: resolveStatuses(RAW.en, "en"),
  pl: resolveStatuses(RAW.pl, "pl"),
};
