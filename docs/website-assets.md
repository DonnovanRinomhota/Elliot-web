# Website images: where they come from

Every picture on getelliot.eu, where it came from, and what is deliberately
kept off the site. Update this file whenever an image is added or replaced.

## Dashboard screenshots (`public/images/elliot/`)

Real screenshots of the Elliot dashboard (app.getelliot.eu), taken from the
current code running locally against **sample data only**: a demo agency
("Demo Nieruchomości"), invented clients, `@agency.example` addresses and
sample listings. No real client, agency, email address or phone number
appears in them. They were checked by eye before being added.

| File | Screen | Used on |
| --- | --- | --- |
| `dashboard-overview.webp` | Overview | Home (hero and tabs), Features, How it works |
| `dashboard-leads.webp` | Leads | Home (tabs), Features, Managed advertising |
| `dashboard-conversations.webp` | Conversations | Home (tabs), Features |
| `dashboard-listings.webp` | Listings | Features |
| `dashboard-calendar.webp` | Calendar | Home (tabs), Features, Real estate |
| `dashboard-inbox.webp` | Inbox: a client who asked for a person, with Elliot's summary | Home (human control), Features |
| `dashboard-approvals.webp` | Approvals: follow-up drafts waiting for an OK | Home (human control), Features |

The first five are 2000×1250 WebP (quality 82). The inbox (1660×480) and
approvals (1660×840) screens were taken in December 2026 the same way, at the
same scale, and cropped to the part of the page that matters (no sidebar).
The approvals screen shows the product's own "Blocked on WhatsApp 0" filter;
that is the real interface, not a claim that WhatsApp is live. Captions on the site say "Real Elliot
dashboard, shown with sample data." Copy for each screen lives in
`lib/content/screens.ts`.

**When the dashboard changes,** retake them the same way (sample data, same
size) rather than editing the pictures. Never take them from a real agency's
account.

### Screens kept off the website on purpose

Settings, approval rules, the internal control panel, system health,
onboarding, billing, team management and anything showing tokens, webhooks or
integration credentials. They either expose internal configuration or show
details of how the service is operated that don't belong in marketing.

## Photographs (`public/images/photos/`)

Supplied by the owner of Elliot, who confirmed they are his own or made for
him with AI tools. They show generic scenes, not a real agency, client or
property listing.

| File | Shows | Used on |
| --- | --- | --- |
| `apartment-interior.webp` | A modern apartment interior | Home (hero: the matching listing's thumbnail), Real estate page |

`agent-viewing.webp` was removed in December 2026 when the homepage section
that used it was merged into "Human control".

A third supplied image, an AI-generated mock-up of a "Property Matching"
screen, is **not used**: it imitates the product's interface without being a
real screenshot.

## Other artwork

| File | Notes |
| --- | --- |
| `public/og.png` | Social sharing image. Pre-dates the December 2026 redesign. |

`hero-scene.webp` (a laptop in a glass scene) was removed in December 2026: it
could not be confirmed as a real screenshot, so the hero now shows the real
Overview screenshot in a browser frame, with three text cards over it.

## Product tour video (`public/video/`)

| File | Notes |
| --- | --- |
| `elliot-product-tour.mp4` | 2:37, 1280×720, H.264/AAC, about 8.5 MB. Recorded from the real dashboard running locally with the same sample data as the screenshots; the "Real Elliot dashboard · sample data" label is in every frame. English voice-over is a synthetic voice (Kokoro, voice am_michael). Only loads when a visitor presses play. |
| `elliot-product-tour-poster.webp` | A frame from the video (the Overview), shown before play. |
| `elliot-product-tour.en.vtt` | English captions, from the voice-over script. |

The voice-over says the tagline "Keep every property enquiry moving", the
headline before December 2026. Re-record the last line if that matters.
