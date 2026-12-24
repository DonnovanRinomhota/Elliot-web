// Copy for the Features, Integrations, Pricing and About pages, in both
// languages (December 2026 redesign).
//
// Every item that depends on a part of the product names it ("cap"), so the
// page can label what is still in testing or planned (lib/capabilities.ts).
// Nothing in testing is described as available.

import type { Locale } from "@/lib/i18n";
import { assertSameShape, type Capability } from "@/lib/capabilities";
import type { IconName } from "@/lib/content/home";
import type { ScreenKey } from "@/lib/content/screens";

type Meta = { title: string; description: string };
type Hero = { eyebrow: string; title: string; description: string };

type FeaturesContent = {
  meta: Meta;
  hero: Hero;
  jump: string;
  categories: {
    id: string;
    icon: IconName;
    title: string;
    text: string;
    screen: ScreenKey;
    screenAlt: string;
    items: { name: string; text: string; cap: Capability }[];
  }[];
  compare: { eyebrow: string; title: string; lead: string; genericLabel: string; elliotLabel: string; rows: { topic: string; generic: string; elliot: string }[] };
  roadmap: { title: string; text: string; items: string[] };
};

type IntegrationsContent = {
  meta: Meta;
  hero: Hero;
  groups: { title: string; text: string; items: { name: string; text: string; icon: IconName; cap: Capability }[] }[];
  legendTitle: string;
  legend: { live: string; testing: string; planned: string };
  other: { title: string; text: string };
};

type PricingContent = {
  meta: Meta;
  hero: Hero;
  plan: { name: string; tagline: string; from: string; perMonth: string; vat: string; includedTitle: string; included: string[] };
  setup: { name: string; tagline: string; from: string; oneOff: string; coversTitle: string; covers: string[] };
  primary: string;
  secondary: string;
  details: { q: string; a: string }[];
  integrationsLink: string;
};

type AboutContent = {
  meta: Meta;
  hero: Hero;
  what: { title: string; text: string[] };
  principles: { title: string; items: { title: string; text: string }[] };
  where: { title: string; text: string };
  contact: { title: string; text: string; book: string; write: string };
};

type Content = { features: FeaturesContent; integrations: IntegrationsContent; pricing: PricingContent; about: AboutContent };

