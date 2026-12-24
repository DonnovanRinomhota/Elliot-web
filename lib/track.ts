// Conversion events (demo bookings, contact, live demo, product tour, pricing).
//
// No analytics service is connected and the privacy policy says the site uses
// no analytics cookies, so this sends nothing anywhere by itself. It hands each
// event to Vercel Web Analytics if that script is ever added (window.va), and
// always dispatches an "elliot:track" browser event, so a cookieless tool can
// be switched on later without touching the pages. No personal data is ever
// put into an event: only its name and where on the site it happened.

export type TrackEvent =
  | "book_demo_click"
  | "contact_click"
  | "live_demo_click"
  | "see_in_action_click"
  | "pricing_click"
  | "tour_play"
  | "demo_request_submitted"
  | "consultation_booked"
  | "live_demo_opened";

type Props = Record<string, string | number | boolean>;

declare global {
  interface Window {
    va?: (event: "event", payload: { name: string; data?: Props }) => void;
  }
}

export function track(name: TrackEvent, data: Props = {}): void {
  if (typeof window === "undefined") return;
  try {
    window.va?.("event", { name, data });
    window.dispatchEvent(new CustomEvent("elliot:track", { detail: { name, ...data } }));
  } catch {
    // Tracking must never break the page.
  }
}
