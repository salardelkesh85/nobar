"use client";

import { ArrowLeft, ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export interface Promo {
  href: string;
  src: string;
  kicker?: string;
  title: string;
  body: string;
  cta: string;
}

/** Home banner slider: swipe, arrows, dots; pauses on hover and when the tab is hidden; respects reduced motion. */
export function PromoCarousel({ slides }: { slides: Promo[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStart = useRef<number | null>(null);
  const go = (next: number) => setIndex((next + slides.length) % slides.length);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (paused || reduce || slides.length < 2) return;
    const timer = window.setInterval(() => {
      if (document.visibilityState === "visible") setIndex((i) => (i + 1) % slides.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [paused, slides.length]);

  return (
    <section
      className="nb-slider"
      aria-roledescription="carousel"
      aria-label="پیشنهادهای ویژه"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onTouchStart={(e) => {
        touchStart.current = e.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(e) => {
        const start = touchStart.current;
        const end = e.changedTouches[0]?.clientX;
        touchStart.current = null;
        if (start === null || end === undefined || Math.abs(end - start) < 40) return;
        // right-to-left page: swiping toward the right shows the next slide
        go(index + (end > start ? 1 : -1));
      }}
    >
      <div className="nb-slider-track" style={{ transform: `translate3d(${index * 100}%,0,0)` }}>
        {slides.map((s, i) => (
          <Link
            key={s.href + i}
            href={s.href}
            className="nb-slide"
            aria-roledescription="slide"
            aria-label={`${i + 1} از ${slides.length}: ${s.title}`}
            aria-hidden={i !== index}
            tabIndex={i === index ? 0 : -1}
          >
            <Image src={s.src} alt="" fill priority={i === 0} sizes="(max-width: 1023px) 100vw, 920px" className="nb-slide-img" />
            <span className="nb-slide-shade" />
            <span className="nb-slide-copy">
              {s.kicker ? <span className="nb-slide-kicker">{s.kicker}</span> : null}
              {i === 0 ? <h1 className="nb-slide-title">{s.title}</h1> : <span className="nb-slide-title">{s.title}</span>}
              <span className="nb-slide-body">{s.body}</span>
              <span className="nb-slide-cta">
                {s.cta} <ArrowLeft className="size-4" aria-hidden />
              </span>
            </span>
          </Link>
        ))}
      </div>
      {slides.length > 1 ? (
        <>
          <div className="nb-slider-dots">
            {slides.map((s, i) => (
              <button key={s.title} type="button" onClick={() => go(i)} className="nb-slider-dot" aria-label={`اسلاید ${i + 1}`} aria-current={i === index} />
            ))}
          </div>
          <div className="nb-slider-arrows">
            <button type="button" className="nb-slider-arrow" onClick={() => go(index - 1)} aria-label="اسلاید قبلی">
              <ChevronRight className="size-5" />
            </button>
            <button type="button" className="nb-slider-arrow" onClick={() => go(index + 1)} aria-label="اسلاید بعدی">
              <ChevronLeft className="size-5" />
            </button>
          </div>
        </>
      ) : null}
    </section>
  );
}
