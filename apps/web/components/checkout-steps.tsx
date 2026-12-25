import { Check, CreditCard, MapPin, ShoppingCart } from "lucide-react";

const STEPS = [
  { label: "سبد خرید", icon: ShoppingCart },
  { label: "آدرس و ارسال", icon: MapPin },
  { label: "پرداخت امن", icon: CreditCard },
];

/** Cart → shipping → payment progress: numbered steps joined by a line that fills as the buyer moves on. */
export function CheckoutSteps({ current }: { current: 0 | 1 | 2 }) {
  return (
    <ol className="nb-steps" aria-label="مراحل خرید">
      {STEPS.map(({ label, icon: Icon }, i) => (
        <li key={label} className={i < current ? "is-done" : i === current ? "is-current" : undefined} aria-current={i === current ? "step" : undefined}>
          <span className="nb-steps-dot" aria-hidden>
            {i < current ? <Check className="size-4" strokeWidth={3} /> : <Icon className="size-4" />}
          </span>
          <span className="nb-steps-label">{label}</span>
        </li>
      ))}
    </ol>
  );
}
