"use client";

import {
  CATEGORIES,
  cityName,
  currentMonth,
  inSeason,
  isPeak,
  PRODUCE_TYPES,
  SHOPS,
  type SearchHit,
  type SearchParams,
  type Shop,
} from "@nobar/demo";
import { LogoMark, Toman } from "@nobar/ui";
import {
  ArrowLeft,
  BadgeCheck,
  CalendarDays,
  Clock3,
  Leaf,
  MapPin,
  Scale,
  ShieldCheck,
  Sparkles,
  Sprout,
  Star,
  Store,
  Tractor,
  Truck,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import { ListingCard, ListingRail, Rail } from "@/components/listing-card";
import { Photo } from "@/components/photo";
import { ArtBanner, type ArtBannerData } from "@/components/art-banner";
import { HeroSlider } from "@/components/hero-slider";
import { Recommendations } from "@/components/recommendations";
import { useCatalogSearch } from "@/lib/api-catalog";
import { API_URL } from "@/lib/api-config";
import { useStore } from "@/lib/store";

const RAIL = 20;
const fa = (n: number) => n.toLocaleString("fa-IR");

function Section({ title, sub, href, children, flat }: { title: string; sub?: string; href?: string; children: ReactNode; flat?: boolean }) {
  return (
    <section className={flat ? "nb-section is-flat" : "nb-section"}>
      <div className="nb-section-head">
        <div>
          <h2 className="nb-section-title">{title}</h2>
          {sub ? <p className="nb-section-sub">{sub}</p> : null}
        </div>
        {href ? (
          <Link href={href} className="nb-more">
            مشاهده همه <ArrowLeft className="size-4" aria-hidden />
          </Link>
        ) : null}
      </div>
      {children}
    </section>
  );
}

function RailSkeleton({ n = 6 }: { n?: number }) {
  return (
    <div className="nb-rail-track nb-scroller" aria-hidden>
      {Array.from({ length: n }, (_, i) => (
        <div key={i} className="nb-skel aspect-[3/5]" />
      ))}
    </div>
  );
}

/** One row of products from the catalog (the API in API mode, the demo data otherwise). */
function ProductRow(props: { params: SearchParams; title: string; sub?: string; href: string }) {
  const { result, loading } = useCatalogSearch(props.params, { pageSize: RAIL });
  const hits = result.hits.slice(0, RAIL);
  if (!loading && !hits.length) return null;
  return (
    <Section title={props.title} sub={props.sub} href={props.href}>
      {loading ? <RailSkeleton /> : <ListingRail hits={hits} label={props.title} />}
    </Section>
  );
}

/**
 * «پیشنهاد ویژه» panel on a pomegranate background: the season's first harvests, then the freshest listings for the
 * buyer's city. It scrolls by itself one card at a time. No fake countdown or discount — Nobar has none.
 */
function SpecialOffers({ dest }: { dest: string }) {
  const nobar = useCatalogSearch({ dest, nobarOnly: true, sort: "newest" }, { pageSize: 20 });
  const fresh = useCatalogSearch({ dest, sort: "freshness", freshOnly: true }, { pageSize: 24 });
  const loading = nobar.loading || fresh.loading;
  const hits = useMemo(() => {
    const seen = new Set<string>();
    return [...nobar.result.hits, ...fresh.result.hits].filter((h) => !seen.has(h.listing.id) && seen.add(h.listing.id)).slice(0, 20);
  }, [nobar.result.hits, fresh.result.hits]);
  if (!loading && !hits.length) return null;
  return (
    <section className="nb-deal" aria-labelledby="nb-deal-title">
      <div className="nb-deal-intro">
        <span className="nb-deal-mark" aria-hidden>
          <LogoMark className="size-9" />
        </span>
        <div>
          <h2 id="nb-deal-title" className="nb-deal-title">
            پیشنهاد
            <br />
            ویژه
          </h2>
          <p className="nb-deal-sub">نوبرهای فصل و تازه‌چین‌هایی که تازه به شهر شما می‌رسند.</p>
        </div>
        <span className="nb-deal-week">
          <Clock3 className="size-4" aria-hidden /> تازه‌شده امروز
        </span>
        <Link href="/search/?nobar=1" className="nb-deal-all">
          مشاهده همه <ArrowLeft className="size-4" aria-hidden />
        </Link>
      </div>
      {loading ? (
        <RailSkeleton n={5} />
      ) : (
        <Rail label="پیشنهاد ویژه" autoMs={3500}>
          {hits.map((h) => (
            <li key={h.listing.id}>
              <ListingCard hit={h} variant="row" />
            </li>
          ))}
          <li>
            <Link href="/search/?nobar=1" className="nb-deal-end">
              <span aria-hidden>
                <ArrowLeft className="size-6" />
              </span>
              همه‌ی پیشنهادها
            </Link>
          </li>
        </Rail>
      )}
    </section>
  );
}

const HERO: ArtBannerData[] = [
  { asset: "hero/pomegranate", href: "/p/pomegranate/", theme: "pomegranate", kicker: "نوبر این هفته", title: "انار ملس ساوه", subtitle: "دانه‌یاقوتی و آبدار، چیده‌شده همین هفته", cta: "خرید انار", produce: ["pomegranate", "barberry", "quince"], stamp: "برداشت این هفته" },
  { asset: "hero/citrus", href: "/search/?cat=citrus", theme: "citrus", kicker: "فصل مرکبات", title: "مرکبات شمال رسید", subtitle: "نارنگی، پرتقال و لیموشیرین از باغ‌های ساری", cta: "خرید مرکبات", produce: ["tangerine", "orange", "sweet-lime"], stamp: "نوبر فصل" },
  { asset: "hero/winter", href: "/season/", theme: "winter", kicker: "تقویم فصل", title: "میوه‌های زمستان", subtitle: "کیوی، خرمالو و به برای روزهای سرد", cta: "ببینید چه در فصل است", produce: ["kiwi", "persimmon", "quince"] },
  { asset: "hero/apple", href: "/p/apple-red/", theme: "orchard", kicker: "مستقیم از باغ", title: "سیب میاندوآب", subtitle: "دستی چیده و در باغ درجه‌بندی شده؛ بدون واسطه", cta: "خرید سیب", produce: ["apple-red", "apple-yellow", "walnut"], stamp: "از باغدار" },
  { asset: "hero/dried", href: "/search/?cat=dried", theme: "nuts", kicker: "محصول امسال", title: "خشکبار تازه", subtitle: "گردوی ارومیه، زرشک قائن و خرمای بم", cta: "خرید خشکبار", produce: ["walnut", "barberry", "dates-mazafati"] },
  { asset: "hero/greens", href: "/search/?cat=greens", theme: "greens", kicker: "برداشت امروز صبح", title: "سبزی تازه", subtitle: "سبزی خوردن و اسفناج، همان روزِ برداشت", cta: "خرید سبزی", produce: ["herbs", "spinach", "cucumber"], stamp: "امروز" },
];

const DUO_A: ArtBannerData[] = [
  { asset: "duo/kiwi", href: "/p/kiwi/", theme: "kiwi", kicker: "ارگانیک", title: "کیوی آستارا", subtitle: "سفت چیده شده تا سالم برسد", cta: "خرید کیوی", produce: ["kiwi", "persimmon"], stamp: "نوبر" },
  { asset: "duo/jiroft", href: "/search/?cat=veg", theme: "greens", kicker: "صیفی", title: "صیفی جیرفت", subtitle: "گوجه، خیار و بادمجان فضای باز", cta: "خرید صیفی", produce: ["tomato", "cucumber", "eggplant"] },
];
const DUO_B: ArtBannerData[] = [
  { asset: "duo/dates", href: "/p/dates-mazafati/", theme: "nuts", kicker: "هدیه", title: "خرمای مضافتی بم", subtitle: "نرم و تیره، در جعبه‌ی هدیه", cta: "خرید خرما", produce: ["dates-mazafati", "walnut"] },
  { asset: "duo/homemade", href: "/search/?q=%D8%B1%D8%A8", theme: "pomegranate", kicker: "برای خانه", title: "رب و مربای خانگی", subtitle: "انار ترش رب‌گیری و به معطر مربایی", cta: "دیدن محصولات", produce: ["pomegranate", "quince"] },
];

function Duo({ items }: { items: ArtBannerData[] }) {
  return (
    <div className="nb-duo">
      {items.map((b) => (
        <ArtBanner key={b.href} data={b} />
      ))}
    </div>
  );
}

/** Super-app shortcuts: each one opens a real filter or page. */
const SERVICES: Array<{ href: string; label: string; icon: LucideIcon; tone: string; tag?: string }> = [
  { href: "/search/?nobar=1", label: "نوبرها", icon: Sparkles, tone: "nobar" },
  { href: "/search/?fresh=1", label: "تازه‌چین", icon: Leaf, tone: "brand" },
  { href: "/search/?organic=1", label: "ارگانیک", icon: Sprout, tone: "lime" },
  { href: "/search/?sort=landed", label: "به‌صرفه‌ها", icon: Wallet, tone: "saffron" },
  { href: "/shops/", label: "غرفه‌ها", icon: Store, tone: "sky" },
  { href: "/season/", label: "تقویم فصل", icon: CalendarDays, tone: "violet" },
  { href: "/compare/", label: "مقایسه", icon: Scale, tone: "teal" },
  { href: "/baghboon/", label: "دستیار باغبون", icon: Sprout, tone: "ai", tag: "هوشمند" },
];

const TRUST: Array<{ icon: LucideIcon; tone: string; title: string; body: string }> = [
  { icon: ShieldCheck, tone: "brand", title: "پرداخت امانی", body: "پول تا تأیید تحویل نزد نوبر می‌ماند" },
  { icon: Leaf, tone: "lime", title: "تضمین تازگی", body: "تاریخ برداشت و تازگی در مقصد روی هر محصول" },
  { icon: Tractor, tone: "saffron", title: "مستقیم از باغدار", body: "بدون واسطه، از غرفه‌های تأییدشده" },
  { icon: Truck, tone: "sky", title: "ارسال سراسری", body: "قیمت تمام‌شده تا درِ خانه، پیش از خرید" },
];

function RankedItem({ hit, rank }: { hit: SearchHit; rank: number }) {
  const { listing: l, shop, type, offer } = hit;
  return (
    <li>
      <Link href={`/l/${l.id}/`} className="nb-rank-item">
        <Photo kind={type.id} alt="" fallback={{ emoji: type.emoji, hue: type.hue }} sizes="72px" className="nb-rank-photo" />
        <span className="nb-rank-no" aria-hidden>
          {fa(rank)}
        </span>
        <span className="nb-rank-text">
          <span className="nb-rank-title">{l.title}</span>
          <span className="nb-rank-meta">
            {shop.name}
            {shop.ratingCount ? (
              <span className="nb-rating">
                <Star className="size-3" aria-hidden /> {shop.ratingAvg.toLocaleString("fa-IR")}
              </span>
            ) : null}
          </span>
          <span className="nb-rank-price">
            <Toman rial={offer.landedPerKgRial} unit={false} /> <small>تومان هر کیلو، با ارسال</small>
          </span>
        </span>
      </Link>
    </li>
  );
}

function RankedList({ params, title, sub, href }: { params: SearchParams; title: string; sub: string; href: string }) {
  const { result, loading } = useCatalogSearch(params, { pageSize: 9 });
  const hits = result.hits.slice(0, 9);
  if (loading || hits.length < 3) return null;
  return (
    <Section title={title} sub={sub} href={href}>
      <ol className="nb-rank">
        {hits.map((h, i) => (
          <RankedItem key={h.listing.id} hit={h} rank={i + 1} />
        ))}
      </ol>
    </Section>
  );
}

type ShopTile = Pick<Shop, "id" | "name" | "cityId" | "ratingAvg" | "ratingCount" | "hue" | "type"> & { art?: string };

function useShops(): ShopTile[] {
  const [shops, setShops] = useState<ShopTile[]>(API_URL ? [] : [...SHOPS]);
  useEffect(() => {
    if (!API_URL) return;
    fetch(`${API_URL}/v1/shops`)
      .then((r) => (r.ok ? (r.json() as Promise<ShopTile[]>) : []))
      .then(setShops)
      .catch(() => setShops([]));
  }, []);
  return useMemo(() => [...shops].sort((a, b) => b.ratingAvg * Math.log1p(b.ratingCount) - a.ratingAvg * Math.log1p(a.ratingCount)).slice(0, 12), [shops]);
}

const SHOP_TYPE: Record<string, string> = { GROWER: "باغدار", SHOP: "میوه‌فروشی", COOPERATIVE: "تعاونی" };

const PROMPTS = ["سبد میوه برای ۶ نفر با ۸۰۰ هزار تومان", "انار ترش برای رب", "میوه‌ی شب یلدا", "ارزان‌ترین سیب تا تهران"];

export default function HomePage() {
  const { dest } = useStore();
  const month = currentMonth();
  const seasonal = PRODUCE_TYPES.filter((t) => inSeason(t, month)).sort((a, b) => Number(isPeak(b, month)) - Number(isPeak(a, month)));
  const shops = useShops();
  const city = cityName(dest);
  const origins = useMemo(() => {
    // the shop list per city comes from the demo data; with the API the section stays hidden
    if (API_URL) return [];
    const count = new Map<string, number>();
    for (const sh of SHOPS) if (sh.status === "ACTIVE") count.set(sh.cityId, (count.get(sh.cityId) ?? 0) + 1);
    return [...count].map(([id, n]) => ({ id, count: n })).sort((a, b) => b.count - a.count);
  }, []);


  return (
    <div className="nb-home">
      <HeroSlider slides={HERO} />

      <nav className="nb-services" aria-label="دسترسی سریع">
        {SERVICES.map(({ href, label, icon: Icon, tone, tag }) => (
          <Link key={href} href={href} className="nb-service">
            <span className={`nb-service-icon nb-tone-${tone}`} aria-hidden>
              <Icon className="size-7" strokeWidth={1.8} />
              {tag ? <span className="nb-service-tag">{tag}</span> : null}
            </span>
            <span className="nb-service-label">{label}</span>
          </Link>
        ))}
      </nav>

      <Section title="میوه و سبزی فصل" sub="آنچه این روزها از باغ می‌رسد" href="/season/">
        <ul className="nb-stories nb-scroller" aria-label="محصولات فصل">
          {seasonal.slice(0, 14).map((t) => (
            <li key={t.id}>
              <Link href={`/p/${t.id}/`} className="nb-story">
                <span className="nb-story-ring">
                  <Photo kind={t.id} alt="" fallback={{ emoji: t.emoji, hue: t.hue }} sizes="80px" className="nb-story-photo" />
                </span>
                <span className="nb-story-name">{t.name}</span>
                {isPeak(t, month) ? <span className="nb-story-peak">اوج فصل</span> : null}
              </Link>
            </li>
          ))}
          <li>
            <Link href="/categories/" className="nb-story nb-story-all">
              <span className="nb-story-ring" aria-hidden>
                <ArrowLeft className="size-6" />
              </span>
              <span className="nb-story-name">همه</span>
            </Link>
          </li>
        </ul>
      </Section>

      <SpecialOffers dest={dest} />

      <ul className="nb-trust" aria-label="چرا نوبر">
        {TRUST.map(({ icon: Icon, tone, title, body }) => (
          <li key={title} className="nb-trust-item">
            <span className={`nb-trust-icon nb-tone-${tone}`} aria-hidden>
              <Icon className="size-6" strokeWidth={1.8} />
            </span>
            <span>
              <strong>{title}</strong>
              <span>{body}</span>
            </span>
          </li>
        ))}
      </ul>

      <Section title="خرید بر اساس دسته‌بندی" href="/categories/">
        <ul className="nb-cats">
          {CATEGORIES.map((c) => (
            <li key={c.id}>
              <Link href={`/search/?cat=${c.id}`} className="nb-cat">
                <Photo kind={c.art} alt="" fallback={{ emoji: c.emoji, hue: 120 }} sizes="96px" className="nb-cat-photo" />
                <span className="nb-cat-name">{c.name}</span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Duo items={DUO_A} />

      <Recommendations for={{ home: true }} title="پیشنهاد امروز برای شما" />

      <ProductRow params={{ dest, sort: "freshness" }} title={`تازه‌ترین‌ها برای ${city}`} sub="بیشترین روزهای تازگی هنگام رسیدن" href="/search/?sort=freshness&fresh=1" />

      <section className="nb-ai" aria-labelledby="nb-ai-title">
        <div>
          <span className="nb-ai-kicker">
            <Sparkles className="size-3.5" aria-hidden /> دستیار هوشمند خرید
          </span>
          <h2 id="nb-ai-title">
            بگو چه می‌خواهی،
            <br />
            باغبون سبدت را می‌چیند
          </h2>
          <p>قیمت‌ها و موجودی را از خود نوبر می‌خواند، تازه‌ترین‌ها را تا شهرت پیدا می‌کند و پیش از خرید از تو تأیید می‌گیرد.</p>
          <Link href="/baghboon/" className="nb-ai-cta">
            گفت‌وگو با باغبون <ArrowLeft className="size-4" aria-hidden />
          </Link>
        </div>
        <div className="nb-ai-chat" aria-hidden>
          <p className="nb-bubble nb-bubble-me">برای ۶ نفر یه سبد میوه می‌خوام، تا ۸۰۰ هزار تومن</p>
          <p className="nb-bubble nb-bubble-ai">از غرفه‌هایی که تا {city} تازه می‌رسند سه سبد چیدم، با قیمت تمام‌شده. کدام را ببینیم؟</p>
          <div className="nb-ai-prompts">
            {PROMPTS.map((p) => (
              <Link key={p} href={`/baghboon/?q=${encodeURIComponent(p)}`} className="nb-ai-prompt" tabIndex={-1}>
                {p}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Duo items={DUO_B} />

      {CATEGORIES.map((c) => (
        <ProductRow key={c.id} params={{ dest, category: c.id, sort: "rating" }} title={c.name} sub={`بهترین ${c.name} تا ${city}، به ترتیب امتیاز`} href={`/search/?cat=${c.id}`} />
      ))}

      <ProductRow params={{ dest, sort: "landed" }} title="به‌صرفه‌ترین تا درِ خانه" sub="ارزان‌ترین قیمت هر کیلو، با هزینه‌ی ارسال" href="/search/?sort=landed" />

      {shops.length ? (
        <Section title="غرفه‌های برتر" sub="باغدارها و فروشنده‌های محبوب خریدارها" href="/shops/">
          <Rail label="غرفه‌های برتر">
            {shops.map((s) => (
              <li key={s.id}>
                <Link href={`/shop/${s.id}/`} className="nb-shop">
                  {s.art ? (
                    <Photo kind={s.art} alt="" fallback={{ emoji: "🧺", hue: s.hue }} sizes="64px" className="nb-shop-avatar" />
                  ) : (
                    <span className="nb-shop-avatar" aria-hidden>
                      <Store className="size-7" strokeWidth={1.7} />
                    </span>
                  )}
                  <span className="nb-shop-name">{s.name}</span>
                  <span className="nb-shop-meta">
                    <MapPin className="size-3" aria-hidden /> {cityName(s.cityId)} · {SHOP_TYPE[s.type] ?? ""}
                  </span>
                  {s.ratingCount ? (
                    <span className="nb-rating">
                      <Star className="size-3.5" aria-hidden /> {s.ratingAvg.toLocaleString("fa-IR")} <span className="font-normal text-ink-soft">({fa(s.ratingCount)} نظر)</span>
                    </span>
                  ) : (
                    <span className="nb-shop-verified">غرفه‌ی تازه</span>
                  )}
                  <span className="nb-shop-verified">
                    <BadgeCheck className="size-3.5" aria-hidden /> تأییدشده
                  </span>
                  <span className="nb-shop-cta">مشاهده غرفه</span>
                </Link>
              </li>
            ))}
          </Rail>
        </Section>
      ) : null}

      <RankedList params={{ dest, sort: "rating" }} title="از غرفه‌های با بهترین امتیاز" sub="به ترتیب امتیاز خریدارها به غرفه" href="/search/?sort=rating" />

      {origins.length ? (
        <Section title="خرید از مبدأ" sub="محصول هر شهر، از باغدارهای همان‌جا">
          <ul className="nb-origins">
            {origins.map((o) => (
              <li key={o.id}>
                <Link href={`/origin/${o.id}/`} className="nb-origin">
                  <MapPin className="size-4" aria-hidden />
                  <span>{cityName(o.id)}</span>
                  <small>{fa(o.count)} غرفه</small>
                </Link>
              </li>
            ))}
          </ul>
        </Section>
      ) : null}

      <Link href="/about/sell/" className="nb-sell">
        <span>
          <strong>باغ یا مغازه‌ی میوه دارید؟</strong>
          <span>در نوبر مستقیم به خریدارهای سراسر ایران بفروشید؛ ثبت غرفه رایگان است.</span>
        </span>
        <span className="nb-sell-cta">
          ثبت غرفه <ArrowLeft className="size-4" aria-hidden />
        </span>
      </Link>
    </div>
  );
}

