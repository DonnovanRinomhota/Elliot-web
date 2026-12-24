// Homepage copy in both languages (December 2026 conversion redesign).
//
// The homepage tells one story: problem → solution → product → trust →
// implementation → conversion. Detailed features live on /features,
// integrations on /integrations and prices on /pricing, so nothing here
// repeats them in full.
//
// Only what an agency can use today is claimed (lib/capabilities.ts, "live").
// WhatsApp, ASARI and email attachments are still in testing and are not
// mentioned here. No statistics or results appear anywhere: the "proof"
// section names what the dashboard reports, not numbers.

import type { Locale } from "@/lib/i18n";
import { assertSameShape } from "@/lib/capabilities";
import type { ScreenKey } from "@/lib/content/screens";

export type IconName =
  | "chat"
  | "people"
  | "calendar"
  | "home"
  | "inbox"
  | "repeat"
  | "handover"
  | "mail"
  | "whatsapp"
  | "web"
  | "gmail"
  | "googleCalendar"
  | "googleDrive"
  | "asari"
  | "zapier"
  | "make"
  | "shield"
  | "bolt"
  | "chart"
  | "check"
  | "eye"
  | "book"
  | "target"
  | "megaphone"
  | "pen"
  | "search"
  | "key";

/** Who does a stage of the journey. */
export type Owner = "elliot" | "shared" | "agent";

/** One message in the example conversation. `cards` are listing cards under Elliot's message. */
export type ChatLine = {
  from: "client" | "elliot";
  text: string;
  cards?: { title: string; meta: string; price: string }[];
  booked?: string;
};

type Content = {
  hero: {
    eyebrow: string;
    /** The headline; the second part is gold. */
    title: [string, string];
    lead: string;
    primary: string;
    secondary: string;
    points: string[];
    /** Words inside the product picture. */
    visual: {
      alt: string;
      client: string;
      elliot: string;
      replying: string;
      matchLabel: string;
      matchTitle: string;
      matchMeta: string;
      matchPrice: string;
      viewingLabel: string;
      viewingWhen: string;
      viewingNote: string;
      sample: string;
    };
  };
  problem: { eyebrow: string; title: string; lead: string; items: { title: string; text: string; icon: IconName }[] };
  journey: {
    eyebrow: string;
    title: string;
    lead: string;
    legend: Record<Owner, string>;
    stages: { name: string; text: string; owner: Owner; icon: IconName }[];
    note: string;
    link: string;
  };
  demo: {
    eyebrow: string;
    title: string;
    lead: string;
    video: { label: string; title: string; text: string; play: string; length: string; captions: string };
    client: { label: string; title: string; header: string; headerSub: string; lines: ChatLine[]; note: string; cta: string; ctaText: string };
    team: { label: string; title: string; text: string; screens: ScreenKey[] };
  };
  proof: { eyebrow: string; title: string; lead: string; items: { title: string; text: string; icon: IconName }[]; note: string };
  control: {
    eyebrow: string;
    title: string;
    lead: string;
    question: string;
    answer: string;
    items: { title: string; text: string; icon: IconName }[];
    screenAlt: string;
    caption: string;
    approvalsAlt: string;
    approvalsCaption: string;
    link: string;
  };
  setup: {
    eyebrow: string;
    title: string;
    lead: string;
    areas: { title: string; text: string; icon: IconName }[];
    stepsTitle: string;
    steps: { title: string; text: string }[];
    integrations: string;
    integrationsLink: string;
    priceLabel: string;
    priceFrom: string;
    perMonth: string;
    setupFrom: string;
    priceNote: string;
    priceLink: string;
  };
  cta: { title: string; lead: string; primary: string; secondary: string; note: string };
};

