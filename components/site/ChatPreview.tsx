import { ElliotMark } from "@/components/ElliotLogoArt";
import type { ChatLine } from "@/lib/content/home";

// A written-out example of a client's conversation with Elliot (sample
// listings). Plain text, not a recording: the page says so underneath.
export default function ChatPreview({ header, headerSub, lines, className = "" }: { header: string; headerSub: string; lines: ChatLine[]; className?: string }) {
  return (
    <div className={`surface-strong overflow-hidden rounded-[24px] ${className}`}>
      <div className="flex items-center gap-3 border-b border-white/[0.08] px-5 py-4">
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0b1426] ring-1 ring-[#d9a56c]/50">
          <ElliotMark size={18} />
        </span>
        <span className="min-w-0">
          <span className="block truncate text-[14.5px] font-semibold text-white">{header}</span>
          <span className="flex items-center gap-1.5 text-[12.5px] text-white/55">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#4ade80]" />
            {headerSub}
          </span>
        </span>
      </div>
      <ol className="flex flex-col gap-3 px-4 py-5 text-[14px] leading-snug sm:px-5">
        {lines.map((l, i) =>
          l.from === "client" ? (
            <li key={i} className="ml-auto max-w-[85%] rounded-2xl rounded-br-md bg-[#2f6bff] px-3.5 py-2.5 text-white">
              {l.text}
            </li>
          ) : (
            <li key={i} className="flex max-w-[92%] items-end gap-2">
              <span aria-hidden="true" className="mb-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#0b1426] ring-1 ring-[#d9a56c]/40">
                <ElliotMark size={12} />
              </span>
              <div className="min-w-0 space-y-2">
                <p className="rounded-2xl rounded-bl-md border border-white/[0.08] bg-white/[0.05] px-3.5 py-2.5 text-white/90">{l.text}</p>
                {l.cards && (
                  <div className="grid gap-2 sm:grid-cols-2">
                    {l.cards.map((c) => (
                      <div key={c.title} className="rounded-xl border border-white/[0.1] bg-[#0b1527] px-3 py-2.5">
                        <p className="text-[13px] font-semibold text-white">{c.title}</p>
                        <p className="mt-0.5 text-[12px] text-white/55">{c.meta}</p>
                        <p className="mt-1.5 text-[13px] font-semibold text-[#f3d4a4]">{c.price}</p>
                      </div>
                    ))}
                  </div>
                )}
                {l.booked && (
                  <p className="inline-flex items-center gap-2 rounded-full border border-[#4ade80]/30 bg-[#4ade80]/10 px-3 py-1 text-[12.5px] font-semibold text-[#86efac]">
                    <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="m3.5 8.5 3 3 6-6.5" />
                    </svg>
                    {l.booked}
                  </p>
                )}
              </div>
            </li>
          ),
        )}
      </ol>
    </div>
  );
}
