import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button";
import { ElliotMark } from "@/components/ElliotLogoArt";
import { HomeIcon } from "@/components/home/HomeIcon";
import { Check } from "@/components/site/Section";
import type { HOME } from "@/lib/content/home";
import overview from "@/public/images/elliot/dashboard-overview.webp";
import apartment from "@/public/images/photos/apartment-interior.webp";

type HeroText = (typeof HOME)["en"]["hero"];

// Above the fold: the promise on the left, the product on the right. The
// picture is a real dashboard screenshot (sample data); the three cards over
// it are real text describing what Elliot does today: a reply, a matching
// listing and a booked viewing.
function Visual({ v }: { v: HeroText["visual"] }) {
  return (
    <div className="relative mx-auto mb-8 w-full max-w-[680px] lg:max-w-none">
      <div className="overflow-hidden rounded-[18px] border border-white/12 bg-[#0a1a36] shadow-[0_50px_100px_-50px_rgba(0,0,0,0.95),0_0_0_1px_rgba(255,255,255,0.03)]">
        <div className="flex items-center gap-1.5 border-b border-white/10 bg-white/[0.04] px-4 py-2.5">
          <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span aria-hidden="true" className="ml-3 rounded-md bg-white/[0.06] px-3 py-0.5 text-[11px] text-white/45">app.getelliot.eu</span>
          <span className="ml-auto truncate pl-3 text-[11px] text-white/45">{v.sample}</span>
        </div>
        <Image src={overview} alt={v.alt} priority sizes="(min-width: 1280px) 680px, (min-width: 1024px) 52vw, 100vw" className="block h-auto w-full" />
      </div>

      {/* On phones the cards sit under the picture; from sm up they float over it. */}
      <div className="relative z-10 -mt-12 px-2 sm:contents">
        {/* The client's question and Elliot's reply */}
        <div className="hero-card-in float-card relative w-[86%] rounded-2xl p-3 text-[13px] leading-snug sm:absolute sm:-left-6 sm:top-[36%] sm:w-[62%] sm:max-w-[330px] sm:p-4 sm:text-[13.5px] lg:-left-14" style={{ animationDelay: "0.25s" }}>
          <p className="ml-auto w-fit max-w-[92%] rounded-2xl rounded-br-md bg-[#2f6bff] px-3 py-2 text-white">{v.client}</p>
          <div className="mt-2.5 flex items-end gap-2">
            <span aria-hidden="true" className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#0b1426] ring-1 ring-[#d9a56c]/50">
              <ElliotMark size={12} />
            </span>
            <p className="rounded-2xl rounded-bl-md border border-white/10 bg-white/[0.06] px-3 py-2 text-white/90">{v.elliot}</p>
          </div>
          <p className="mt-2.5 flex items-center gap-2 pl-8 text-[11.5px] text-[#9cbcff]">
            <span aria-hidden="true" className="flex gap-0.5">
              <span className="typing-dot h-1 w-1 rounded-full bg-current" />
              <span className="typing-dot h-1 w-1 rounded-full bg-current" />
              <span className="typing-dot h-1 w-1 rounded-full bg-current" />
            </span>
            {v.replying}
          </p>
        </div>

        {/* A matching listing */}
        <div className="hero-card-in float-card absolute -bottom-6 left-[4%] hidden w-[50%] max-w-[300px] items-center gap-3 rounded-2xl p-2.5 sm:flex lg:-left-6" style={{ animationDelay: "0.45s" }}>
          <Image src={apartment} alt="" sizes="80px" className="h-14 w-16 shrink-0 rounded-lg object-cover" />
          <span className="min-w-0">
            <span className="block text-[11px] font-semibold uppercase tracking-[0.08em] text-[#9cbcff]">{v.matchLabel}</span>
            <span className="block truncate text-[13.5px] font-semibold text-white">{v.matchTitle}</span>
            <span className="block truncate text-[12px] text-white/55">{v.matchMeta}</span>
            <span className="block text-[12.5px] font-semibold text-[#f3d4a4]">{v.matchPrice}</span>
          </span>
        </div>

        {/* The booked viewing */}
        <div className="hero-card-in float-card relative -mt-5 ml-auto w-[62%] rounded-2xl p-3 sm:absolute sm:-bottom-8 sm:-right-4 sm:mt-0 sm:w-[48%] sm:max-w-[250px] sm:p-3.5 lg:-right-6" style={{ animationDelay: "0.65s" }}>
          <p className="flex items-center gap-2 text-[12.5px] font-semibold text-[#86efac]">
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#4ade80]/15">
              <Check className="h-3 w-3" />
            </span>
            {v.viewingLabel}
          </p>
          <p className="mt-1.5 text-[15px] font-semibold text-white sm:text-[16px]">{v.viewingWhen}</p>
          <p className="mt-1 flex items-center gap-1.5 text-[12px] text-white/55">
            <HomeIcon name="googleCalendar" className="h-3.5 w-3.5" />
            {v.viewingNote}
          </p>
        </div>
      </div>

    </div>
  );
}

export default function Hero({ t, bookHref, tourHref }: { t: HeroText; bookHref: string; tourHref: string }) {
  return (
    <section className="relative overflow-hidden">
      <div aria-hidden="true" className="absolute inset-0 bg-[#050b17]" />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(900px_600px_at_78%_38%,rgba(47,107,255,0.16),transparent_65%),radial-gradient(700px_420px_at_8%_0%,rgba(217,165,108,0.07),transparent_60%)]"
      />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="container-content relative grid grid-cols-[minmax(0,1fr)] items-center gap-14 pb-24 pt-32 md:pt-40 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)] lg:gap-12 lg:pb-28 xl:gap-16">
        <div className="max-w-[38rem]">
          <p className="eyebrow text-white/80">{t.eyebrow}</p>
          <h1 className="mt-7 text-balance text-[2.6rem] font-semibold leading-[1.04] tracking-[-0.04em] text-white sm:text-[3.4rem] xl:text-[4rem]">
            {t.title[0]} <span className="text-gold">{t.title[1]}</span>
          </h1>
          <p className="mt-7 max-w-[34rem] text-[17.5px] leading-relaxed text-white/75 md:text-[19px]">{t.lead}</p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <ButtonLink href={bookHref} size="lg" arrow data-track="book_demo_click" data-track-where="hero">
              {t.primary}
            </ButtonLink>
            <ButtonLink href={tourHref} variant="secondary" size="lg" data-track="see_in_action_click" data-track-where="hero">
              <svg viewBox="0 0 20 20" className="h-4 w-4" fill="currentColor" aria-hidden="true">
                <path d="M6 4.5v11l9-5.5z" />
              </svg>
              {t.secondary}
            </ButtonLink>
          </div>
          <ul className="mt-9 flex flex-wrap gap-x-6 gap-y-2.5 text-[14px] text-white/65">
            {t.points.map((p) => (
              <li key={p} className="flex items-center gap-2">
                <span className="text-[#e8c08e]">
                  <Check />
                </span>
                {p}
              </li>
            ))}
          </ul>
        </div>

        <Visual v={t.visual} />
      </div>
    </section>
  );
}