const RAW: Record<Locale, Content> = {
  en: {
    hero: {
      eyebrow: "The AI front office for estate agencies",
      title: ["Turn more property enquiries", "into viewings."],
      lead: "Elliot responds to enquiries, qualifies buyers and renters, matches properties and books viewings, so your agents can focus on closing deals.",
      primary: "Book a demo",
      secondary: "See Elliot in action",
      points: ["Replies day and night", "Polish and English", "Your agents stay in control"],
      visual: {
        alt: "The Elliot dashboard with a client's question, Elliot's reply, a matching flat and a booked viewing. Sample data.",
        client: "Hi, is the 2-room flat on Puławska still available?",
        elliot: "Yes, it is. What's your budget, and will you need a mortgage?",
        replying: "Elliot is replying",
        matchLabel: "Matches her search",
        matchTitle: "2-room flat · Mokotów",
        matchMeta: "48 m² · balcony · near the metro",
        matchPrice: "879,000 zł",
        viewingLabel: "Viewing booked",
        viewingWhen: "Thu 17:00 · with Ola",
        viewingNote: "In Ola's Google Calendar",
        sample: "Real Elliot dashboard · sample data",
      },
    },
    problem: {
      eyebrow: "The problem",
      title: "Your agency shouldn't lose business because nobody answered the enquiry.",
      lead: "Property enquiries don't always arrive during office hours. When responses are delayed or conversations are forgotten, valuable opportunities can disappear.",
      items: [
        { title: "Missed enquiries", text: "Messages sent in the evening or at the weekend wait until someone is back in the office.", icon: "inbox" },
        { title: "Slow first replies", text: "Agents are out at viewings, so questions about price and availability wait for hours.", icon: "bolt" },
        { title: "The same questions, all day", text: "Fees, deposits, availability, pets. Your team answers them again and again.", icon: "repeat" },
        { title: "Lost before the viewing", text: "Without a quick next step, interested clients go quiet before a viewing is ever booked.", icon: "people" },
      ],
    },
    journey: {
      eyebrow: "How it works",
      title: "From initial enquiry to viewing. Without the administrative workload.",
      lead: "Elliot helps manage the early stages of the property journey, keeping conversations organised and prospects moving towards the next step.",
      legend: { elliot: "Elliot handles it", shared: "Elliot and your agent", agent: "Your agent leads" },
      stages: [
        { name: "Enquiry", text: "A buyer or renter writes on your website or by email. Elliot replies in seconds, at any hour.", owner: "elliot", icon: "chat" },
        { name: "Qualification", text: "Elliot asks about budget, area, size, timing and financing, and scores the lead.", owner: "elliot", icon: "people" },
        { name: "Property matching", text: "It suggests up to three of your available listings that fit. It never invents one.", owner: "elliot", icon: "home" },
        { name: "Viewing", text: "Elliot books a free agent in their Google Calendar. Your agent runs the viewing.", owner: "shared", icon: "calendar" },
        { name: "Agent handover", text: "Your agent gets the lead, the whole conversation and the booking, and takes it from there.", owner: "agent", icon: "handover" },
      ],
      note: "Offers, negotiation and completion stay with your agents and your own tools.",
      link: "See every step in detail",
    },
    demo: {
      eyebrow: "The product",
      title: "See Elliot in action.",
      lead: "More than a chatbot. A connected front office designed around the way real estate agencies operate.",
      video: {
        label: "Product tour",
        title: "The whole product in under three minutes.",
        text: "The real Elliot dashboard, filmed with sample data for a demo agency in Warsaw.",
        play: "Play the product tour",
        length: "2:37",
        captions: "English",
      },
      client: {
        label: "What your clients see",
        title: "A conversation that ends in a booked viewing.",
        header: "Demo Nieruchomości",
        headerSub: "Answered by Elliot",
        lines: [
          { from: "client", text: "Hi, is the 2-room flat on Puławska still available?" },
          { from: "elliot", text: "Yes, it is: 48 m² with a balcony, 879,000 zł. To find the best options for you, what's your budget, and will you need a mortgage?" },
          { from: "client", text: "Up to 900k, with a mortgage. Ideally near the metro." },
          {
            from: "elliot",
            text: "Thanks! Two more flats fit what you're looking for:",
            cards: [
              { title: "2 rooms · Mokotów", meta: "52 m² · 6 min to the metro", price: "865,000 zł" },
              { title: "2 rooms · Ursynów", meta: "50 m² · next to the metro", price: "845,000 zł" },
            ],
          },
          { from: "client", text: "Could I see the Puławska one on Thursday evening?" },
          { from: "elliot", text: "Done: Thursday at 17:00 with Ola. I've emailed you the confirmation.", booked: "Viewing booked · Thu 17:00" },
        ],
        note: "Example conversation with sample listings.",
        cta: "Try the live demo",
        ctaText: "Chat with a sample Warsaw agency yourself. It takes a minute.",
      },
      team: {
        label: "What your team sees",
        title: "Every lead, conversation and viewing in one dashboard.",
        text: "Real screens from the Elliot dashboard, shown with sample data.",
        screens: ["leads", "conversations", "calendar", "overview"],
      },
    },
    proof: {
      eyebrow: "Proof",
      title: "Built to handle the work. Designed to prove its value.",
      lead: "We don't publish numbers we can't back up. Your dashboard shows these for your own agency from the first week, so you can judge Elliot on your results.",
      items: [
        { title: "Response time", text: "Every message is timestamped, so you can see how quickly each client got an answer.", icon: "bolt" },
        { title: "Enquiries handled", text: "Conversations each week, and how many Elliot handled without needing a person.", icon: "chat" },
        { title: "Leads qualified", text: "New leads each week, each with its needs and a hot, warm or cold score.", icon: "people" },
        { title: "Viewings booked", text: "Viewings booked each week, and which agent has each one.", icon: "calendar" },
      ],
      note: "Case studies will appear here once agencies using Elliot agree to share their results.",
    },
    control: {
      eyebrow: "Human control",
      title: "AI handles the repetitive work. Your agents stay in control.",
      lead: "Elliot supports your team without replacing the relationships that make real estate businesses successful.",
      question: "Will AI take control away from my team?",
      answer: "No. Elliot supports your team and keeps agents involved.",
      items: [
        { title: "The whole conversation history", text: "Every message is saved, so any agent can read what was said.", icon: "eye" },
        { title: "Lead details at a glance", text: "Budget, area, timing, financing and score on every lead.", icon: "people" },
        { title: "Handover with a summary", text: "When a client asks for a person, Elliot passes the chat on with a short summary.", icon: "handover" },
        { title: "Agents own the relationship", text: "Viewings, advice, offers and negotiation stay with your team.", icon: "home" },
        { title: "Approvals you set", text: "Follow-ups wait for your OK unless you let them send. Pause Elliot on any chat and reply yourself.", icon: "check" },
      ],
      screenAlt: "The Elliot inbox: a client who asked for a person, with Elliot's summary of what she needs and her phone number.",
      caption: "The inbox: a client asked for a person, and Elliot summed up what she needs. Sample data.",
      approvalsAlt: "Elliot's approvals: two follow-up emails drafted by Elliot next to the clients' messages, with Edit, Reject and Approve and send buttons.",
      approvalsCaption: "Approvals: follow-ups Elliot drafted wait here until someone approves them. Sample data.",
      link: "How handover and approvals work",
    },
    setup: {
      eyebrow: "Implementation",
      title: "Designed around your agency. Not the other way around.",
      lead: "Every agency has different listings, processes, teams and customer communication channels. Elliot is configured around your operational requirements.",
      areas: [
        { title: "Property data", text: "Your listings from a spreadsheet or added by hand, plus your fees, areas and FAQs.", icon: "home" },
        { title: "Communication", text: "Your website chat and email: Gmail, or forwarding from any other inbox.", icon: "chat" },
        { title: "Team workflows", text: "Who gets which leads, what needs approval and when a person takes over.", icon: "people" },
        { title: "Scheduling", text: "Each agent's Google Calendar, with confirmations and reminders.", icon: "calendar" },
      ],
      stepsTitle: "Three steps to launch",
      steps: [
        { title: "Discover", text: "We learn how enquiries reach you today and how your team works." },
        { title: "Configure", text: "We set up your listings, rules, calendars and channels." },
        { title: "Launch", text: "You test the whole journey before any client sees it, then we refine it with you." },
      ],
      integrations: "Elliot connects with Google Calendar, Gmail and other inboxes, and with your CRM through a webhook, Zapier or Make.",
      integrationsLink: "See integrations",
      priceLabel: "Pricing",
      priceFrom: "From",
      perMonth: "/ month",
      setupFrom: "+ one-off setup from",
      priceNote: "Net prices. The final price depends on the size of your agency and is agreed in writing.",
      priceLink: "See pricing",
    },
    cta: {
      title: "See what Elliot could do for your agency.",
      lead: "Discover how an AI-powered front office could help your team manage enquiries, qualify prospects and organise viewings.",
      primary: "Book your demo",
      secondary: "Contact us",
      note: "Want to see it with your own listings? Say so when you book, and we'll set a few of them up for the demo.",
    },
  },

  pl: {
    hero: {
      eyebrow: "Recepcja AI dla biur nieruchomości",
      title: ["Więcej zapytań o nieruchomości", "zamienionych w prezentacje."],
      lead: "Elliot odpowiada na zapytania, kwalifikuje kupujących i najemców, dopasowuje oferty i umawia prezentacje, a Twoi agenci mogą skupić się na zamykaniu transakcji.",
      primary: "Umów prezentację",
      secondary: "Zobacz Elliota w akcji",
      points: ["Odpowiada w dzień i w nocy", "Po polsku i po angielsku", "Agenci zachowują kontrolę"],
      visual: {
        alt: "Panel Elliota z pytaniem klientki, odpowiedzią Elliota, pasującym mieszkaniem i umówioną prezentacją. Dane przykładowe.",
        client: "Dzień dobry, czy mieszkanie 2-pokojowe na Puławskiej jest dostępne?",
        elliot: "Tak. Jaki ma Pani budżet i czy będzie potrzebny kredyt?",
        replying: "Elliot odpowiada",
        matchLabel: "Pasuje do jej wyszukiwania",
        matchTitle: "2 pokoje · Mokotów",
        matchMeta: "48 m² · balkon · blisko metra",
        matchPrice: "879 000 zł",
        viewingLabel: "Prezentacja umówiona",
        viewingWhen: "czw. 17:00 · z Olą",
        viewingNote: "W Kalendarzu Google Oli",
        sample: "Prawdziwy panel Elliota · dane przykładowe",
      },
    },
    problem: {
      eyebrow: "Problem",
      title: "Twoje biuro nie powinno tracić klientów dlatego, że nikt nie odpowiedział na zapytanie.",
      lead: "Zapytania o nieruchomości nie zawsze przychodzą w godzinach pracy biura. Gdy odpowiedź się spóźnia albo rozmowa zostaje zapomniana, cenne szanse przepadają.",
      items: [
        { title: "Przegapione zapytania", text: "Wiadomości wysłane wieczorem lub w weekend czekają, aż ktoś wróci do biura.", icon: "inbox" },
        { title: "Wolne pierwsze odpowiedzi", text: "Agenci są na prezentacjach, więc pytania o cenę i dostępność czekają godzinami.", icon: "bolt" },
        { title: "Te same pytania przez cały dzień", text: "Opłaty, kaucje, dostępność, zwierzęta. Twój zespół odpowiada na nie w kółko.", icon: "repeat" },
        { title: "Utraceni przed prezentacją", text: "Bez szybkiego kolejnego kroku zainteresowani klienci milkną, zanim prezentacja zostanie umówiona.", icon: "people" },
      ],
    },
    journey: {
      eyebrow: "Jak to działa",
      title: "Od pierwszego zapytania do prezentacji. Bez pracy administracyjnej.",
      lead: "Elliot prowadzi pierwsze etapy ścieżki klienta, porządkuje rozmowy i prowadzi klientów do kolejnego kroku.",
      legend: { elliot: "Zajmuje się Elliot", shared: "Elliot i agent", agent: "Prowadzi agent" },
      stages: [
        { name: "Zapytanie", text: "Kupujący lub najemca pisze na stronie lub e-mailem. Elliot odpowiada w kilka sekund, o każdej porze.", owner: "elliot", icon: "chat" },
        { name: "Kwalifikacja", text: "Elliot pyta o budżet, lokalizację, metraż, termin i finansowanie, i ocenia klienta.", owner: "elliot", icon: "people" },
        { name: "Dopasowanie ofert", text: "Proponuje do trzech dostępnych ofert, które pasują. Nigdy żadnej nie wymyśla.", owner: "elliot", icon: "home" },
        { name: "Prezentacja", text: "Elliot rezerwuje wolnego agenta w jego Kalendarzu Google. Prezentację prowadzi agent.", owner: "shared", icon: "calendar" },
        { name: "Przekazanie agentowi", text: "Agent dostaje klienta, całą rozmowę i rezerwację, i dalej prowadzi sprawę.", owner: "agent", icon: "handover" },
      ],
      note: "Oferty, negocjacje i finalizacja pozostają u Twoich agentów, w Twoich narzędziach.",
      link: "Zobacz każdy krok dokładnie",
    },
    demo: {
      eyebrow: "Produkt",
      title: "Zobacz Elliota w akcji.",
      lead: "Więcej niż chatbot. Połączona recepcja zaprojektowana wokół tego, jak pracują biura nieruchomości.",
      video: {
        label: "Film o produkcie",
        title: "Cały produkt w mniej niż trzy minuty.",
        text: "Prawdziwy panel Elliota, nagrany na danych przykładowych biura demo z Warszawy. Film po angielsku.",
        play: "Odtwórz film o produkcie",
        length: "2:37",
        captions: "angielskie",
      },
      client: {
        label: "Co widzi Twój klient",
        title: "Rozmowa, która kończy się umówioną prezentacją.",
        header: "Demo Nieruchomości",
        headerSub: "Odpowiada Elliot",
        lines: [
          { from: "client", text: "Dzień dobry, czy mieszkanie 2-pokojowe na Puławskiej jest dostępne?" },
          { from: "elliot", text: "Tak: 48 m² z balkonem, 879 000 zł. Żeby znaleźć najlepsze opcje, jaki ma Pani budżet i czy będzie potrzebny kredyt?" },
          { from: "client", text: "Do 900 tys., z kredytem. Najlepiej blisko metra." },
          {
            from: "elliot",
            text: "Dziękuję! Pasują jeszcze dwa mieszkania:",
            cards: [
              { title: "2 pokoje · Mokotów", meta: "52 m² · 6 min do metra", price: "865 000 zł" },
              { title: "2 pokoje · Ursynów", meta: "50 m² · przy metrze", price: "845 000 zł" },
            ],
          },
          { from: "client", text: "Czy mogę obejrzeć to na Puławskiej w czwartek wieczorem?" },
          { from: "elliot", text: "Gotowe: czwartek o 17:00 z Olą. Potwierdzenie wysłałem e-mailem.", booked: "Prezentacja umówiona · czw. 17:00" },
        ],
        note: "Przykładowa rozmowa na przykładowych ofertach.",
        cta: "Wypróbuj demo na żywo",
        ctaText: "Porozmawiaj z przykładowym biurem z Warszawy. To zajmie minutę.",
      },
      team: {
        label: "Co widzi Twój zespół",
        title: "Każdy klient, rozmowa i prezentacja w jednym panelu.",
        text: "Prawdziwe ekrany panelu Elliota, na danych przykładowych.",
        screens: ["leads", "conversations", "calendar", "overview"],
      },
    },
    proof: {
      eyebrow: "Dowody",
      title: "Zbudowany do pracy. Zaprojektowany, by pokazać swoją wartość.",
      lead: "Nie publikujemy liczb, których nie możemy potwierdzić. Twój panel pokazuje je dla Twojego biura od pierwszego tygodnia, więc ocenisz Elliota po własnych wynikach.",
      items: [
        { title: "Czas odpowiedzi", text: "Każda wiadomość ma znacznik czasu, więc widzisz, jak szybko klient dostał odpowiedź.", icon: "bolt" },
        { title: "Obsłużone zapytania", text: "Rozmowy w każdym tygodniu i ile z nich Elliot obsłużył bez udziału człowieka.", icon: "chat" },
        { title: "Zakwalifikowani klienci", text: "Nowi klienci w każdym tygodniu, z potrzebami i oceną: gorący, ciepły lub zimny.", icon: "people" },
        { title: "Umówione prezentacje", text: "Prezentacje umówione w każdym tygodniu i to, który agent ma którą.", icon: "calendar" },
      ],
      note: "Studia przypadków pojawią się tu, gdy biura korzystające z Elliota zgodzą się podzielić wynikami.",
    },
    control: {
      eyebrow: "Kontrola człowieka",
      title: "AI przejmuje powtarzalną pracę. Twoi agenci zachowują kontrolę.",
      lead: "Elliot wspiera Twój zespół, nie zastępując relacji, na których opiera się sukces biura nieruchomości.",
      question: "Czy AI odbierze kontrolę mojemu zespołowi?",
      answer: "Nie. Elliot wspiera Twój zespół, a agenci są zawsze w obiegu.",
      items: [
        { title: "Cała historia rozmowy", text: "Każda wiadomość jest zapisana, więc każdy agent przeczyta, co zostało powiedziane.", icon: "eye" },
        { title: "Dane klienta na pierwszy rzut oka", text: "Budżet, lokalizacja, termin, finansowanie i ocena przy każdym kliencie.", icon: "people" },
        { title: "Przekazanie z podsumowaniem", text: "Gdy klient prosi o człowieka, Elliot przekazuje rozmowę z krótkim podsumowaniem.", icon: "handover" },
        { title: "Relacja należy do agentów", text: "Prezentacje, doradztwo, oferty i negocjacje zostają przy Twoim zespole.", icon: "home" },
        { title: "Zasady zatwierdzania, które ustalasz Ty", text: "Przypomnienia czekają na Twoją zgodę, chyba że pozwolisz im wychodzić same. W każdej rozmowie możesz wstrzymać Elliota i odpisać sam.", icon: "check" },
      ],
      screenAlt: "Skrzynka w panelu Elliota: klientka, która poprosiła o kontakt z człowiekiem, z podsumowaniem Elliota i jej numerem telefonu.",
      caption: "Skrzynka: klientka poprosiła o człowieka, a Elliot podsumował, czego potrzebuje. Dane przykładowe.",
      approvalsAlt: "Zatwierdzanie w panelu Elliota: dwa e-maile przygotowane przez Elliota obok wiadomości klientów, z przyciskami Edytuj, Odrzuć oraz Zatwierdź i wyślij.",
      approvalsCaption: "Zatwierdzanie: wiadomości przygotowane przez Elliota czekają tu, aż ktoś je zatwierdzi. Dane przykładowe.",
      link: "Jak działa przekazanie i zatwierdzanie",
    },
    setup: {
      eyebrow: "Wdrożenie",
      title: "Dopasowany do Twojego biura. Nie odwrotnie.",
      lead: "Każde biuro ma inne oferty, procesy, zespół i kanały kontaktu z klientem. Elliot jest konfigurowany wokół Twoich potrzeb.",
      areas: [
        { title: "Dane o ofertach", text: "Twoje oferty z arkusza lub dodane ręcznie, do tego opłaty, lokalizacje i FAQ.", icon: "home" },
        { title: "Komunikacja", text: "Czat na Twojej stronie i e-mail: Gmail albo przekierowanie z dowolnej innej skrzynki.", icon: "chat" },
        { title: "Praca zespołu", text: "Kto dostaje których klientów, co wymaga zgody i kiedy rozmowę przejmuje człowiek.", icon: "people" },
        { title: "Terminy", text: "Kalendarz Google każdego agenta, z potwierdzeniami i przypomnieniami.", icon: "calendar" },
      ],
      stepsTitle: "Trzy kroki do startu",
      steps: [
        { title: "Poznajemy", text: "Sprawdzamy, jak dziś trafiają do Ciebie zapytania i jak pracuje Twój zespół." },
        { title: "Konfigurujemy", text: "Ustawiamy oferty, zasady, kalendarze i kanały." },
        { title: "Startujemy", text: "Testujesz całą ścieżkę, zanim zobaczy ją jakikolwiek klient, a potem razem ją dopracowujemy." },
      ],
      integrations: "Elliot łączy się z Kalendarzem Google, Gmailem i innymi skrzynkami oraz z Twoim CRM przez webhook, Zapier lub Make.",
      integrationsLink: "Zobacz integracje",
      priceLabel: "Cennik",
      priceFrom: "Od",
      perMonth: "/ miesiąc",
      setupFrom: "+ jednorazowe wdrożenie od",
      priceNote: "Ceny netto. Ostateczna cena zależy od wielkości biura i ustalamy ją na piśmie.",
      priceLink: "Zobacz cennik",
    },
    cta: {
      title: "Zobacz, co Elliot może zrobić dla Twojego biura.",
      lead: "Sprawdź, jak recepcja AI może pomóc Twojemu zespołowi obsługiwać zapytania, kwalifikować klientów i organizować prezentacje.",
      primary: "Umów prezentację",
      secondary: "Napisz do nas",
      note: "Chcesz zobaczyć go na własnych ofertach? Napisz o tym przy rezerwacji, a przygotujemy kilka z nich na prezentację.",
    },
  },
};

// English and Polish must have the same items in the same order: a mismatch
// stops the build.
assertSameShape("home", RAW.en, RAW.pl);

export const HOME = RAW;
