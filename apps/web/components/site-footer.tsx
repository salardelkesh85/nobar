import { BrandLogo } from "@nobar/ui";
import { ArrowLeft, BadgeCheck, ChevronUp, Headset, Leaf, Mail, MapPin, ShieldCheck, Smartphone, Truck, Wallet } from "lucide-react";
import Link from "next/link";

const COLUMNS: Array<[string, Array<[string, string]>]> = [
  [
    "با نوبر",
    [
      ["/about", "درباره‌ی نوبر"],
      ["/about/sell", "فروش در نوبر"],
      ["/shops", "غرفه‌ها و باغدارها"],
      ["/contact", "تماس با ما"],
    ],
  ],
  [
    "خدمات مشتریان",
    [
      ["/faq", "پرسش‌های متداول"],
      ["/orders", "پیگیری سفارش"],
      ["/about/escrow", "پرداخت امانی و بازپرداخت"],
      ["/terms", "قوانین خرید"],
      ["/privacy", "حریم خصوصی"],
    ],
  ],
  [
    "راهنمای خرید",
    [
      ["/search", "همه‌ی محصولات"],
      ["/categories", "دسته‌بندی‌ها"],
      ["/season", "تقویم فصل"],
      ["/compare", "مقایسه‌ی غرفه‌ها"],
      ["/baghboon", "باغبون، دستیار خرید"],
    ],
  ],
];

const PROMISES = [
  { icon: Truck, title: "تازه می‌رسد", body: "فقط محصولی که تازه به شهر شما برسد" },
  { icon: Wallet, title: "قیمت تمام‌شده", body: "کالا و ارسال، پیش از خرید" },
  { icon: ShieldCheck, title: "پول در امانت", body: "تا تحویل و پایان مهلت شکایت" },
  { icon: BadgeCheck, title: "فروشنده‌ی تأییدشده", body: "با مدارک هویتی، پیش از فروش" },
  { icon: Headset, title: "پیگیری سفارش", body: "از پرداخت تا تحویل، در حساب شما" },
];

/** Link to the Android app's download page; the block is hidden when it is not set. */
const ANDROID_URL = process.env.NEXT_PUBLIC_ANDROID_URL;

/** Store footer: promise strip on white, then a deep-green body with links, the seller call and the app. */
export function SiteFooter() {
  return (
    <footer className="nb-footer">
      <ul className="nb-footer-promises" aria-label="تعهدهای نوبر">
        {PROMISES.map(({ icon: Icon, title, body }) => (
          <li key={title}>
            <span className="nb-footer-promise-icon" aria-hidden>
              <Icon className="size-6" strokeWidth={1.7} />
            </span>
            <span>
              <strong>{title}</strong>
              <span>{body}</span>
            </span>
          </li>
        ))}
      </ul>

      <div className="nb-footer-body">
        <svg className="nb-footer-leaf" viewBox="0 0 64 64" aria-hidden>
          <path d="M8 56C8 28 28 8 56 8c0 28-20 48-48 48Z" fill="currentColor" />
        </svg>
        <div className="nb-footer-inner">
          <div className="nb-footer-about">
            <Link href="/" className="nb-footer-brand" aria-label="نوبر — صفحه‌ی اصلی">
              <BrandLogo height={42} tone="dark" />
            </Link>
            <p>بازار سراسری میوه و سبزی: باغدار و غرفه‌دار مستقیم به خریدار می‌فروشند و هر محصول فقط به شهری عرضه می‌شود که تازه به آن برسد.</p>
            <ul className="nb-footer-contact">
              <li>
                <MapPin className="size-4" aria-hidden /> منطقه‌ی آزمایشی: میاندوآب و ارومیه
              </li>
              <li>
                <Leaf className="size-4" aria-hidden /> از باغ تا سفره
              </li>
              <li>
                <Mail className="size-4" aria-hidden />
                <Link href="/contact">تماس با پشتیبانی</Link>
              </li>
            </ul>
          </div>

          {COLUMNS.map(([title, links]) => (
            <nav key={title} aria-label={title} className="nb-footer-col">
              <h2>{title}</h2>
              <ul>
                {links.map(([href, label]) => (
                  <li key={href}>
                    <Link href={href}>{label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div className="nb-footer-side">
            <div className="nb-footer-seller">
              <strong>باغ یا مغازه‌ی میوه دارید؟</strong>
              <span>محصول‌تان را مستقیم به خریدارهای سراسر ایران بفروشید.</span>
              <Link href="/about/sell">
                غرفه‌دار نوبر شوید <ArrowLeft className="size-4" aria-hidden />
              </Link>
            </div>
            {ANDROID_URL ? (
              <a href={ANDROID_URL} className="nb-footer-app" rel="noopener">
                <Smartphone className="size-6" strokeWidth={1.6} aria-hidden />
                <span>
                  <strong>اپلیکیشن اندروید نوبر</strong>
                  <small>دریافت فایل نصب</small>
                </span>
              </a>
            ) : null}
          </div>
        </div>

        <div className="nb-footer-bottom">
          <span>© ۱۴۰۵ نوبر</span>
          <span>نسخه‌ی نمایشی: داده‌ها و عکس‌ها نمونه‌اند و پرداخت واقعی انجام نمی‌شود.</span>
          <Link href="/about/credits">منابع تصاویر</Link>
          <a href="#main" className="nb-footer-totop">
            بازگشت به بالا <ChevronUp className="size-4" aria-hidden />
          </a>
        </div>
      </div>
    </footer>
  );
}
