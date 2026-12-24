"use client";

import { useState } from "react";
import ScreenFrame from "@/components/showcase/ScreenFrame";
import { SCREENS, type ScreenKey } from "@/lib/content/screens";
import type { Locale } from "@/lib/i18n";

// Real dashboard screens behind a row of tabs, large enough to read.
export default function DashboardTabs({ locale, keys, label }: { locale: Locale; keys: ScreenKey[]; label: string }) {
  const all = SCREENS[locale];
  const items = keys.map((k) => all.items.find((i) => i.key === k)!).filter(Boolean);
  const [active, setActive] = useState(0);
  const s = items[active];

  return (
    <div>
      <div role="tablist" aria-label={label} className="-mx-6 flex gap-2 overflow-x-auto px-6 pb-1 md:mx-0 md:px-0">
        {items.map((item, i) => (
          <button
            key={item.key}
            type="button"
            role="tab"
            id={`tab-${item.key}`}
            aria-selected={i === active}
            aria-controls="dashboard-panel"
            onClick={() => setActive(i)}
            className={`min-h-[44px] shrink-0 rounded-full border px-5 text-[14.5px] font-medium transition-colors ${
              i === active ? "border-transparent bg-white text-[#0b1426]" : "border-white/15 bg-white/[0.03] text-white/75 hover:bg-white/[0.08] hover:text-white"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>
      <div id="dashboard-panel" role="tabpanel" aria-labelledby={`tab-${s.key}`} className="mt-6">
        <div className="grid gap-2 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:items-baseline md:gap-8">
          <h4 className="text-[19px] font-semibold tracking-[-0.01em] text-white">{s.title}</h4>
          <p className="text-[15px] leading-relaxed text-slate-600">{s.text}</p>
        </div>
        <ScreenFrame key={s.key} screen={s.key} alt={s.alt} sizes="(min-width: 1280px) 1200px, 100vw" className="screen-in mt-6" />
      </div>
    </div>
  );
}
