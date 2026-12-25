"use client";

import { isNobar, minPricePerKg, type SearchHit } from "@nobar/demo";
import { cn, Toman } from "@nobar/ui";
import { ChevronLeft, ChevronRight, Leaf, Star, Truck } from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { FavoriteToggle, QuickAdd } from "./actions";
import { Photo } from "./photo";

const FRESH_LABEL: Record<string, string> = {
  FRESH_PICKED: "تازه‌چین",
  FRESH: "تازه",
  GOOD: "مناسب",
  PREORDER: "پیش‌فروش",
  NOT_FRESH: "خارج از تازگی",
};

const fa = (n: number) => n.toLocaleString("fa-IR");

/**
 * Product card used in every grid and rail. The headline price is the landed price per kilo for the buyer's
 * city (goods plus delivery), Nobar's honest comparison number. The meter shows how much of the produce's shelf
 * life is left when it reaches the buyer — the one thing a fruit buyer cares about that other marketplaces hide.
 */
export function ListingCard({ hit, variant = "grid" }: { hit: SearchHit; variant?: "grid" | "row" }) {
  const { listing: l, shop, type, freshness, offer } = hit;
  const goodsPerKg = minPricePerKg(l);
  const firstPkg = l.packages[0]!;
  const eta = offer.delivery.etaMaxDays;
  const freshDays = offer.delivery.freshOnArrivalDays;
  const share = freshness.shelfDays > 0 ? Math.max(0.06, Math.min(1, freshDays / freshness.shelfDays)) : 0;
  const fresh = freshness.badge === "FRESH_PICKED" || freshness.badge === "FRESH";
  return (
    <article className={cn("nb-pcard group", variant === "row" && "is-compact")}>
      <div className="nb-pcard-media">
        <Photo kind={type.id} alt="" fallback={{ emoji: type.emoji, hue: type.hue }} sizes="(max-width: 640px) 50vw, 220px" className="nb-pcard-photo" />
        <div className="nb-pcard-badges">
          {isNobar(l) ? <span className="nb-chip nb-chip-nobar">نوبر</span> : null}
          <span className={cn("nb-chip", fresh ? "nb-chip-fresh" : "nb-chip-muted")}>
            {fresh ? <Leaf className="size-3" aria-hidden /> : null}
            {FRESH_LABEL[freshness.badge]}
          </span>
          {l.isOrganic ? <span className="nb-chip nb-chip-organic">ارگانیک</span> : null}
        </div>
        <FavoriteToggle listingId={l.id} className="nb-pcard-fav" />
      </div>

      <div className="nb-pcard-body">
        <h3 className="nb-pcard-title">
          <Link href={"/l/" + l.id} className="nb-pcard-link">
            {l.title}
          </Link>
        </h3>
        <p className="nb-pcard-meta">
          <span className="nb-pcard-shop">{shop.name}</span>
          {shop.ratingCount ? (
            <span className="nb-rating">
              <Star className="size-3" aria-hidden /> {shop.ratingAvg.toLocaleString("fa-IR")}
            </span>
          ) : null}
        </p>
        {freshness.badge !== "PREORDER" && freshDays > 0 ? (
          <div className="nb-fresh">
            <p className="nb-fresh-row">
              <span>تازگی در مقصد</span>
              <strong>{fa(freshDays)} روز</strong>
            </p>
            <div className={cn("nb-meter", share < 0.4 && "is-low")} role="presentation">
              <span style={{ width: `${Math.round(share * 100)}%` }} />
            </div>
          </div>
        ) : null}
        <p className="nb-pcard-meta">
          <Truck className="size-3.5 shrink-0" aria-hidden /> {eta === 0 ? "رسیدن امروز" : `رسیدن تا ${fa(eta)} روز`}
        </p>

        <div className="nb-pcard-foot">
          <div className="nb-price">
            <p className="nb-price-main">
              <Toman rial={offer.landedPerKgRial} unit={false} />
              <small>تومان</small>
            </p>
            <p className="nb-price-note">{goodsPerKg ? "هر کیلو، با ارسال" : firstPkg.label}</p>
          </div>
          <QuickAdd listingId={l.id} packageId={firstPkg.id} label={firstPkg.label} className="nb-pcard-add" />
        </div>
      </div>
    </article>
  );
}

