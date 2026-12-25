import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { artAsset } from "@/lib/art-assets";
import { Photo } from "./photo";

export type BannerTheme = "pomegranate" | "citrus" | "orchard" | "winter" | "nuts" | "greens" | "kiwi";

export interface ArtBannerData {
  href: string;
  theme: BannerTheme;
  /** small tag above the title, e.g. «نوبر این هفته» */
  kicker?: string;
  title: string;
  /** a second line in a lighter weight */
  subtitle?: string;
  cta?: string;
  /** produce photo ids (lib/photos), largest first */
  produce: string[];
  /** a short stamp in the corner, e.g. «برداشت امروز» */
  stamp?: string;
  /** designed-artwork slot (lib/art-assets.ts); when its files exist they replace the code-drawn art */
  asset?: string;
}

/** Decorative pieces drawn in SVG, so every banner is made from code and stays sharp on any screen. */
function Leaf({ style }: { style: CSSProperties }) {
  return (
    <svg viewBox="0 0 64 64" className="nb-art-deco" style={style} aria-hidden>
      <path d="M8 56C8 28 28 8 56 8c0 28-20 48-48 48Z" fill="currentColor" />
      <path d="M12 52 50 14" stroke="rgb(255 255 255 / 0.45)" strokeWidth="2.5" strokeLinecap="round" fill="none" />
    </svg>
  );
}
function Flake({ style }: { style: CSSProperties }) {
  return (
    <svg viewBox="0 0 64 64" className="nb-art-deco" style={style} aria-hidden>
      <g stroke="currentColor" strokeWidth="3" strokeLinecap="round" fill="none">
        {[0, 60, 120].map((r) => (
          <g key={r} transform={`rotate(${r} 32 32)`}>
            <path d="M32 4v56" />
            <path d="m24 10 8 8 8-8M24 54l8-8 8 8" />
          </g>
        ))}
      </g>
    </svg>
  );
}
function Seeds({ style }: { style: CSSProperties }) {
  return (
    <svg viewBox="0 0 80 80" className="nb-art-deco" style={style} aria-hidden>
      {[
        [14, 18], [34, 10], [56, 20], [24, 38], [46, 34], [66, 44], [16, 60], [38, 56], [58, 66],
      ].map(([x, y], i) => (
        <ellipse key={i} cx={x} cy={y} rx="5" ry="7" transform={`rotate(${i * 37} ${x} ${y})`} fill="currentColor" />
      ))}
    </svg>
  );
}
function Sun({ style }: { style: CSSProperties }) {
  return (
    <svg viewBox="0 0 100 100" className="nb-art-deco" style={style} aria-hidden>
      <circle cx="50" cy="50" r="22" fill="currentColor" />
      <g stroke="currentColor" strokeWidth="5" strokeLinecap="round">
        {Array.from({ length: 12 }, (_, i) => (
          <path key={i} d="M50 8v12" transform={`rotate(${i * 30} 50 50)`} />
        ))}
      </g>
    </svg>
  );
}

// Ornaments sit on the picture side (inline-end), never over the headline.
const DECOR: Record<BannerTheme, ReactNode> = {
  pomegranate: (
    <>
      <Seeds style={{ insetInlineEnd: "4%", top: "8%", width: 86, color: "rgb(255 255 255 / 0.16)" }} />
      <Seeds style={{ insetInlineEnd: "40%", bottom: "-4%", width: 70, color: "rgb(255 180 190 / 0.18)" }} />
      <Leaf style={{ insetInlineEnd: "34%", top: "10%", width: 40, color: "#3e8f4f" }} />
    </>
  ),
  citrus: (
    <>
      <Sun style={{ insetInlineEnd: "3%", top: "-14%", width: 150, color: "rgb(255 255 255 / 0.3)" }} />
      <Leaf style={{ insetInlineEnd: "38%", top: "12%", width: 44, color: "#2f8a43" }} />
      <Leaf style={{ insetInlineEnd: "6%", bottom: "8%", width: 34, color: "#3f9d52", transform: "scaleX(-1)" }} />
    </>
  ),
  orchard: (
    <>
      <Leaf style={{ insetInlineEnd: "4%", top: "8%", width: 60, color: "rgb(255 255 255 / 0.2)" }} />
      <Leaf style={{ insetInlineEnd: "40%", bottom: "6%", width: 40, color: "rgb(255 255 255 / 0.16)", transform: "rotate(90deg)" }} />
    </>
  ),
  winter: (
    <>
      <Flake style={{ insetInlineEnd: "5%", top: "10%", width: 58, color: "rgb(255 255 255 / 0.9)" }} />
      <Flake style={{ insetInlineEnd: "42%", top: "64%", width: 34, color: "rgb(255 255 255 / 0.75)" }} />
      <Flake style={{ insetInlineEnd: "8%", bottom: "12%", width: 26, color: "rgb(255 255 255 / 0.65)" }} />
    </>
  ),
  nuts: (
    <>
      <Seeds style={{ insetInlineEnd: "5%", top: "10%", width: 72, color: "rgb(255 230 180 / 0.22)" }} />
      <Leaf style={{ insetInlineEnd: "40%", bottom: "10%", width: 34, color: "rgb(255 255 255 / 0.16)" }} />
    </>
  ),
  greens: (
    <>
      <Leaf style={{ insetInlineEnd: "4%", top: "6%", width: 64, color: "rgb(255 255 255 / 0.5)" }} />
      <Leaf style={{ insetInlineEnd: "40%", bottom: "4%", width: 40, color: "rgb(255 255 255 / 0.45)", transform: "scaleX(-1)" }} />
    </>
  ),
  kiwi: (
    <>
      <Leaf style={{ insetInlineEnd: "6%", bottom: "10%", width: 48, color: "#4f8a1d" }} />
      <Seeds style={{ insetInlineEnd: "4%", top: "8%", width: 60, color: "rgb(40 50 20 / 0.14)" }} />
    </>
  ),
};

