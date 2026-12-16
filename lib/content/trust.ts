// Homepage sections that answer "why trust this?": how Elliot differs from a
// generic chatbot, what it costs, and who is behind it.
//
// Only capabilities marked "live" in lib/capabilities.ts are claimed here.
// WhatsApp, ASARI and email attachments are still "testing", so they are left
// out until they are live. Prices come from PRICING in lib/site.ts.

import { assertSameShape } from "@/lib/capabilities";
import type { Locale } from "@/lib/i18n";

type Content = {
  compare: {
    eyebrow: string;
    title: string;
    lead: string;
    genericLabel: string;
    elliotLabel: string;
    rows: { topic: string; generic: string; elliot: string }[];
    demoTitle: string;
    demoText: string;
    demoButton: string;
  };
  pricing: {
    eyebrow: string;
    title: string;
    lead: string;
    planName: string;
    from: string;
    perMonth: string;
    setupLabel: string;
    setupNote: string;
    includedTitle: string;
    included: string[];
    setupTitle: string;
    setupItems: string[];
    note: string;
    primary: string;
    secondary: string;
  };
  founder: {
    eyebrow: string;
    title: string;
    photoAlt: string;
    role: string;
    paragraphs: string[];
    linkedin: string;
    book: string;
  };
};

export const TRUST: Record<Locale, Content> = {
  en: {
    compare: {
      eyebrow: "Why Elliot",
      title: "Not another website chatbot.",
      lead: "A typical chatbot collects a name and says someone will be in touch. Elliot does the work that gets the client to a viewing.",
      genericLabel: "Typical chatbot",
      elliotLabel: "Elliot",
      rows: [
        { topic: "Answers", generic: "A script or a general FAQ", elliot: "Your own listings, fees and FAQs, and it says so when it doesn't know" },
        { topic: "Leads", generic: "Collects a name and an email", elliot: "Asks about budget, area, timing and financing, and scores each lead hot, warm or cold" },
        { topic: "Properties", generic: "“An agent will get back to you”", elliot: "Shows up to three matching listings from your stock, and never invents one" },
        { topic: "Viewings", generic: "Sends a booking link", elliot: "Books the free agent in their own Google Calendar, confirms by email and reminds the day before" },
        { topic: "Sellers", generic: "Treats every message the same", elliot: "Recognises sellers and landlords, alerts an agent and books a valuation visit" },
        { topic: "Your team", generic: "Runs on its own", elliot: "Your agents approve follow-ups, see every conversation and can step in at any time" },
        { topic: "Built for", generic: "Any business", elliot: "Estate agencies in Poland, replying in the language the client writes in" },
      ],
      demoTitle: "See it for yourself.",
      demoText: "Play a client of a sample Warsaw agency: ask about flats and book a viewing. It takes a minute.",
      demoButton: "Try the live demo",
    },
    pricing: {
      eyebrow: "Pricing",
      title: "One plan. Set up with you.",
      lead: "A monthly fee and a one-off setup. The final price depends on the size of your agency and is agreed in writing before anything starts.",
      planName: "Elliot for your agency",
      from: "from",
      perMonth: "/ month",
      setupLabel: "one-off setup from",
      setupNote: "Net prices. VAT is added where it applies.",
      includedTitle: "Every month",
      included: [
        "Website chat and email, answered day and night",
        "Answers from your listings, fees and FAQs",
        "Lead qualification and listing matching",
        "Viewings and valuation visits booked into your agents' Google Calendars",
        "Confirmations, reminders and follow-up emails",
        "Handover to your team, and a dashboard for every agent",
        "Leads sent to your CRM (webhook, Zapier or Make)",
      ],
      setupTitle: "The setup",
      setupItems: [
        "We map how enquiries reach you today",
        "We import and check your listings",
        "We set your rules, calendars and who gets which leads",
        "You test the whole journey before any client sees it",
      ],
      note: "Want to see it first? The 15-minute intro call is free, and so is the live demo.",
      primary: "Book an intro call",
      secondary: "Try the live demo",
    },
    founder: {
      eyebrow: "Who's behind Elliot",
      title: "You'll work with me directly.",
      photoAlt: "Donnovan Rinomhota, founder of Elliot",
      role: "Founder · Warsaw",
      paragraphs: [
        "I'm Donnovan, and I build Elliot in Warsaw. Property enquiries often arrive in the evening and at weekends, when nobody at the agency can answer, and by Monday many of those clients have already booked a viewing somewhere else.",
        "Elliot takes over the first, repetitive part of every enquiry, so your agents spend their time with people who are ready to view, buy, rent or sell.",
        "When you choose Elliot, you don't get a ticket system. You get me: I set it up with your team, I look at the conversations with you, and I fix what needs fixing.",
      ],
      linkedin: "Connect on LinkedIn",
      book: "Book a call with me",
    },
  },
  pl: {
    compare: {
      eyebrow: "Dlaczego Elliot",
      title: "To nie jest kolejny chatbot na stronie.",
      lead: "Typowy chatbot zbiera imię i obiecuje, że ktoś się odezwie. Elliot wykonuje pracę, która doprowadza klienta do prezentacji.",
      genericLabel: "Typowy chatbot",
      elliotLabel: "Elliot",
      rows: [
        { topic: "Odpowiedzi", generic: "Skrypt albo ogólne FAQ", elliot: "Twoje oferty, opłaty i FAQ, a gdy czegoś nie wie, mówi to wprost" },
        { topic: "Klienci", generic: "Zbiera imię i e-mail", elliot: "Pyta o budżet, lokalizację, termin i finansowanie i ocenia klienta: gorący, ciepły lub zimny" },
        { topic: "Oferty", generic: "„Agent się z Panem skontaktuje”", elliot: "Pokazuje do trzech pasujących ofert z Twojej bazy i nigdy nie wymyśla nieruchomości" },
        { topic: "Prezentacje", generic: "Wysyła link do rezerwacji", elliot: "Rezerwuje wolnego agenta w jego kalendarzu Google, potwierdza e-mailem i przypomina dzień wcześniej" },
        { topic: "Sprzedający", generic: "Każdą wiadomość traktuje tak samo", elliot: "Rozpoznaje sprzedających i wynajmujących, powiadamia agenta i umawia wizytę wyceniającą" },
        { topic: "Twój zespół", generic: "Działa sam", elliot: "Agenci akceptują przypomnienia, widzą każdą rozmowę i mogą ją przejąć w każdej chwili" },
        { topic: "Dla kogo", generic: "Dla każdej firmy", elliot: "Dla biur nieruchomości w Polsce, w języku, w którym pisze klient" },
      ],
      demoTitle: "Sprawdź sam.",
      demoText: "Wciel się w klienta przykładowego biura z Warszawy: zapytaj o mieszkania i umów prezentację. To zajmie minutę.",
      demoButton: "Wypróbuj demo na żywo",
    },
    pricing: {
      eyebrow: "Cennik",
      title: "Jeden plan. Wdrażany razem z Tobą.",
      lead: "Miesięczny abonament i jednorazowe wdrożenie. Ostateczna cena zależy od wielkości biura i ustalamy ją na piśmie, zanim cokolwiek ruszy.",
      planName: "Elliot dla Twojego biura",
      from: "od",
      perMonth: "/ miesiąc",
      setupLabel: "jednorazowe wdrożenie od",
      setupNote: "Ceny netto. VAT doliczamy, jeśli ma zastosowanie.",
      includedTitle: "Co miesiąc",
      included: [
        "Czat na stronie i e-mail, z odpowiedzią w dzień i w nocy",
        "Odpowiedzi z Twoich ofert, opłat i FAQ",
        "Kwalifikacja klientów i dopasowanie ofert",
        "Prezentacje i wizyty wyceniające w kalendarzach Google agentów",
        "Potwierdzenia, przypomnienia i e-maile follow-up",
        "Przekazanie rozmowy zespołowi i panel dla każdego agenta",
        "Klienci przesyłani do Twojego CRM (webhook, Zapier lub Make)",
      ],
      setupTitle: "Wdrożenie",
      setupItems: [
        "Sprawdzamy, jak dziś trafiają do Ciebie zapytania",
        "Importujemy i sprawdzamy Twoje oferty",
        "Ustawiamy zasady, kalendarze i podział klientów",
        "Testujesz całą ścieżkę, zanim zobaczy ją jakikolwiek klient",
      ],
      note: "Chcesz najpierw zobaczyć? 15-minutowa rozmowa wstępna jest bezpłatna, tak jak demo na żywo.",
      primary: "Umów rozmowę wstępną",
      secondary: "Wypróbuj demo na żywo",
    },
    founder: {
      eyebrow: "Kto stoi za Elliotem",
      title: "Pracujesz bezpośrednio ze mną.",
      photoAlt: "Donnovan Rinomhota, twórca Elliota",
      role: "Założyciel · Warszawa",
      paragraphs: [
        "Nazywam się Donnovan i tworzę Elliota w Warszawie. Zapytania o nieruchomości często przychodzą wieczorem i w weekendy, gdy nikt w biurze nie może odpowiedzieć, a do poniedziałku wielu z tych klientów umawia się już na prezentację gdzie indziej.",
        "Elliot przejmuje pierwszą, powtarzalną część każdego zapytania, żeby Twoi agenci poświęcali czas osobom gotowym obejrzeć, kupić, wynająć lub sprzedać.",
        "Wybierając Elliota, nie dostajesz systemu zgłoszeń. Dostajesz mnie: wdrażam go z Twoim zespołem, razem przeglądamy rozmowy i poprawiam to, co trzeba.",
      ],
      linkedin: "Połącz się na LinkedIn",
      book: "Umów rozmowę ze mną",
    },
  },
};

assertSameShape("trust", TRUST.en, TRUST.pl);