export function ListingGrid({ hits, className }: { hits: SearchHit[]; className?: string }) {
  return (
    <div className={cn("nb-grid", className)}>
      {hits.map((h) => (
        <ListingCard key={h.listing.id} hit={h} />
      ))}
    </div>
  );
}

/**
 * Horizontal rail with scroll-snap; arrow buttons on devices with a pointer, swipe on touch. `autoMs` moves it one card
 * at a time and wraps to the start at the end; it pauses while the pointer, focus or a finger is on it, while the tab
 * is hidden, and never runs with reduced motion.
 */
export function Rail({ children, label, className, autoMs }: { children: ReactNode; label?: string; className?: string; autoMs?: number }) {
  const track = useRef<HTMLUListElement>(null);
  const wrap = useRef<HTMLDivElement>(null);
  // a finger on the rail pauses it for a few seconds after it lifts
  const touchedAt = useRef(0);
  const [edge, setEdge] = useState({ start: true, end: false });

  useEffect(() => {
    if (!autoMs || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      const el = track.current;
      const box = wrap.current;
      // read the live state each tick, so a missed "leave" event can never stop the rail for good
      const held = !box || box.matches(":hover") || box.contains(document.activeElement) || Date.now() - touchedAt.current < 4000;
      if (!el || held || document.visibilityState !== "visible") return;
      const first = el.firstElementChild as HTMLElement | null;
      const step = (first?.getBoundingClientRect().width ?? 200) + parseFloat(getComputedStyle(el).columnGap || "12");
      const pos = Math.abs(el.scrollLeft);
      // RTL: 0 is the start and positions grow negative toward the end
      const target = pos + el.clientWidth >= el.scrollWidth - 8 ? 0 : el.scrollLeft - step;
      el.scrollTo({ left: target, behavior: "smooth" });
      // some browsers skip smooth scrolling (background tabs, power saving): then jump
      window.setTimeout(() => {
        if (Math.abs(el.scrollLeft - target) > step / 2 && !box.matches(":hover")) el.scrollTo({ left: target });
      }, 900);
    }, autoMs);
    return () => window.clearInterval(timer);
  }, [autoMs]);

  const update = useCallback(() => {
    const el = track.current;
    if (!el) return;
    // RTL: scrollLeft is 0 at the start and negative toward the end
    const pos = Math.abs(el.scrollLeft);
    setEdge({ start: pos < 4, end: pos + el.clientWidth >= el.scrollWidth - 4 });
  }, []);

  useEffect(() => {
    update();
    const el = track.current;
    if (!el) return;
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [update]);

  const move = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    el.scrollBy({ left: -dir * el.clientWidth * 0.85, behavior: "smooth" });
  };

  return (
    <div ref={wrap} className={cn("nb-rail", className)} onTouchStart={() => (touchedAt.current = Date.now())} onTouchEnd={() => (touchedAt.current = Date.now())}>
      <ul ref={track} className="nb-rail-track nb-scroller" onScroll={update} aria-label={label}>
        {children}
      </ul>
      <button type="button" className="nb-rail-arrow nb-rail-prev" onClick={() => move(-1)} disabled={edge.start} aria-label="قبلی">
        <ChevronRight className="size-5" />
      </button>
      <button type="button" className="nb-rail-arrow nb-rail-next" onClick={() => move(1)} disabled={edge.end} aria-label="بعدی">
        <ChevronLeft className="size-5" />
      </button>
    </div>
  );
}

export function ListingRail({ hits, label }: { hits: SearchHit[]; label?: string }) {
  return (
    <Rail label={label}>
      {hits.map((h) => (
        <li key={h.listing.id}>
          <ListingCard hit={h} variant="row" />
        </li>
      ))}
    </Rail>
  );
}
