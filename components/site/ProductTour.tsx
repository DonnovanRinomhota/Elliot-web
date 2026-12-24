"use client";

import { useState } from "react";
import Image from "next/image";
import poster from "@/public/video/elliot-product-tour-poster.webp";
import { track } from "@/lib/track";

// The product film (the real dashboard with sample data). Nothing loads until
// the visitor presses play: until then it's a poster image and a button.
export default function ProductTour({ play, length, captions, where }: { play: string; length: string; captions: string; where: string }) {
  const [started, setStarted] = useState(false);

  return (
    <div className="surface-strong relative aspect-video overflow-hidden rounded-[20px]">
      {started ? (
        <video
          className="h-full w-full bg-black"
          controls
          autoPlay
          playsInline
          preload="metadata"
          poster={poster.src}
        >
          <source src="/video/elliot-product-tour.mp4" type="video/mp4" />
          <track kind="captions" src="/video/elliot-product-tour.en.vtt" srcLang="en" label={captions} default />
        </video>
      ) : (
        <button
          type="button"
          onClick={() => {
            setStarted(true);
            track("tour_play", { where });
          }}
          className="group absolute inset-0 h-full w-full text-left"
          aria-label={`${play} (${length})`}
        >
          <Image src={poster} alt="" fill sizes="(min-width: 1024px) 640px, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.015]" />
          <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#050b16]/80 via-[#050b16]/10 to-transparent" />
          <span className="absolute bottom-5 left-5 flex items-center gap-3">
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-gold text-[#0b1426] shadow-gold transition-transform group-hover:scale-105">
              <svg viewBox="0 0 20 20" className="ml-1 h-5 w-5" fill="currentColor" aria-hidden="true">
                <path d="M6 4.5v11l9-5.5z" />
              </svg>
            </span>
            <span className="text-[15px] font-semibold text-white drop-shadow">
              {play}
              <span className="ml-2 font-normal text-white/70">{length}</span>
            </span>
          </span>
        </button>
      )}
    </div>
  );
}
