# Website redesign, December 2026: audit, plan and report

The brief: make getelliot.eu communicate within seconds what Elliot is, the
problem it solves and why an agency should consider it, in the order
problem → solution → product → trust → implementation → conversion, without
inventing features, numbers or testimonials.

## 1. Audit (before)

**Architecture.** Next.js 14 (app router), TypeScript, Tailwind, no UI or
animation libraries. Two languages: English at `/`, Polish under `/pl`, every
page a twin (`lib/i18n.ts`), copy in `lib/content/*`, and a build-time check
that both languages have the same shape. Feature statuses in one place
(`lib/capabilities.ts`). Forms post to n8n webhooks (`services/elliotApi.ts`):
contact form, consultation booking with live free times, and the live demo.
The Elliot chat widget runs on every page.

**Homepage sections (14, about 14,400 px tall at 1440 px wide).** Hero ·
Why Elliot (chatbot comparison) · The problem · The customer journey (nine
stages) · How it works (five illustrated steps) · What Elliot does (eight
cards) · People and Elliot · The product (five screenshots) · Works with your
tools · Built for real estate · Managed advertising · You stay in control ·
What you can count on · Pricing · Final call to action.

**Repetition.** The journey was explained three times (journey, how it works,
what Elliot does) and human control three times (people and Elliot, you stay
in control, what you can count on). Pricing, the comparison and advertising
sat in the middle of the story.

**Accuracy problems found.**
- "Works with your tools" showed WhatsApp Business and ASARI CRM as
  "Connected", although both are `testing`.
- The "(in testing)" markers in running text had been switched off, so the
  How it works page said "WhatsApp if you use it" as if it were live.
- The booking page described the 30-minute demo as answering clients "on
  WhatsApp"; the conversations screen caption listed WhatsApp too.
- The hero picture (`hero-scene.webp`) could not be confirmed as a real
  screenshot (flagged in `docs/website-assets.md`).

**Visual problems.** Many look-alike card grids; alternating white, sky-blue
and navy sections; the hero artwork rather than the product; the desktop menu
only appeared from 1280 px.

**Technical risks.** Removing the Product page breaks links (solved with
permanent redirects); the English/Polish shape check fails the build if copy
drifts (kept, and used for all new copy).

## 2. Plan

| Before | After |
| --- | --- |
| Hero | **Retained, rebuilt**: new headline, real screenshot with three text cards |
| The problem | **Improved**: four short problems, no statistics |
| Customer journey + How it works + What Elliot does | **Merged** into five stages with who does each; detail **relocated** to Features |
| The product | **Improved**: example conversation, product tour video, live demo link, larger dashboard tabs |
| People and Elliot + You stay in control + What you can count on | **Merged** into Human control, with the inbox and approvals screens |
| Works with your tools | **Relocated** to Integrations; one line on the homepage |
| Why Elliot (comparison) | **Relocated** to Features |
| Built for real estate | **Removed** from the homepage (the Real estate page stays, linked in the footer) |
| Managed advertising | **Removed** from the homepage (its page stays, linked in the footer) |
| Pricing | **Condensed** into Implementation; full detail on the new Pricing page |
| — | **New**: Proof (what the dashboard reports, no numbers) |

Navigation: Features · Integrations · Pricing · About, with Book a demo,
sign-in and the language switch. The logo is the link home.

Look: deep navy and charcoal (`section-night`, `section-ink`), one hairline
between sections, the gold of the logo for the main action, electric blue
only for small product details. Plus Jakarta Sans as before.

## 3. What changed

**Homepage** (about 9,000 px at 1440 px): hero · problem · how it works ·
see Elliot in action · proof · human control · implementation and price ·
final call to action.

**New pages, both languages:** `/features` (replaces `/product`),
`/integrations`, `/pricing`, `/about`. Their copy is in
`lib/content/pages.ts`.

**No status labels.** The site shows no "Available now", "In testing" or
"Planned" labels (decided 24 December 2026). Features and Integrations list
only what is `live` in `lib/capabilities.ts`; items in testing stay in the
copy, hidden, and appear when their status becomes `live`. The build fails if
a sentence marks a capability that isn't live.

**New components** (`components/site/`): `Section`/`SectionHeader`,
`ChatPreview`, `DashboardTabs`, `ProductTour`, `ClosingCTA`,
`TrackClicks`. Page components in `components/pages/`.

**Removed** (no longer used): the old Product page components, Tools graphic,
Trust sections and their copy, Product showcase, `hero-scene.webp`,
`agent-viewing.webp`, and the copy for removed sections in
`lib/content/product.ts`.

**Accuracy fixes:** WhatsApp and ASARI removed from How it works, the
demo-call description, the conversations caption and the Real estate page;
nothing in testing is described as available anywhere.

**SEO:** new titles and descriptions per page, canonical and hreflang on the
new pages, Open Graph titles, a `SoftwareApplication` entry with the starting
price in the structured data, new pages in the sitemap, one `h1` per page.

**Conversion events:** links and buttons carry `data-track` (book demo,
contact, live demo, see Elliot in action, pricing) and the forms report
success (demo request, consultation booked, live demo opened). See below.

## 4. Preserved

Contact form, consultation booking, the live demo and its walkthrough, the
Elliot chat widget, sign-in link, both languages and the language switch,
legal pages (unchanged), How it works, Real estate and Managed advertising
pages, prices (€199 / month and €500 setup, from `lib/site.ts`), the logo and
fonts. Old addresses redirect: `/product` → `/features`, `/pl/produkt` →
`/pl/funkcje`, `/solutions` → `/features`.

## 5. Needs a decision or backend work

- **Analytics.** No analytics tool is connected and the privacy policy says
  the site uses no analytics cookies, so the events are not sent anywhere
  yet. To count them: turn on Vercel Web Analytics (cookieless), add the
  `@vercel/analytics` package and its `<Analytics />` component, and update
  the privacy policy first. `lib/track.ts` already hands events to it.
- **Performance metrics and case studies.** The Proof section names what the
  dashboard reports; replace it with real figures or case studies only with
  an agency's permission.
- **Usage limits.** The Pricing page says limits, if any, are written into
  each quote. Publish fixed limits there if you decide on them.
- **Testimonials.** A section like "Owners are handing the busywork to…" can
  be added once real clients agree.

## 6. Remaining issues

- The Terms of use (`lib/content/legal.ts`, both languages) still say "we
  mark features that are still in testing or not yet available". The site no
  longer marks them; it leaves them out. Update that sentence (and
  `LEGAL_UPDATED`) if you agree.
- How it works, Real estate, Managed advertising, Demo, Book and Contact keep
  their earlier light and sky-blue sections under the new dark page header.
- The Leads screenshot shows a WhatsApp icon on two sample leads (the real
  interface with sample data). Retake it without WhatsApp leads if that
  matters.
- The video voice-over ends with the old tagline.
- `public/og.png` predates the new headline.
