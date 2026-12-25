"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { ArtBanner, type ArtBannerData } from "./art-banner";

/**
 * Full-width hero: designed banners that slide every 5s, with Digikala-style dots (the current one stretches into a
 * pill) and round arrows on hover. Swipe on touch; pauses on hover, focus and hidden tabs; still with reduced motion.
 */
export function HeroSlider({ slides }: { slides: ArtBannerData[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStart = useRef<number | null>(null);
  const go = (next: number) => setIndex((next + slides.length) % slides.length);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (paused || reduce || slides.length < 2) return;
    const timer = window.setInterval(() => {
      if (document.visibilityState === "visible") setIndex((i) => (i + 1) % slides.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [paused, slides.length]);

  return (
    <section
      className="nb-hero-full"
      aria-roledescription="carousel"
      aria-label="پیشنهادهای ویژه"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onTouchStart={(e) => {
        touchStart.current = e.touches[0]?.clientX ?? null;
        setPaused(true);
      }}
      onTouchEnd={(e) => {
        const start = touchStart.current;
        const end = e.changedTouches[0]?.clientX;
        touchStart.current = null;
        setPaused(false);
        if (start === null || end === undefined || Math.abs(end - start) < 40) return;
        go(index + (end > start ? 1 : -1));
      }}
    >
      <div className="nb-hero-track" style={{ transform: `translate3d(${index * 100}%,0,0)` }}>
        {slides.map((s, i) => (
          <div key={s.href + i} className="nb-hero-slide" aria-roledescription="slide" aria-label={`${i + 1} از ${slides.length}`} aria-hidden={i !== index} inert={i !== index}>
            <ArtBanner data={s} size="hero" priority={i === 0} headingLevel={i === 0 ? "h1" : undefined} />
          </div>
        ))}
      </div>
      {slides.length > 1 ? (
        <>
          <div className="nb-hero-dots">
            {slides.map((s, i) => (
              <button key={s.title} type="button" onClick={() => go(i)} className="nb-hero-dot" aria-label={`اسلاید ${i + 1}: ${s.title}`} aria-current={i === index} />
            ))}
          </div>
          <div className="nb-hero-arrows">
            <button type="button" className="nb-hero-arrow" onClick={() => go(index - 1)} aria-label="اسلاید قبلی">
              <ChevronRight className="size-5" />
            </button>
            <button type="button" className="nb-hero-arrow" onClick={() => go(index + 1)} aria-label="اسلاید بعدی">
              <ChevronLeft className="size-5" />
            </button>
          </div>
        </>
      ) : null}
    </section>
  );
}
