"use client";

import { cityById, destinationCities, provinceById } from "@nobar/demo";
import { cn } from "@nobar/ui";
import { Check, ChevronDown, MapPin, Search, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useStore } from "@/lib/store";

export function CityPicker({ compact, variant = "inline" }: { compact?: boolean; variant?: "inline" | "chip" }) {
  const { dest, setDest } = useStore();
  const ref = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const city = cityById(dest);
  const cities = destinationCities().filter((c) => !query.trim() || c.name.includes(query.trim()) || (provinceById(c.provinceId)?.name ?? "").includes(query.trim()));

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
    if (!open) setQuery("");
  }, [open]);

  return (
    <>
      {variant === "chip" ? (
        <button type="button" onClick={() => setOpen(true)} className="nb-loc" aria-haspopup="dialog" aria-label={`شهر مقصد: ${city?.name ?? ""}؛ تغییر شهر`}>
          <span className="nb-loc-pin" aria-hidden>
            <MapPin className="size-4" />
          </span>
          <span className="nb-loc-text">
            <span className="nb-loc-caption">ارسال به</span>
            <span className="nb-loc-city">{city?.name}</span>
          </span>
          <ChevronDown className="nb-loc-chev size-4" aria-hidden />
        </button>
      ) : (
        <button type="button" onClick={() => setOpen(true)} className={cn("nobar-city-picker inline-flex min-h-11 items-center gap-1.5", compact && "nobar-city-picker-compact")} aria-haspopup="dialog">
          <MapPin className="size-4" aria-hidden />
          <span className="nobar-city-caption">ارسال به</span>
          <span className="font-extrabold">{city?.name}</span>
        </button>
      )}
      <dialog
        ref={ref}
        onClose={() => setOpen(false)}
        onClick={(e) => e.target === ref.current && setOpen(false)}
        className="m-auto w-[min(30rem,calc(100vw-2rem))] overflow-hidden rounded-[20px] border border-line bg-surface p-0 text-ink shadow-[var(--nb-sh-3)] backdrop:bg-black/45 backdrop:backdrop-blur-sm"
        aria-labelledby="city-picker-title"
      >
        <div className="flex items-center justify-between gap-3 p-5 pb-3">
          <div>
            <h2 id="city-picker-title" className="text-lg font-extrabold">به کدام شهر بفرستیم؟</h2>
            <p className="mt-1 text-[13px] text-ink-soft">فقط محصولاتی را می‌بینید که تازه به این شهر می‌رسند.</p>
          </div>
          <button type="button" onClick={() => setOpen(false)} className="grid size-10 shrink-0 place-items-center rounded-full bg-surface-2 hover:bg-surface-3" aria-label="بستن"><X className="size-5" /></button>
        </div>
        <div className="relative mx-5">
          <Search className="pointer-events-none absolute start-3.5 top-1/2 size-4 -translate-y-1/2 text-ink-soft" aria-hidden />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="جستجوی شهر یا استان"
            aria-label="جستجوی شهر"
            className="min-h-11 w-full rounded-[12px] border border-transparent bg-surface-2 ps-10 pe-3 text-sm outline-none focus:border-brand focus:bg-surface"
          />
        </div>
        <ul className="grid max-h-[55vh] grid-cols-2 gap-2 overflow-y-auto p-5 pt-3">
          {cities.length === 0 ? <li className="col-span-2 py-6 text-center text-sm text-ink-soft">شهری با این نام در فهرست ارسال نیست.</li> : null}
          {cities.map((c) => (
            <li key={c.id}>
              <button type="button" onClick={() => { setDest(c.id); setOpen(false); }} className={cn("flex min-h-13 w-full items-center justify-between rounded-[12px] border px-3 text-start transition-colors", c.id === dest ? "border-brand bg-brand-soft" : "border-line hover:border-brand hover:bg-surface-2")} aria-pressed={c.id === dest}>
                <span><span className="block font-bold">{c.name}</span><span className="block text-xs text-ink-soft">{provinceById(c.provinceId)?.name}</span></span>
                {c.id === dest ? <Check className="size-5 text-brand" aria-hidden /> : null}
              </button>
            </li>
          ))}
        </ul>
      </dialog>
    </>
  );
}