/** The banner theme that suits a produce photo id (lib/photos), for covers drawn from a shop's or category's produce. */
export function themeFor(kind: string | undefined): BannerTheme {
  if (!kind) return "orchard";
  if (["pomegranate", "barberry", "quince", "tomato"].includes(kind)) return "pomegranate";
  if (["tangerine", "orange", "sweet-lime", "persimmon", "pumpkin"].includes(kind)) return "citrus";
  if (["walnut", "dates-mazafati", "potato", "onion"].includes(kind)) return "nuts";
  if (["herbs", "spinach", "cucumber", "eggplant"].includes(kind)) return "greens";
  if (kind === "kiwi") return "kiwi";
  return "orchard";
}

/** The designer's picture for a slot (desktop and phone files), or nothing when the slot has no files yet. */
export function ArtPicture({ slot, priority }: { slot: string | undefined; priority?: boolean }) {
  const a = artAsset(slot);
  if (!a) return null;
  return (
    <picture className="nb-art-picture">
      <source media="(max-width: 767px)" srcSet={a.mobileSrc} />
      {/* eslint-disable-next-line @next/next/no-img-element -- static export: plain files, sized by CSS */}
      <img src={a.desktopSrc} alt="" loading={priority ? "eager" : "lazy"} decoding="async" draggable={false} />
    </picture>
  );
}

/** Class names a surface gets when its slot has designed artwork (hides the code-drawn ornaments and plates). */
export function artClass(slot: string | undefined): string {
  const a = artAsset(slot);
  return a ? (a.textInImage ? " has-art text-in-art" : " has-art") : "";
}

/** The glow and ornaments of a theme, for surfaces other than banners (page headers, shop covers). */
export function ArtDecor({ theme }: { theme: BannerTheme }) {
  return (
    <>
      <span className="nb-art-glow" aria-hidden />
      {DECOR[theme]}
    </>
  );
}

/** Up to three produce photos as floating plates, positioned by the surrounding `.nb-art-stage` rules. */
export function ArtPlates({ produce, sizes = "200px" }: { produce: string[]; sizes?: string }) {
  const [main, second, third] = produce;
  return (
    <>
      {third ? <Photo kind={third} alt="" sizes="120px" className="nb-art-plate nb-art-plate-3" /> : null}
      {second ? <Photo kind={second} alt="" sizes="160px" className="nb-art-plate nb-art-plate-2" /> : null}
      {main ? <Photo kind={main} alt="" sizes={sizes} className="nb-art-plate nb-art-plate-1" /> : null}
    </>
  );
}

/**
 * A designed promo banner made entirely from code: theme gradient, SVG ornaments, produce photos as round "plates"
 * and a bold headline with a pill button — the art-directed look of big marketplaces, without stock artwork.
 * `size`: "hero" for the full-width slider, "card" for the two-up rows.
 */
export function ArtBanner({ data, size = "card", priority, headingLevel }: { data: ArtBannerData; size?: "hero" | "card"; priority?: boolean; headingLevel?: "h1" | "h2" }) {
  const Title = headingLevel ?? "span";
  const [main, second, third] = data.produce;
  const designed = artAsset(data.asset);
  return (
    <Link href={data.href} className={`nb-art nb-art-${data.theme} nb-art-${size}${artClass(data.asset)}`}>
      <ArtPicture slot={data.asset} priority={priority} />
      {designed ? null : (
        <>
          <span className="nb-art-glow" aria-hidden />
          {DECOR[data.theme]}
        </>
      )}
      <span className="nb-art-copy">
        {data.kicker ? <span className="nb-art-kicker">{data.kicker}</span> : null}
        <Title className="nb-art-title">{data.title}</Title>
        {data.subtitle ? <span className="nb-art-sub">{data.subtitle}</span> : null}
        <span className="nb-art-cta">
          {data.cta ?? "خرید"} <ArrowLeft className="size-4" aria-hidden />
        </span>
      </span>
      <span className="nb-art-stage" aria-hidden hidden={designed ? true : undefined}>
        {third ? <Photo kind={third} alt="" sizes="160px" className="nb-art-plate nb-art-plate-3" /> : null}
        {second ? <Photo kind={second} alt="" sizes="200px" className="nb-art-plate nb-art-plate-2" /> : null}
        {main ? <Photo kind={main} alt="" sizes={size === "hero" ? "380px" : "260px"} priority={priority} className="nb-art-plate nb-art-plate-1" /> : null}
        {data.stamp ? <span className="nb-art-stamp">{data.stamp}</span> : null}
      </span>
    </Link>
  );
}
