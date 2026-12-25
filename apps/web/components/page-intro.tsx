import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { artClass, ArtDecor, ArtPicture, ArtPlates, type BannerTheme } from "./art-banner";

/**
 * Page header drawn like the home banners: theme gradient and ornaments, the title, one line of description, an
 * optional detail (a count) and link, and produce plates on the far side.
 */
export function PageIntro({
  title,
  description,
  children,
  href,
  action,
  theme = "orchard",
  produce = [],
  asset,
}: {
  /** kept for callers that still pass it; no longer shown */
  eyebrow?: string;
  title: string;
  description?: string;
  children?: ReactNode;
  href?: string;
  action?: string;
  theme?: BannerTheme;
  /** produce photo ids for the plates, largest first */
  produce?: string[];
  /** designed-artwork slot (lib/art-assets.ts) */
  asset?: string;
}) {
  const designed = artClass(asset) !== "";
  return (
    <header className={`nb-art nb-art-${theme} nb-pagehero${artClass(asset)}`}>
      <ArtPicture slot={asset} priority />
      {designed ? null : <ArtDecor theme={theme} />}
      <div className="nb-pagehero-copy">
        <h1 className="nb-pagehero-title">{title}</h1>
        {description ? <p className="nb-pagehero-sub">{description}</p> : null}
        {children || (href && action) ? (
          <div className="nb-pagehero-row">
            {children}
            {href && action ? (
              <Link href={href} className="nb-art-cta">
                {action} <ArrowLeft className="size-4" aria-hidden />
              </Link>
            ) : null}
          </div>
        ) : null}
      </div>
      {produce.length && !designed ? (
        <div className="nb-art-stage" aria-hidden>
          <ArtPlates produce={produce} />
        </div>
      ) : null}
    </header>
  );
}
