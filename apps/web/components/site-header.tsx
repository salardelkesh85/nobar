"use client";

import { BrandLogo } from "@nobar/ui";
import { toFaDigits } from "@nobar/fa";
import { CalendarDays, Headset, LogIn, Scale, ShoppingCart, Sparkles, Sprout, Store, User, Wallet } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useEffect, useRef, useState } from "react";
import { useStore } from "@/lib/store";
import { CityPicker } from "./city-picker";
import { MegaMenu } from "./mega-menu";
import { SearchBox } from "./search-box";

const NAV = [
  { href: "/search?nobar=1", label: "نوبرهای تازه", icon: Sparkles, nobar: true },
  { href: "/search?sort=landed", label: "به‌صرفه‌ترین‌ها", icon: Wallet },
  { href: "/shops", label: "غرفه‌ها", icon: Store },
  { href: "/season", label: "تقویم فصل", icon: CalendarDays },
  { href: "/compare", label: "مقایسه", icon: Scale },
] as const;

export function CartBadge() {
  const { cart, ready } = useStore();
  const n = cart.reduce((s, i) => s + i.qty, 0);
  if (!ready || n === 0) return null;
  return (
    <span className="nb-badge-count">
      {toFaDigits(n > 99 ? 99 : n)}
      <span className="sr-only"> قلم در سبد</span>
    </span>
  );
}

function Account() {
  const { user, ready } = useStore();
  if (ready && user)
    return (
      <Link href="/me" className="nb-btn-ghost">
        <User className="size-4" aria-hidden />
        <span className="max-w-28 truncate">{user.name || "حساب من"}</span>
      </Link>
    );
  return (
    <Link href="/login" className="nb-btn-ghost">
      <LogIn className="size-4" aria-hidden />
      ورود | ثبت‌نام
    </Link>
  );
}

/**
 * Store header: logo, delivery city (Snapp-style chip), search, assistant, account and cart; a category row under it
 * that slides away while scrolling down and comes back on the way up (Digikala-style). On phones the search gets its
 * own row and the category row gives way to the bottom navigation.
 */
export function SiteHeader() {
  const path = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [hideNav, setHideNav] = useState(false);
  const last = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 4);
      if (Math.abs(y - last.current) > 8) {
        setHideNav(y > 160 && y > last.current);
        last.current = y;
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const searchFallback = <div className="nb-skel h-[50px]" />;

  return (
    <header className="nb-header" data-scrolled={scrolled} data-hide-nav={hideNav}>
      <div className="nb-header-top">
        <Link href="/" aria-label="نوبر — صفحهٔ اصلی" className="nb-logo">
          <BrandLogo height={40} />
        </Link>
        <CityPicker variant="chip" />
        <div className="nb-search">
          <Suspense fallback={searchFallback}>
            <SearchBox />
          </Suspense>
        </div>
        <div className="nb-actions">
          <Link href="/baghboon" className="nb-btn-ai" aria-label="باغبون، دستیار هوشمند خرید">
            <Sprout className="size-4" aria-hidden />
            <span>دستیار باغبون</span>
          </Link>
          <Account />
          <Link href="/cart" className="nb-icon-btn" aria-label="سبد خرید">
            <ShoppingCart className="size-[22px]" strokeWidth={1.8} aria-hidden />
            <CartBadge />
          </Link>
        </div>
      </div>
      <div className="nb-header-mobile-search">
        <Suspense fallback={searchFallback}>
          <SearchBox />
        </Suspense>
      </div>
      <nav aria-label="دسته‌بندی اصلی" className="nb-nav">
        <div className="nb-nav-inner nb-scroller">
          <MegaMenu />
          <span className="nb-nav-sep" aria-hidden />
          {NAV.map(({ href, label, icon: Icon, ...rest }) => {
            const active = path !== "/" && href.startsWith(path) && !href.includes("?");
            return (
              <Link key={href} href={href} className={"nb-nav-link" + ("nobar" in rest ? " is-nobar" : "")} aria-current={active ? "page" : undefined}>
                <Icon className="size-4" aria-hidden /> {label}
              </Link>
            );
          })}
          <Link href="/about/sell" className="nb-nav-link nb-nav-end">
            <Store className="size-4" aria-hidden /> فروشنده شوید
          </Link>
          <Link href="/contact" className="nb-nav-link">
            <Headset className="size-4" aria-hidden /> پشتیبانی
          </Link>
        </div>
      </nav>
    </header>
  );
}
