import { STATUS_LABEL, type Status } from "@/lib/capabilities";
import type { Locale } from "@/lib/i18n";

// The label next to anything that is not yet available, so nothing in testing
// or planned reads as a feature. `showLive` also labels what is available
// (used on the integrations page, where all three appear side by side).
const STYLE: Record<Status, string> = {
  live: "border-[#4ade80]/30 bg-[#4ade80]/10 text-[#86efac]",
  testing: "border-[#e8c08e]/35 bg-[#e8c08e]/10 text-[#f3d4a4]",
  planned: "border-white/15 bg-white/[0.05] text-white/65",
};

export default function StatusBadge({ status, locale, showLive = false }: { status: Status; locale: Locale; showLive?: boolean }) {
  if (status === "live" && !showLive) return null;
  return (
    <span className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-0.5 text-[12px] font-semibold ${STYLE[status]}`}>
      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-current" />
      {STATUS_LABEL[locale][status]}
    </span>
  );
}
