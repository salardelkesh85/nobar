import { JalaliDate } from "@nobar/ui";
import { CalendarCheck, Home, Leaf, Truck } from "lucide-react";

const addDays = (iso: string, days: number) => new Date(new Date(iso).getTime() + days * 86_400_000).toISOString();

/**
 * Harvest → on the way → at the door → fresh until: the produce's whole life on one line, from the listing's
 * harvest date and the delivery quote for the buyer's city. Nothing here is estimated by the page itself.
 */
export function FreshJourney({ harvestedAt, etaTo, freshOnArrivalDays, city }: { harvestedAt: string; etaTo: string; freshOnArrivalDays: number; city: string }) {
  const steps = [
    { icon: Leaf, label: "برداشت از باغ", date: harvestedAt, done: true },
    { icon: Truck, label: "ارسال از مبدأ", date: null, done: true },
    { icon: Home, label: `رسیدن به ${city}`, date: etaTo, done: false },
    { icon: CalendarCheck, label: "تازه می‌ماند تا", date: addDays(etaTo, freshOnArrivalDays), done: false },
  ];
  return (
    <div className="nb-journey" aria-label="مسیر تازگی محصول">
      <p className="nb-journey-title">مسیر تازگی تا درِ خانه</p>
      <ol className="nb-journey-steps">
        {steps.map(({ icon: Icon, label, date, done }) => (
          <li key={label} className={done ? "is-done" : undefined}>
            <span className="nb-journey-dot" aria-hidden>
              <Icon className="size-4" />
            </span>
            <span className="nb-journey-label">{label}</span>
            <span className="nb-journey-date">{date ? <JalaliDate date={date} format="short" /> : "پس از سفارش"}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
