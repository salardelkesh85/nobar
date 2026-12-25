import { cityName, LISTINGS, ratingBayes, SHOP_TYPE_FA, SHOPS } from "@nobar/demo";
import { ArrowLeft, BadgeCheck, MapPin, Package, Star } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { artClass, ArtDecor, ArtPicture, ArtPlates, themeFor } from "@/components/art-banner";
import { PageIntro } from "@/components/page-intro";

export const metadata: Metadata = { title: "غرفه‌ها" };

/** The produce a shop sells, most listings first: its cover shows them as plates. */
function produceOf(shopId: string, art: string): string[] {
  const count = new Map<string, number>();
  for (const l of LISTINGS) if (l.shopId === shopId && l.status === "PUBLISHED") count.set(l.produceTypeId, (count.get(l.produceTypeId) ?? 0) + 1);
  const kinds = [...count].sort((a, b) => b[1] - a[1]).map(([k]) => k);
  return [art, ...kinds.filter((k) => k !== art)].slice(0, 3);
}

export default function ShopsPage() {
  const shops = [...SHOPS].filter((s) => s.status === "ACTIVE").sort((a, b) => ratingBayes(b) - ratingBayes(a));
  return (
    <div className="nb-page">
      <PageIntro title="غرفه‌ها و باغدارها" description="فروشنده‌های تأییدشده‌ی نوبر از شهرهای ایران، به ترتیب امتیاز خریدارها." theme="orchard" produce={["apple-red", "pomegranate", "tangerine"]} asset="pagehead/shops">
        <span className="nb-art-kicker">{shops.length.toLocaleString("fa-IR")} غرفه‌ی فعال</span>
      </PageIntro>
      <ul className="nb-shopgrid">
        {shops.map((s) => {
          const theme = themeFor(s.art);
          const products = LISTINGS.filter((l) => l.shopId === s.id && l.status === "PUBLISHED").length;
          return (
            <li key={s.id}>
              <Link href={`/shop/${s.id}`} className="nb-shopcard">
                <span className={`nb-art nb-art-${theme} nb-shopcard-cover${artClass(`shop/${s.id}`)}`} aria-hidden>
                  <ArtPicture slot={`shop/${s.id}`} />
                  {artClass(`shop/${s.id}`) ? null : (
                    <>
                      <ArtDecor theme={theme} />
                      <span className="nb-art-stage">
                        <ArtPlates produce={produceOf(s.id, s.art)} sizes="140px" />
                      </span>
                    </>
                  )}
                  <span className="nb-shopcard-type">{SHOP_TYPE_FA[s.type]}</span>
                </span>
                <span className="nb-shopcard-body">
                  <span className="nb-shopcard-name">
                    {s.name}
                    <BadgeCheck className="size-4 text-brand" aria-label="هویت تأییدشده" />
                  </span>
                  <span className="nb-shopcard-meta">
                    <span>
                      <MapPin className="size-3.5" aria-hidden /> {cityName(s.cityId)}
                    </span>
                    <span>
                      <Package className="size-3.5" aria-hidden /> {products.toLocaleString("fa-IR")} محصول
                    </span>
                    <span className="nb-rating">
                      <Star className="size-3.5" aria-hidden /> {s.ratingAvg.toLocaleString("fa-IR")}
                      <small className="font-normal text-ink-soft">({s.ratingCount.toLocaleString("fa-IR")})</small>
                    </span>
                  </span>
                  <span className="nb-shopcard-story">«{s.story.title}»</span>
                  <span className="nb-shopcard-cta">
                    دیدن غرفه <ArrowLeft className="size-4" aria-hidden />
                  </span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
