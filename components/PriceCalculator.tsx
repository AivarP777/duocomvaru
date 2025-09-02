'use client'
import { useEffect, useMemo, useState } from "react";
import type { CalcData, CalcParent, CalcCategory } from "@/lib/calc-types";

// Small util for class names
function cx(...cls: Array<string | false | null | undefined>) {
  return cls.filter(Boolean).join(" ");
}

// Chunk categories into steps (pages)
const CATS_PER_STEP = 3;
function chunk<T>(arr: T[], size: number): T[][] {
  const out: T[][] = [];
  for (let i = 0; i < arr.length; i += size) out.push(arr.slice(i, i + size));
  return out;
}

// Currency utils
type Currency = "EUR" | "USD";
function formatMoney(value: number, currency: Currency) {
  const locale = currency === "EUR" ? "et-EE" : "en-US";
  return new Intl.NumberFormat(locale, { style: "currency", currency }).format(value);
}

export default function PriceCalculator({ data }: { data: CalcData }) {
  // Build parent list dynamically from Sanity
  const parents = data.parents ?? [];
  const [currentParentKey, setCurrentParentKey] = useState<string>(
    parents[0]?.key ?? "epood"
  );

  const parent: CalcParent | undefined = useMemo(
    () => parents.find((p) => p.key === currentParentKey),
    [parents, currentParentKey]
  );

  const categories: CalcCategory[] = parent?.categories ?? [];
  const steps = useMemo(() => chunk(categories, CATS_PER_STEP), [categories]);
  const [step, setStep] = useState(0);
  const totalSteps = steps.length || 1;

  // Currency UI
  const eurToUsd = data.settings?.hourRate ? 1.1 : 1.1; // override later via settings if you like
  const [currency, setCurrency] = useState<Currency>("EUR");
  const convert = (eur: number) => (currency === "EUR" ? eur : Math.round(eur * eurToUsd));

  // Selection state: categoryKey -> string | string[]
  const [selection, setSelection] = useState<Record<string, string | string[]>>({});

  // Reset defaults whenever parent changes
  useEffect(() => {
    const next: Record<string, string | string[]> = {};
    for (const cat of categories) {
      const defs = (cat.options ?? []).filter((o) => o.defaultSelected);
      if (defs.length) next[cat.key] = cat.multiple ? defs.map((d) => d.id) : defs[0].id;
    }
    setSelection(next);
    setStep(0);
  }, [parent?.key]);

const toggle = (cat: CalcCategory, id: string) => {
  setSelection((prev) => {
    const cur = prev[cat.key];

    if (cat.multiple) {
      const arr = Array.isArray(cur) ? [...cur] : [];
      const i = arr.indexOf(id);
      if (i >= 0) arr.splice(i, 1);
      else arr.push(id);

      // kui enam midagi valitud pole, eemalda key objketist
      if (arr.length === 0) {
        const { [cat.key]: _, ...rest } = prev;
        return rest;
      }
      return { ...prev, [cat.key]: arr };
    }

    // single-select: teine klikk sama peale = eemaldame valiku
    if (cur === id) {
      const { [cat.key]: _, ...rest } = prev;
      return rest;
    }

    return { ...prev, [cat.key]: id };
  });
};

  const summary = useMemo(() => {
    const base = parent?.basePrice ?? 0;
    let price = base;
    let hours = 0;

    for (const cat of categories) {
      const sel = selection[cat.key];
      const ids = cat.multiple
        ? Array.isArray(sel)
          ? (sel as string[])
          : []
        : sel
        ? [sel as string]
        : [];
      for (const id of ids) {
        const opt = (cat.options ?? []).find((o) => o.id === id);
        if (opt) {
          price += opt.price;
          hours += opt.hours;
        }
      }
    }

    const hoursPerDay = data.settings?.hoursPerDay ?? 6;
    const days = Math.ceil(hours / hoursPerDay);
    return { price, hours, days };
  }, [categories, selection, parent, data.settings]);

  const progress = ((step + 1) / (totalSteps || 1)) * 100;
  const stepCats = steps[step] ?? [];
  const stepTitle = stepCats.map((c) => c.title).join(" • ") || parent?.title || "";

  return (
    <div className="mx-auto max-w-6xl px-4 md:px-6 py-10 text-white">
      <div className="w-[1056px] h-[639px] bg-gradient-to-br from-black via-black to-purple-500 rounded-3xl border border-purple-500">
        {/* top bar */}
        <div className="px-5 md:px-8 pt-5 md:pt-7">
          <div className="flex items-center justify-between gap-4">
            <div className="text-xs md:text-sm opacity-70">
              {step + 1} — <span className="opacity-80">{step + 1}</span> of {totalSteps}
            </div>
            <div className="flex items-center gap-2">
              {parents.map((p) => (
                <button
                  key={p.key}
                  onClick={() => setCurrentParentKey(p.key)}
                  className={cx(
                    "px-3 py-1 rounded-full text-sm border transition",
                    currentParentKey === p.key
                      ? "bg-white text-black"
                      : "border-white/20 hover:border-white/40"
                  )}
                >
                  {p.title || p.key}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-3 h-[2px] w-full bg-white/10 rounded-full">
            <div
              className="h-full bg-gradient-to-r from-violet-400/80 via-fuchsia-400/80 to-pink-400/80 rounded-full"
              style={{ width: `${progress}%` }}
            />
          </div>

          <h2 className="mt-5 text-xl md:text-2xl font-semibold tracking-tight">
            {stepTitle || "Platform + Architecture"}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-[1fr_360px] gap-0 md:gap-6">
          {/* LEFT: categories */}
          <div className="p-5 md:p-8">
            {stepCats.length === 0 ? (
              <div className="text-sm opacity-70">Selle sammu jaoks pole kategooriaid.</div>
            ) : (
              stepCats.map((cat) => (
                <div key={cat.key} className="mb-6">
                  <div className="mb-2 flex items-baseline gap-2">
                    <div className="font-medium opacity-90">{cat.title}</div>
                    {cat.multiple && (
                      <span className="text-[11px] px-2 py-0.5 rounded-full bg-white/10 border border-white/10">
                        multi-select
                      </span>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {(cat.options ?? []).map((opt) => {
                      const sel = selection[cat.key];
                      const active = cat.multiple
                        ? Array.isArray(sel) && (sel as string[]).includes(opt.id)
                        : sel === opt.id;
                      return (
                        <button
                          key={opt.id}
                          onClick={() => toggle(cat, opt.id)}
                          className={cx(
                            "px-3 h-9 rounded-full border text-sm transition shadow-sm",
                            active
                              ? "bg-gradient-to-b from-violet-500 to-fuchsia-600 text-white border-transparent"
                              : "bg-white/5 border-white/15 hover:bg-white/10"
                          )}
                          title={`+€${opt.price} • ${opt.hours}h`}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))
            )}

            {/* step nav */}
            <div className="mt-8 flex items-center justify-between ">
              <button
                onClick={() => setStep((s) => Math.max(0, s - 1))}
                disabled={step === 0}
                className={cx(
                  "h-10 px-4 rounded-full border text-sm",
                  step === 0
                    ? "opacity-50 cursor-not-allowed border-white/10"
                    : "hover:border-white/40 border-white/20"
                )}
              >
                ← Previous
              </button>
              <button
                onClick={() => setStep((s) => Math.min(totalSteps - 1, s + 1))}
                disabled={step >= totalSteps - 1}
                className={cx(
                  "h-10 px-4 rounded-full text-sm font-medium shadow-lg",
                  step >= totalSteps - 1
                    ? "opacity-50 cursor-not-allowed bg-white/5"
                    : "bg-white text-black hover:bg-white/90"
                )}
              >
                Next step →
              </button>
            </div>
          </div>

          {/* RIGHT: summary */}
          <aside className="relative p-6 md:p-8 rounded-b-[28px] md:rounded-r-[28px] md:rounded-bl-none border-t md:border-l border-white/10 md:border-t-0 overflow-hidden">
            <div className="pointer-events-none absolute inset-0  via-fuchsia-600/20 to-transparent" />

            <div className="relative flex items-center justify-end gap-2 mb-6">
              <button
                onClick={() => setCurrency("EUR")}
                className={cx(
                  "px-3 py-1 rounded-full text-xs border",
                  currency === "EUR" ? "bg-white text-black" : "border-white/20"
                )}
              >
                Euro
              </button>
              <button
                onClick={() => setCurrency("USD")}
                className={cx(
                  "px-3 py-1 rounded-full text-xs border",
                  currency === "USD" ? "bg-white text-black" : "border-white/20"
                )}
              >
                USD
              </button>
            </div>

            <div className="relative">
              <div className="text-sm opacity-70 mb-1">Total</div>
              <div className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4">
                {formatMoney(convert(summary.price), currency)}
              </div>

              <div className="opacity-80 text-sm">Estimated time</div>
              <div className="text-2xl md:text-3xl font-semibold mb-6">
                {summary.days} Days
              </div>

              <p className="text-xs opacity-80 leading-relaxed">
                We know the first thing on your mind is usually price. Every project is unique, so instead of
                fixed pricing, this calculator helps estimate scope based on selected modules.
              </p>

              <a
                href="/contact?subject=Price%20Calculator"
                className="mt-8 inline-flex items-center justify-center h-11 px-5 rounded-full bg-white text-black font-medium shadow-lg hover:bg-white/90"
              >
                Let’s Talk
              </a>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
