import { ProduceDefs } from "@nobar/ui";
import type { Metadata, Viewport } from "next";
import Script from "next/script";
import type { ReactNode } from "react";
import { BottomNav, CompareTray, SimpleVoiceFab, Toast } from "@/components/chrome";
import { AppBridge, AppHeaderSwitch } from "@/components/app-shell";
import { PageFrame } from "@/components/page-frame";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { IS_APP } from "@/lib/app-mode";
import { PREFS_BOOT_SCRIPT } from "@/lib/constants";
import { StoreProvider } from "@/lib/store";
import "./globals.css";
import "./studio.css";
import "./market.css";
import "./nobar.css";

export const metadata: Metadata = {
  title: { default: "نوبر — خرید تازه، مستقیم از باغ", template: "%s | نوبر" },
  description:
    "بازار آنلاین میوه و سبزی تازه، مستقیم از باغدار. تاریخ برداشت، تازگی در مقصد و قیمت تمام‌شده تا درِ خانه را ببینید.",
  applicationName: "نوبر",
  appleWebApp: { capable: true, title: "نوبر", statusBarStyle: "default" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#101c15" },
  ],
  width: "device-width",
  initialScale: 1,
  // the app draws behind the status and navigation bars and pads its own bars (market.css, "app mode")
  ...(IS_APP ? { viewportFit: "cover" as const } : {}),
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="fa"
      dir="rtl"
      className={IS_APP ? "is-app" : undefined}
      suppressHydrationWarning
    >
      <body className="studio-app nx min-h-dvh">
        <Script id="nobar-prefs" strategy="beforeInteractive">
          {PREFS_BOOT_SCRIPT}
        </Script>
        <ProduceDefs />
        <StoreProvider>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:start-2 focus:top-2 focus:z-50 focus:rounded-control focus:bg-surface focus:p-3"
          >
            رفتن به محتوای اصلی
          </a>
          <AppHeaderSwitch>
            <SiteHeader />
          </AppHeaderSwitch>
          <main id="main" className="studio-main">
            <PageFrame>{children}</PageFrame>
          </main>
          {IS_APP ? <AppBridge /> : <SiteFooter />}
          <CompareTray />
          <SimpleVoiceFab />
          <Toast />
          <BottomNav />
        </StoreProvider>
      </body>
    </html>
  );
}
