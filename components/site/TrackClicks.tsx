"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { track, type TrackEvent } from "@/lib/track";

// One listener for the whole site: any link or button with data-track="…"
// reports that event, with data-track-where saying which part of the page it
// was in. Pages stay server components; nothing is sent anywhere unless an
// analytics tool is added (see lib/track.ts).
export default function TrackClicks() {
  const pathname = usePathname() || "/";
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement | null)?.closest<HTMLElement>("[data-track]");
      if (!el) return;
      track(el.dataset.track as TrackEvent, { where: el.dataset.trackWhere || "", page: pathname });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [pathname]);
  return null;
}