const RAW: Record<Locale, Content> = {
  en: {
    features: {
      meta: {
        title: "Features: AI enquiry handling, lead qualification and viewing booking",
        description:
          "Everything Elliot does for estate agencies: answering property enquiries, qualifying buyers and renters, matching listings, booking viewings, follow-ups, the agent dashboard and human handover.",
      },
      hero: {
        eyebrow: "Features",
        title: "Everything Elliot does, in detail.",
        description: "Seven parts of one front office, from the first enquiry to the agent's handover. Anything still in testing or planned is labelled as such.",
      },
      jump: "Jump to",
      categories: [
        {
          id: "communication",
          icon: "chat",
          title: "AI customer communication",
          text: "Every enquiry gets a fast, accurate answer in your agency's name, day or night.",
          screen: "conversations",
          screenAlt: "The Elliot conversations view: client conversations by channel and an open chat. Sample data.",
          items: [
            { name: "Enquiry handling", text: "Replies in seconds to every message on your website chat or by email, at any hour.", cap: "answers" },
            { name: "Answers from your knowledge", text: "Uses your listings, fees, areas and FAQs. If it doesn't know, it says so and passes the question on.", cap: "answers" },
            { name: "Polish and English", text: "Replies in the language the client writes in.", cap: "answers" },
            { name: "Website chat", text: "A chat window on every page of your website.", cap: "websiteChat" },
            { name: "Email", text: "Gmail, or forwarding from Outlook or any other inbox. Replies go out in your agency's name.", cap: "email" },
            { name: "WhatsApp Business", text: "Built and working on a test number. An agency's own number needs Meta's business verification first.", cap: "whatsapp" },
            { name: "Email attachments", text: "Reading PDFs and photos that clients attach to their emails.", cap: "emailAttachments" },
          ],
        },
        {
          id: "qualification",
          icon: "people",
          title: "Lead qualification",
          text: "Elliot asks what an agent would ask, so you know who to call first.",
          screen: "leads",
          screenAlt: "The Elliot leads list: leads by stage with score, what they're looking for, owner and next step. Sample data.",
          items: [
            { name: "Buyer and renter requirements", text: "Budget, area, size, move-in date and financing, asked naturally during the conversation.", cap: "qualification" },
            { name: "Lead scores", text: "Each lead is marked hot, warm or cold.", cap: "qualification" },
            { name: "A record for every lead", text: "Contact details, what they're looking for and the whole conversation, in your dashboard.", cap: "leadCapture" },
            { name: "Sellers and landlords", text: "Recognised straight away. Elliot never guesses a price: it asks about the property, alerts an agent and books a valuation visit.", cap: "sellers" },
            { name: "Leads to your CRM", text: "New leads and bookings sent to your CRM through a webhook, Zapier or Make.", cap: "crm" },
          ],
        },
        {
          id: "matching",
          icon: "home",
          title: "Property matching",
          text: "Recommendations from your own stock, and only your own stock.",
          screen: "listings",
          screenAlt: "The Elliot listings view: properties with photos, prices, locations, sizes and availability. Sample data.",
          items: [
            { name: "Matching on requirements", text: "Suggests up to three listings that fit, with an honest word on how each one differs from the request.", cap: "answers" },
            { name: "Never an invented property", text: "Only listings you've marked as available are ever suggested.", cap: "answers" },
            { name: "Listing import", text: "From a spreadsheet, or added and edited by hand in the dashboard.", cap: "listingsImport" },
            { name: "ASARI CRM sync", text: "Listings updated from ASARI every hour. Built, not yet run with a real agency's account.", cap: "asari" },
          ],
        },
        {
          id: "viewings",
          icon: "calendar",
          title: "Viewing management",
          text: "From \"Can I see it?\" to a confirmed slot in the right agent's calendar.",
          screen: "calendar",
          screenAlt: "The Elliot calendar: a week of viewings with the client, the property and its address. Sample data.",
          items: [
            { name: "Booking", text: "Offers free times from each agent's own Google Calendar and books the one the client picks.", cap: "viewings" },
            { name: "Confirmations and reminders", text: "A confirmation email straight away and a reminder the day before.", cap: "viewings" },
            { name: "Changes by message", text: "Clients reply to confirm, move or cancel. Elliot updates the calendar and tells the agent.", cap: "viewings" },
            { name: "Your confirmation first", text: "If you prefer, bookings wait for an agent to confirm them.", cap: "viewings" },
            { name: "Outlook Calendar", text: "Booking into Outlook calendars.", cap: "outlookCalendar" },
          ],
        },
        {
          id: "dashboard",
          icon: "chart",
          title: "Agent dashboard",
          text: "One place for your team to see what Elliot did and what needs a person.",
          screen: "overview",
          screenAlt: "The Elliot dashboard overview: the work that needs a person, today's viewings and this week's numbers. Sample data.",
          items: [
            { name: "Overview", text: "What needs a person, today's viewings and this week's conversations, leads and viewings.", cap: "answers" },
            { name: "Leads, conversations and appointments", text: "Every client with their stage, needs, owner and next step.", cap: "leadCapture" },
            { name: "Knowledge you control", text: "Edit your listings, fees and FAQs. Elliot uses the new version straight away.", cap: "answers" },
            { name: "Everyone or just mine", text: "Each agent can switch to their own clients and conversations.", cap: "handover" },
          ],
        },
        {
          id: "follow-up",
          icon: "repeat",
          title: "Follow-up and engagement",
          text: "Clients who go quiet hear from you again, within rules you set.",
          screen: "approvals",
          screenAlt: "The Elliot approvals view: follow-up emails drafted by Elliot next to the client's message, with edit, reject and approve buttons. Sample data.",
          items: [
            { name: "Follow-up emails", text: "Elliot drafts follow-ups for clients who stop replying.", cap: "followUps" },
            { name: "Approvals", text: "Drafts wait for your OK. Edit, reject, or approve and send. Or let them send automatically.", cap: "followUps" },
            { name: "Conversation tracking", text: "Each lead's stage, last contact and next step.", cap: "leadCapture" },
            { name: "WhatsApp follow-ups", text: "Needs WhatsApp and Meta's approval of the message template.", cap: "whatsappFollowUps" },
          ],
        },
        {
          id: "handover",
          icon: "handover",
          title: "Human handover",
          text: "Elliot knows when a person should take over, and makes it easy.",
          screen: "inbox",
          screenAlt: "The Elliot inbox: a client who asked for a person, with Elliot's summary. Sample data.",
          items: [
            { name: "A person on request", text: "Clients can ask for a human at any time. Elliot passes the chat on and tells them someone will be in touch.", cap: "handover" },
            { name: "Escalations", text: "Questions outside your rules are flagged in the dashboard straight away, with a short summary.", cap: "handover" },
            { name: "Step in at any time", text: "Pause Elliot on a conversation and reply yourself.", cap: "handover" },
            { name: "Everything on record", text: "Every message, booking and handover is saved, so you can check what was said.", cap: "handover" },
          ],
        },
      ],
      compare: {
        eyebrow: "Why Elliot",
        title: "Not another website chatbot.",
        lead: "A typical chatbot collects a name and says someone will be in touch. Elliot does the work that gets the client to a viewing.",
        genericLabel: "Typical chatbot",
        elliotLabel: "Elliot",
        rows: [
          { topic: "Answers", generic: "A script or a general FAQ", elliot: "Your own listings, fees and FAQs, and it says so when it doesn't know" },
          { topic: "Leads", generic: "Collects a name and an email", elliot: "Asks about budget, area, timing and financing, and scores each lead" },
          { topic: "Properties", generic: "\u201cAn agent will get back to you\u201d", elliot: "Shows up to three matching listings from your stock, and never invents one" },
          { topic: "Viewings", generic: "Sends a booking link", elliot: "Books a free agent in their own Google Calendar, confirms by email and reminds the day before" },
          { topic: "Your team", generic: "Runs on its own", elliot: "Agents approve follow-ups, see every conversation and can step in at any time" },
        ],
      },
      roadmap: {
        title: "On the roadmap",
        text: "Planned, not built. We'll only describe these as features once agencies can use them.",
        items: ["Tracking offers, negotiations and completed transactions", "Answering phone calls"],
      },
    },
    integrations: {
      meta: {
        title: "Integrations: website chat, email, Google Calendar and your CRM",
        description: "The tools Elliot works with today, and what is still in testing: website chat, Gmail and other inboxes, Google Calendar, spreadsheets, and CRMs through webhooks, Zapier or Make.",
      },
      hero: {
        eyebrow: "Integrations",
        title: "Works with the tools your agency already uses.",
        description: "What Elliot connects to today, and what is still in testing or planned. We set up every connection with you during implementation.",
      },
      groups: [
        {
          title: "Where clients reach you",
          text: "Elliot answers on the channels your clients already use.",
          items: [
            { name: "Your website", text: "A chat window on every page.", icon: "web", cap: "websiteChat" },
            { name: "Gmail", text: "Replies in the same thread, in your agency's name.", icon: "gmail", cap: "email" },
            { name: "Outlook or any inbox", text: "Through email forwarding.", icon: "mail", cap: "email" },
            { name: "WhatsApp Business", text: "On your own number, after Meta's business verification.", icon: "whatsapp", cap: "whatsapp" },
          ],
        },
        {
          title: "Calendars",
          text: "Viewings go straight into the right agent's calendar.",
          items: [
            { name: "Google Calendar", text: "Each agent's own calendar: free times, bookings and changes.", icon: "googleCalendar", cap: "googleCalendar" },
            { name: "Outlook Calendar", text: "For agencies on Microsoft 365.", icon: "calendar", cap: "outlookCalendar" },
          ],
        },
        {
          title: "Listings",
          text: "The source of every property Elliot suggests.",
          items: [
            { name: "Spreadsheet import", text: "A spreadsheet of your listings, checked during setup.", icon: "book", cap: "listingsImport" },
            { name: "ASARI CRM", text: "Listings updated every hour.", icon: "asari", cap: "asari" },
          ],
        },
        {
          title: "Your CRM",
          text: "New leads and bookings, sent where your team already works.",
          items: [
            { name: "Webhook", text: "To any CRM that accepts webhooks.", icon: "key", cap: "crm" },
            { name: "Zapier", text: "To other apps, through your own Zapier account.", icon: "zapier", cap: "crm" },
            { name: "Make", text: "Through your Make scenarios.", icon: "make", cap: "crm" },
          ],
        },
      ],
      legendTitle: "What the labels mean",
      legend: {
        live: "Agencies can use it today.",
        testing: "Built, but not yet proven with a real agency, or waiting on someone else's approval.",
        planned: "Not built yet.",
      },
      other: {
        title: "Using something else?",
        text: "Tell us which tools your agency uses when you book a demo. If your CRM accepts webhooks or works with Zapier or Make, Elliot can send leads to it.",
      },
    },
    pricing: {
      meta: {
        title: "Pricing: from €199 a month",
        description: "Elliot costs from €199 a month plus a one-off setup from €500 (net). What the subscription includes, what the setup covers, and how the final price is agreed.",
      },
      hero: {
        eyebrow: "Pricing",
        title: "One plan, set up around your agency.",
        description: "A monthly subscription and a one-off setup. No self-serve sign-up: the final price depends on the size of your agency and is agreed in writing before anything starts.",
      },
      plan: {
        name: "Elliot",
        tagline: "An AI-powered front office for real estate agencies.",
        from: "From",
        perMonth: "/ month",
        vat: "Net. VAT is added where it applies.",
        includedTitle: "Included every month",
        included: [
          "24/7 enquiry handling on your website chat and by email",
          "Buyer and renter qualification, with lead scores",
          "Property matching from your own listings",
          "Viewing scheduling in your agents' Google Calendars",
          "Follow-up emails, with your approval or automatically",
          "The agent dashboard and human handover",
          "Leads sent to your CRM (webhook, Zapier or Make)",
        ],
      },
      setup: {
        name: "Implementation",
        tagline: "Configured around your agency's operations.",
        from: "From",
        oneOff: "one-off",
        coversTitle: "What the setup covers",
        covers: [
          "Your property information: listings imported and checked, plus fees, areas and FAQs",
          "Your communication channels: website chat and email",
          "Your team: who gets which leads and what needs approval",
          "Your scheduling: agents' calendars, confirmations and reminders",
          "A full test of the journey before any client sees it",
        ],
      },
      primary: "Book a demo",
      secondary: "Try the live demo",
      details: [
        { q: "How is the final price set?", a: "It depends on the size of your agency: how many agents and listings you have, and the channels you need. We agree it in writing before any work starts." },
        { q: "Are there usage limits?", a: "We don't publish fixed limits. Anything that applies to your agency, including any limits, is written into your quote before you sign." },
        { q: "What else could I pay for?", a: "VAT where it applies. Managed advertising is a separate, optional service with its own agreement; if you use it, you pay Google or Meta for the ads directly." },
        { q: "What support do I get?", a: "You deal directly with the person who sets Elliot up. They watch how it performs and adjust it with you." },
        { q: "Which integrations are included?", a: "Everything marked as available on the integrations page: website chat, Gmail or forwarding from another inbox, Google Calendar, spreadsheet import, and leads to your CRM." },
        { q: "Can I see it first?", a: "Yes. The live demo is free and open to everyone, and so is a 15-minute intro call." },
      ],
      integrationsLink: "See all integrations",
    },
    about: {
      meta: {
        title: "About",
        description: "Elliot is an AI front office for estate agencies, built in Warsaw. What we're building, how we work and how to reach us.",
      },
      hero: {
        eyebrow: "About",
        title: "Built in Warsaw, for estate agencies.",
        description: "Elliot helps agencies answer every enquiry, qualify clients and book viewings, so agents can spend their time with people.",
      },
      what: {
        title: "What we're building",
        text: [
          "Most of an agent's day goes on the same early steps: answering the first message, asking the same questions, finding listings that fit and agreeing a time for a viewing. It's important work, and it's easy to fall behind on.",
          "Elliot is a front office for that part of the job. It works on your website and in your inbox, with your listings and your agents' calendars, and hands every client to a person when it matters.",
        ],
      },
      principles: {
        title: "How we work",
        items: [
          { title: "Agents stay in charge", text: "Elliot prepares the ground. The relationship, the advice and the deal stay with your team." },
          { title: "No made-up numbers", text: "We don't publish statistics, results or testimonials we can't back up." },
          { title: "Honest about what's ready", text: "Anything still in testing or planned is labelled as such, here and in every conversation with us." },
          { title: "Set up with you", text: "Every agency is configured and tested with the person who runs it, before a single client sees Elliot." },
        ],
      },
      where: {
        title: "Where we are",
        text: "Elliot is made in Warsaw, Poland, and built first for agencies in Poland. It answers clients in Polish or English.",
      },
      contact: {
        title: "Talk to us",
        text: "Book a call to see Elliot with your own listings, or write to us.",
        book: "Book a demo",
        write: "Contact us",
      },
    },
  },

  pl: {
    features: {
      meta: {
        title: "Funkcje: obsługa zapytań przez AI, kwalifikacja klientów i umawianie prezentacji",
        description:
          "Wszystko, co Elliot robi dla biur nieruchomości: odpowiada na zapytania, kwalifikuje kupujących i najemców, dopasowuje oferty, umawia prezentacje, przypomina się klientom i przekazuje rozmowy agentom.",
      },
      hero: {
        eyebrow: "Funkcje",
        title: "Wszystko, co robi Elliot, dokładnie.",
        description: "Siedem części jednej recepcji, od pierwszego zapytania po przekazanie klienta agentowi. To, co jest jeszcze w testach lub w planach, jest wyraźnie oznaczone.",
      },
      jump: "Przejdź do",
      categories: [
        {
          id: "komunikacja",
          icon: "chat",
          title: "Komunikacja z klientem",
          text: "Każde zapytanie dostaje szybką, rzetelną odpowiedź w imieniu Twojego biura, w dzień i w nocy.",
          screen: "conversations",
          screenAlt: "Rozmowy w panelu Elliota: lista rozmów według kanału i otwarty czat. Dane przykładowe.",
          items: [
            { name: "Obsługa zapytań", text: "Odpowiada w kilka sekund na każdą wiadomość z czatu na stronie lub e-maila, o każdej porze.", cap: "answers" },
            { name: "Odpowiedzi z Twojej wiedzy", text: "Korzysta z Twoich ofert, opłat, lokalizacji i FAQ. Gdy czegoś nie wie, mówi o tym i przekazuje pytanie dalej.", cap: "answers" },
            { name: "Po polsku i po angielsku", text: "Odpowiada w języku, w którym pisze klient.", cap: "answers" },
            { name: "Czat na stronie", text: "Okno czatu na każdej podstronie Twojej witryny.", cap: "websiteChat" },
            { name: "E-mail", text: "Gmail albo przekierowanie z Outlooka lub innej skrzynki. Odpowiedzi wychodzą w imieniu biura.", cap: "email" },
            { name: "WhatsApp Business", text: "Zbudowany i działa na numerze testowym. Własny numer biura wymaga najpierw weryfikacji firmy przez Metę.", cap: "whatsapp" },
            { name: "Załączniki w e-mailach", text: "Odczytywanie plików PDF i zdjęć, które klienci dołączają do wiadomości.", cap: "emailAttachments" },
          ],
        },
        {
          id: "kwalifikacja",
          icon: "people",
          title: "Kwalifikacja klientów",
          text: "Elliot pyta o to, o co zapytałby agent, więc wiesz, do kogo dzwonić najpierw.",
          screen: "leads",
          screenAlt: "Lista klientów w panelu Elliota: etap, ocena, czego szukają, opiekun i następny krok. Dane przykładowe.",
          items: [
            { name: "Potrzeby kupujących i najemców", text: "Budżet, lokalizacja, metraż, termin i finansowanie, o które pyta naturalnie w trakcie rozmowy.", cap: "qualification" },
            { name: "Ocena klientów", text: "Każdy klient jest oznaczony jako gorący, ciepły lub zimny.", cap: "qualification" },
            { name: "Karta każdego klienta", text: "Dane kontaktowe, czego szuka i cała rozmowa, w Twoim panelu.", cap: "leadCapture" },
            { name: "Sprzedający i wynajmujący", text: "Rozpoznawani od razu. Elliot nigdy nie zgaduje ceny: pyta o nieruchomość, powiadamia agenta i umawia wizytę wyceniającą.", cap: "sellers" },
            { name: "Klienci w Twoim CRM", text: "Nowi klienci i rezerwacje przesyłane do CRM przez webhook, Zapier lub Make.", cap: "crm" },
          ],
        },
        {
          id: "dopasowanie",
          icon: "home",
          title: "Dopasowanie ofert",
          text: "Propozycje z Twojej bazy i tylko z Twojej bazy.",
          screen: "listings",
          screenAlt: "Oferty w panelu Elliota: nieruchomości ze zdjęciami, cenami, lokalizacją, metrażem i dostępnością. Dane przykładowe.",
          items: [
            { name: "Dopasowanie do potrzeb", text: "Proponuje do trzech pasujących ofert i uczciwie mówi, czym każda różni się od zapytania.", cap: "answers" },
            { name: "Nigdy wymyślona nieruchomość", text: "Proponuje wyłącznie oferty oznaczone jako dostępne.", cap: "answers" },
            { name: "Import ofert", text: "Z arkusza albo dodawane i edytowane ręcznie w panelu.", cap: "listingsImport" },
            { name: "Synchronizacja z ASARI CRM", text: "Oferty aktualizowane z ASARI co godzinę. Zbudowana, jeszcze nie uruchomiona na koncie prawdziwego biura.", cap: "asari" },
          ],
        },
        {
          id: "prezentacje",
          icon: "calendar",
          title: "Umawianie prezentacji",
          text: "Od „Czy mogę to obejrzeć?” do potwierdzonego terminu w kalendarzu właściwego agenta.",
          screen: "calendar",
          screenAlt: "Kalendarz w panelu Elliota: tydzień prezentacji z klientem, nieruchomością i adresem. Dane przykładowe.",
          items: [
            { name: "Rezerwacja", text: "Proponuje wolne terminy z Kalendarza Google każdego agenta i rezerwuje ten, który wybierze klient.", cap: "viewings" },
            { name: "Potwierdzenia i przypomnienia", text: "E-mail z potwierdzeniem od razu i przypomnienie dzień wcześniej.", cap: "viewings" },
            { name: "Zmiany przez wiadomość", text: "Klient odpisuje, by potwierdzić, przenieść lub odwołać. Elliot aktualizuje kalendarz i informuje agenta.", cap: "viewings" },
            { name: "Najpierw Twoje potwierdzenie", text: "Jeśli wolisz, rezerwacje czekają na potwierdzenie agenta.", cap: "viewings" },
            { name: "Kalendarz Outlook", text: "Rezerwacje w kalendarzach Outlook.", cap: "outlookCalendar" },
          ],
        },
        {
          id: "panel",
          icon: "chart",
          title: "Panel dla agentów",
          text: "Jedno miejsce, w którym zespół widzi, co zrobił Elliot i co wymaga człowieka.",
          screen: "overview",
          screenAlt: "Przegląd w panelu Elliota: sprawy wymagające człowieka, dzisiejsze prezentacje i liczby z tego tygodnia. Dane przykładowe.",
          items: [
            { name: "Przegląd", text: "Co wymaga człowieka, dzisiejsze prezentacje oraz rozmowy, klienci i prezentacje w tym tygodniu.", cap: "answers" },
            { name: "Klienci, rozmowy i spotkania", text: "Każdy klient z etapem, potrzebami, opiekunem i następnym krokiem.", cap: "leadCapture" },
            { name: "Wiedza pod Twoją kontrolą", text: "Edytuj oferty, opłaty i FAQ. Elliot od razu korzysta z nowej wersji.", cap: "answers" },
            { name: "Wszyscy albo tylko moi", text: "Każdy agent może przełączyć się na własnych klientów i rozmowy.", cap: "handover" },
          ],
        },
        {
          id: "kontakt-z-klientem",
          icon: "repeat",
          title: "Ponowny kontakt z klientem",
          text: "Klienci, którzy przestali odpisywać, znów dostają od Ciebie wiadomość, według Twoich zasad.",
          screen: "approvals",
          screenAlt: "Zatwierdzanie w panelu Elliota: e-maile przygotowane przez Elliota obok wiadomości klienta, z przyciskami edycji, odrzucenia i zatwierdzenia. Dane przykładowe.",
          items: [
            { name: "E-maile przypominające", text: "Elliot przygotowuje wiadomości do klientów, którzy przestali odpowiadać.", cap: "followUps" },
            { name: "Zatwierdzanie", text: "Wersje robocze czekają na Twoją zgodę. Edytuj, odrzuć albo zatwierdź i wyślij. Albo pozwól im wychodzić same.", cap: "followUps" },
            { name: "Śledzenie rozmów", text: "Etap każdego klienta, ostatni kontakt i następny krok.", cap: "leadCapture" },
            { name: "Przypomnienia przez WhatsApp", text: "Wymagają WhatsAppa i zatwierdzenia szablonu wiadomości przez Metę.", cap: "whatsappFollowUps" },
          ],
        },
        {
          id: "przekazanie",
          icon: "handover",
          title: "Przekazanie człowiekowi",
          text: "Elliot wie, kiedy rozmowę powinien przejąć człowiek, i ułatwia to.",
          screen: "inbox",
          screenAlt: "Skrzynka w panelu Elliota: klientka, która poprosiła o człowieka, z podsumowaniem Elliota. Dane przykładowe.",
          items: [
            { name: "Człowiek na życzenie", text: "Klient może w każdej chwili poprosić o człowieka. Elliot przekazuje rozmowę i informuje, że ktoś się odezwie.", cap: "handover" },
            { name: "Eskalacje", text: "Pytania spoza Twoich zasad od razu trafiają do panelu, z krótkim podsumowaniem.", cap: "handover" },
            { name: "Przejęcie w każdej chwili", text: "Wstrzymaj Elliota w rozmowie i odpisz sam.", cap: "handover" },
            { name: "Wszystko zapisane", text: "Każda wiadomość, rezerwacja i przekazanie są zapisane, więc sprawdzisz, co zostało powiedziane.", cap: "handover" },
          ],
        },
      ],
      compare: {
        eyebrow: "Dlaczego Elliot",
        title: "To nie jest kolejny chatbot na stronie.",
        lead: "Typowy chatbot zbiera imię i obiecuje, że ktoś się odezwie. Elliot wykonuje pracę, która doprowadza klienta do prezentacji.",
        genericLabel: "Typowy chatbot",
        elliotLabel: "Elliot",
        rows: [
          { topic: "Odpowiedzi", generic: "Skrypt albo ogólne FAQ", elliot: "Twoje oferty, opłaty i FAQ, a gdy czegoś nie wie, mówi to wprost" },
          { topic: "Klienci", generic: "Zbiera imię i e-mail", elliot: "Pyta o budżet, lokalizację, termin i finansowanie i ocenia każdego klienta" },
          { topic: "Oferty", generic: "\u201eAgent się z Panem skontaktuje\u201d", elliot: "Pokazuje do trzech pasujących ofert z Twojej bazy i nigdy nie wymyśla nieruchomości" },
          { topic: "Prezentacje", generic: "Wysyła link do rezerwacji", elliot: "Rezerwuje wolnego agenta w jego Kalendarzu Google, potwierdza e-mailem i przypomina dzień wcześniej" },
          { topic: "Twój zespół", generic: "Działa sam", elliot: "Agenci zatwierdzają przypomnienia, widzą każdą rozmowę i mogą ją przejąć w każdej chwili" },
        ],
      },
      roadmap: {
        title: "W planach",
        text: "Zaplanowane, jeszcze nie zbudowane. Opiszemy je jako funkcje dopiero wtedy, gdy biura będą mogły z nich korzystać.",
        items: ["Śledzenie ofert, negocjacji i zakończonych transakcji", "Odbieranie połączeń telefonicznych"],
      },
    },
    integrations: {
      meta: {
        title: "Integracje: czat na stronie, e-mail, Kalendarz Google i Twój CRM",
        description: "Narzędzia, z którymi Elliot działa dziś, i te, które są jeszcze w testach: czat na stronie, Gmail i inne skrzynki, Kalendarz Google, arkusze oraz CRM przez webhook, Zapier lub Make.",
      },
      hero: {
        eyebrow: "Integracje",
        title: "Działa z narzędziami, których Twoje biuro już używa.",
        description: "Z czym Elliot łączy się dziś, a co jest jeszcze w testach lub w planach. Każde połączenie konfigurujemy razem z Tobą podczas wdrożenia.",
      },
      groups: [
        {
          title: "Gdzie piszą klienci",
          text: "Elliot odpowiada tam, gdzie Twoi klienci już piszą.",
          items: [
            { name: "Twoja strona", text: "Okno czatu na każdej podstronie.", icon: "web", cap: "websiteChat" },
            { name: "Gmail", text: "Odpowiedzi w tym samym wątku, w imieniu biura.", icon: "gmail", cap: "email" },
            { name: "Outlook lub inna skrzynka", text: "Przez przekierowanie e-maili.", icon: "mail", cap: "email" },
            { name: "WhatsApp Business", text: "Na Twoim numerze, po weryfikacji firmy przez Metę.", icon: "whatsapp", cap: "whatsapp" },
          ],
        },
        {
          title: "Kalendarze",
          text: "Prezentacje trafiają prosto do kalendarza właściwego agenta.",
          items: [
            { name: "Kalendarz Google", text: "Kalendarz każdego agenta: wolne terminy, rezerwacje i zmiany.", icon: "googleCalendar", cap: "googleCalendar" },
            { name: "Kalendarz Outlook", text: "Dla biur korzystających z Microsoft 365.", icon: "calendar", cap: "outlookCalendar" },
          ],
        },
        {
          title: "Oferty",
          text: "Źródło każdej nieruchomości, którą proponuje Elliot.",
          items: [
            { name: "Import z arkusza", text: "Arkusz z Twoimi ofertami, sprawdzony podczas wdrożenia.", icon: "book", cap: "listingsImport" },
            { name: "ASARI CRM", text: "Oferty aktualizowane co godzinę.", icon: "asari", cap: "asari" },
          ],
        },
        {
          title: "Twój CRM",
          text: "Nowi klienci i rezerwacje tam, gdzie Twój zespół już pracuje.",
          items: [
            { name: "Webhook", text: "Do każdego CRM, który przyjmuje webhooki.", icon: "key", cap: "crm" },
            { name: "Zapier", text: "Do innych aplikacji, przez Twoje konto Zapier.", icon: "zapier", cap: "crm" },
            { name: "Make", text: "Przez Twoje scenariusze w Make.", icon: "make", cap: "crm" },
          ],
        },
      ],
      legendTitle: "Co oznaczają etykiety",
      legend: {
        live: "Biura mogą z tego korzystać już dziś.",
        testing: "Zbudowane, ale jeszcze nie sprawdzone u prawdziwego biura albo czeka na czyjąś zgodę.",
        planned: "Jeszcze nie zbudowane.",
      },
      other: {
        title: "Korzystasz z czegoś innego?",
        text: "Napisz, jakich narzędzi używa Twoje biuro, gdy umawiasz prezentację. Jeśli Twój CRM przyjmuje webhooki albo działa z Zapierem lub Make, Elliot może przesyłać do niego klientów.",
      },
    },
    pricing: {
      meta: {
        title: "Cennik: od 199 € miesięcznie",
        description: "Elliot kosztuje od 199 € miesięcznie plus jednorazowe wdrożenie od 500 € (netto). Co obejmuje abonament, co obejmuje wdrożenie i jak ustalamy ostateczną cenę.",
      },
      hero: {
        eyebrow: "Cennik",
        title: "Jeden plan, wdrażany pod Twoje biuro.",
        description: "Miesięczny abonament i jednorazowe wdrożenie. Bez samodzielnej rejestracji: ostateczna cena zależy od wielkości biura i ustalamy ją na piśmie, zanim cokolwiek ruszy.",
      },
      plan: {
        name: "Elliot",
        tagline: "Recepcja AI dla biur nieruchomości.",
        from: "Od",
        perMonth: "/ miesiąc",
        vat: "Netto. VAT doliczamy, jeśli ma zastosowanie.",
        includedTitle: "Co miesiąc w cenie",
        included: [
          "Obsługa zapytań 24/7 na czacie na stronie i e-mailem",
          "Kwalifikacja kupujących i najemców, z oceną klientów",
          "Dopasowanie ofert z Twojej bazy",
          "Umawianie prezentacji w Kalendarzach Google agentów",
          "E-maile przypominające, z Twoją zgodą lub automatycznie",
          "Panel dla agentów i przekazanie rozmowy człowiekowi",
          "Klienci przesyłani do Twojego CRM (webhook, Zapier lub Make)",
        ],
      },
      setup: {
        name: "Wdrożenie",
        tagline: "Konfiguracja wokół tego, jak pracuje Twoje biuro.",
        from: "Od",
        oneOff: "jednorazowo",
        coversTitle: "Co obejmuje wdrożenie",
        covers: [
          "Informacje o ofertach: import i sprawdzenie ofert, do tego opłaty, lokalizacje i FAQ",
          "Kanały kontaktu: czat na stronie i e-mail",
          "Zespół: kto dostaje których klientów i co wymaga zgody",
          "Terminy: kalendarze agentów, potwierdzenia i przypomnienia",
          "Pełny test całej ścieżki, zanim zobaczy ją jakikolwiek klient",
        ],
      },
      primary: "Umów prezentację",
      secondary: "Wypróbuj demo na żywo",
      details: [
        { q: "Jak ustalana jest ostateczna cena?", a: "Zależy od wielkości biura: liczby agentów i ofert oraz potrzebnych kanałów. Ustalamy ją na piśmie, zanim zaczniemy jakąkolwiek pracę." },
        { q: "Czy są limity użycia?", a: "Nie publikujemy stałych limitów. Wszystko, co dotyczy Twojego biura, także ewentualne limity, jest zapisane w ofercie, zanim ją podpiszesz." },
        { q: "Za co jeszcze mogę zapłacić?", a: "VAT, jeśli ma zastosowanie. Obsługa reklam to osobna, opcjonalna usługa na podstawie osobnej umowy; jeśli z niej korzystasz, za reklamy płacisz bezpośrednio Google lub Mecie." },
        { q: "Jakie wsparcie dostaję?", a: "Współpracujesz bezpośrednio z osobą, która konfiguruje Elliota. Sprawdza, jak sobie radzi, i razem z Tobą go dopracowuje." },
        { q: "Które integracje są w cenie?", a: "Wszystkie oznaczone na stronie integracji jako dostępne: czat na stronie, Gmail lub przekierowanie z innej skrzynki, Kalendarz Google, import ofert z arkusza i przesyłanie klientów do CRM." },
        { q: "Czy mogę najpierw zobaczyć?", a: "Tak. Demo na żywo jest bezpłatne i dostępne dla każdego, tak samo jak 15-minutowa rozmowa wstępna." },
      ],
      integrationsLink: "Zobacz wszystkie integracje",
    },
    about: {
      meta: {
        title: "O nas",
        description: "Elliot to recepcja AI dla biur nieruchomości, tworzona w Warszawie. Co budujemy, jak pracujemy i jak się z nami skontaktować.",
      },
      hero: {
        eyebrow: "O nas",
        title: "Tworzony w Warszawie, dla biur nieruchomości.",
        description: "Elliot pomaga biurom odpowiadać na każde zapytanie, kwalifikować klientów i umawiać prezentacje, żeby agenci mogli poświęcać czas ludziom.",
      },
      what: {
        title: "Co budujemy",
        text: [
          "Większość dnia agenta to te same pierwsze kroki: odpowiedź na pierwszą wiadomość, te same pytania, szukanie pasujących ofert i ustalanie terminu prezentacji. To ważna praca i łatwo się z nią spóźnić.",
          "Elliot to recepcja dla tej części pracy. Działa na Twojej stronie i w Twojej skrzynce, z Twoimi ofertami i kalendarzami agentów, i przekazuje każdego klienta człowiekowi, gdy to ważne.",
        ],
      },
      principles: {
        title: "Jak pracujemy",
        items: [
          { title: "Agenci decydują", text: "Elliot przygotowuje grunt. Relacja, doradztwo i transakcja zostają przy Twoim zespole." },
          { title: "Bez wymyślonych liczb", text: "Nie publikujemy statystyk, wyników ani opinii, których nie możemy potwierdzić." },
          { title: "Uczciwie o tym, co gotowe", text: "To, co jest w testach lub w planach, jest tak oznaczone, tutaj i w każdej rozmowie z nami." },
          { title: "Wdrażany razem z Tobą", text: "Każde biuro konfigurujemy i testujemy z osobą, która nim kieruje, zanim Elliot porozmawia z pierwszym klientem." },
        ],
      },
      where: {
        title: "Gdzie jesteśmy",
        text: "Elliot powstaje w Warszawie i jest budowany przede wszystkim dla biur w Polsce. Odpowiada klientom po polsku lub po angielsku.",
      },
      contact: {
        title: "Porozmawiajmy",
        text: "Umów rozmowę, żeby zobaczyć Elliota na własnych ofertach, albo napisz do nas.",
        book: "Umów prezentację",
        write: "Napisz do nas",
      },
    },
  },
};

assertSameShape("pages", RAW.en, RAW.pl);

export const PAGES = RAW;
