import { CATEGORIES, cityName, LISTINGS, PRODUCE_TYPES, SHOPS } from "@nobar/demo";
import { ArrowLeft, MapPin } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArtBanner, type BannerTheme } from "@/components/art-banner";
import { PageIntro } from "@/components/page-intro";
import { Photo } from "@/components/photo";

export const metadata: Metadata = { title: "دسته‌بندی‌ها" };

const THEME: Record<string, BannerTheme> = { fruit: "orchard", citrus: "citrus", veg: "pomegranate", greens: "greens", dried: "nuts" };
const BLURB: Record<string, string> = {
  fruit: "سیب، انار، انگور و میوه‌های فصل",
  citrus: "نارنگی، پرتقال و لیموشیرین شمال",
  veg: "گوجه، خیار، بادمجان و صیفی فضای باز",
  greens: "سبزی خوردن و اسفناج همان روز",
  dried: "گردو، زرشک و خرمای امسال",
};

export default function CategoriesPage() {
  const origins = [...new Set(SHOPS.filter((s) => s.status === "ACTIVE").map((s) => s.cityId))];
  const published = (typeId: string) => LISTINGS.filter((l) => l.produceTypeId === typeId && l.status === "PUBLISHED").length;
  return (
    <div className="nb-page">
      <PageIntro title="دسته‌بندی محصولات" description="میوه، سبزی و خشکبار؛ هر محصول از چند غرفه، با قیمت تمام‌شده تا شهر شما." href="/season" action="تقویم فصل" theme="citrus" produce={["orange", "apple-red", "herbs"]} asset="pagehead/categories" />
      <nav className="nb-chips nb-scroller" aria-label="رفتن به دسته">
        {CATEGORIES.map((c) => (
          <a key={c.id} href={`#category-${c.id}`} className="nb-chiplink">
            <Photo kind={c.art} alt="" sizes="28px" className="nb-chiplink-photo" />
            {c.name}
          </a>
        ))}
      </nav>
      {CATEGORIES.map((c) => {
        const types = PRODUCE_TYPES.filter((p) => p.categoryId === c.id && published(p.id) > 0);
        if (!types.length) return null;
        const total = types.reduce((n, t) => n + published(t.id), 0);
        return (
          <section key={c.id} id={`category-${c.id}`} className="nb-catblock scroll-mt-40" aria-label={c.name}>
            <ArtBanner
              data={{ asset: `category/${c.id}`, href: `/search?cat=${c.id}`, theme: THEME[c.id] ?? "orchard", kicker: `${total.toLocaleString("fa-IR")} محصول`, title: c.name, subtitle: BLURB[c.id], cta: "همه‌ی محصولات", produce: types.slice(0, 3).map((t) => t.id) }}
            />
            <ul className="nb-typegrid">
              {types.map((pt) => (
                <li key={pt.id}>
                  <Link href={`/p/${pt.id}`} className="nb-typecard">
                    <Photo kind={pt.id} alt="" sizes="96px" fallback={{ emoji: pt.emoji, hue: pt.hue }} className="nb-typecard-photo" />
                    <span className="nb-typecard-name">{pt.name}</span>
                    <span className="nb-typecard-count">{published(pt.id).toLocaleString("fa-IR")} محصول</span>
                    <ArrowLeft className="nb-typecard-go size-4" aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
      <section className="nb-section">
        <div className="nb-section-head">
          <div>
            <h2 className="nb-section-title">خرید از مبدأ</h2>
            <p className="nb-section-sub">محصول هر شهر، از باغدارهای همان‌جا</p>
          </div>
        </div>
        <ul className="nb-origins">
          {origins.map((id) => (
            <li key={id}>
              <Link href={`/origin/${id}`} className="nb-origin">
                <MapPin className="size-4" aria-hidden />
                <span>{cityName(id)}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
