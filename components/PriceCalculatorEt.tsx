"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";

/**
 * DuoCom — Projekti Hinnakalkulaator (ET)
 */

type ProjectType = "landing" | "business" | "ecommerce" | "startup";

type Option = {
  key: string;
  label: string;
  hint?: string;
  price: number;
  timeDays?: number; // panus ajakulusse
  type?: "bool" | "number" | "select";
  min?: number;
  max?: number;
  step?: number;
  unit?: string;
  choices?: {
    value: string;
    label: string;
    price: number;
    timeDays?: number;
  }[];
};

const BASES: Record<
  ProjectType,
  { base: number; baseDays: number; title: string }
> = {
  landing: { base: 900, baseDays: 7, title: "Landing Page" },
  business: { base: 1800, baseDays: 14, title: "Ärikoduleht" },
  ecommerce: { base: 2800, baseDays: 18, title: "E-pood" },
  // numbreid me tegelikult ei kasuta startupi puhul kalkulatsioonis,
  // aga jätame mingi sisemise defaulti alles
  startup: { base: 3200, baseDays: 21, title: "Start-up MVP" },
};

// Valikud
const OPTIONS: Record<ProjectType, Option[]> = {
  landing: [
    {
      key: "customDesign",
      label: "Rätseplahendusega UI disain",
      hint: "Hero, sektsioonid, stiilisüsteem",
      price: 350,
      timeDays: 2,
      type: "bool",
    },
    {
      key: "animations",
      label: "Mikroanimatsioonid",
      hint: "Hover- ja reveal-efektid",
      price: 180,
      timeDays: 1,
      type: "bool",
    },
    {
      key: "cms",
      label: "CMS (blogi/sektsioonid)",
      price: 260,
      timeDays: 1,
      type: "bool",
    },
    {
      key: "seo",
      label: "SEO seadistus",
      price: 140,
      timeDays: 0.5,
      type: "bool",
    },
    {
      key: "copy",
      label: "Copywriting",
      price: 220,
      timeDays: 1,
      type: "bool",
    },
  ],
  business: [
    {
      key: "pages",
      label: "Lehekülgede arv",
      price: 140,
      timeDays: 0.6,
      type: "number",
      min: 3,
      max: 15,
      step: 1,
      unit: "lehte",
    },
    {
      key: "cms",
      label: "CMS (blogi, case studies)",
      price: 320,
      timeDays: 1.5,
      type: "bool",
    },
    {
      key: "design",
      label: "Disaini keerukus",
      type: "select",
      choices: [
        { value: "standard", label: "Standard", price: 0, timeDays: 0 },
        {
          value: "premium",
          label: "Premium visuaalid",
          price: 380,
          timeDays: 2,
        },
        {
          value: "branded",
          label: "Brändisüsteem",
          price: 620,
          timeDays: 3,
        },
      ],
      price: 0,
    },
    {
      key: "animations",
      label: "Edasijõudnud animatsioonid",
      price: 260,
      timeDays: 1.5,
      type: "bool",
    },
    {
      key: "seo",
      label: "SEO seadistus",
      price: 160,
      timeDays: 0.6,
      type: "bool",
    },
    {
      key: "integrations",
      label: "Integratsioonid (vormid, CRM, analüütika)",
      price: 240,
      timeDays: 1,
      type: "bool",
    },
  ],
  ecommerce: [
    {
      key: "products",
      label: "Algtoodete arv",
      price: 6,
      timeDays: 0.02,
      type: "number",
      min: 10,
      max: 500,
      step: 10,
      unit: "tk",
    },
    {
      key: "payments",
      label: "Maksed ja checkout",
      price: 420,
      timeDays: 2,
      type: "bool",
    },
    {
      key: "shipping",
      label: "Tarne ja maksud",
      price: 260,
      timeDays: 1,
      type: "bool",
    },
    {
      key: "catalogFilters",
      label: "Kataloogi filtrid",
      price: 220,
      timeDays: 1,
      type: "bool",
    },
    {
      key: "design",
      label: "Disaini keerukus",
      type: "select",
      choices: [
        { value: "standard", label: "Standard", price: 0, timeDays: 0 },
        {
          value: "premium",
          label: "Premium visuaalid",
          price: 420,
          timeDays: 2,
        },
      ],
      price: 0,
    },
    {
      key: "seo",
      label: "SEO + schema",
      price: 220,
      timeDays: 1,
      type: "bool",
    },
    {
      key: "cms",
      label: "CMS (blogi / landing builder)",
      price: 300,
      timeDays: 1,
      type: "bool",
    },
    {
      key: "training",
      label: "Admini koolitus",
      price: 150,
      timeDays: 0.5,
      type: "bool",
    },
  ],
  // Startup ei kasuta detailseid valikuid kalkulaatoris
  startup: [],
};

// Kiiruse kordajad
const URGENCY = [
  { key: "relaxed", label: "Rahulik", mul: 1.0 },
  { key: "standard", label: "Tavaline", mul: 1.15 },
  { key: "rush", label: "Kiire", mul: 1.3 },
] as const;

function SectionCard({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`
        relative rounded-2xl p-[1px]
        bg-gradient-to-r from-[#C22B89] via-[#498DAA] to-[#A76BF2]
        bg-[length:200%_200%] animate-gradient-flow
        shadow-[0_0_18px_rgba(167,107,242,0.35)]
        flex
        ${className}
      `}
    >
      <div
        className="
          rounded-2xl
          h-full w-full
          p-4 md:p-5
          bg-black
          [mask:linear-gradient(white,white)_content-box,linear-gradient(white,white)]
          [mask-composite:exclude]
        "
      >
        {children}
      </div>
    </div>
  );
}

type OptionValue = boolean | number | string;

export default function PriceCalculatorEt() {
  const [type, setType] = useState<ProjectType>("landing");

  const [state, setState] = useState<Record<string, OptionValue>>({
    pages: 5,
    products: 50,
    design: "standard",
  });

  const [urgency, setUrgency] =
    useState<(typeof URGENCY)[number]["key"]>("standard");

  // arvutame hinna / ajakulu
  const { total, days, breakdown } = useMemo(() => {
    if (type === "startup") {
      return {
        total: 0,
        days: 0,
        breakdown: [] as { label: string; amount: number }[],
      };
    }

    const base = BASES[type].base;
    const baseDays = BASES[type].baseDays;

    let sum = base;
    let d = baseDays;
    const items: { label: string; amount: number }[] = [
      { label: `${BASES[type].title} baas`, amount: base },
    ];

    for (const opt of OPTIONS[type]) {
      const v = state[opt.key];
      if (opt.type === "bool") {
        if (v) {
          sum += opt.price;
          d += opt.timeDays ?? 0;
          items.push({ label: opt.label, amount: opt.price });
        }
      } else if (opt.type === "number") {
        const qty = typeof v === "number" ? v : opt.min ?? 0;
        const amount = qty * opt.price;
        sum += amount;
        d += (opt.timeDays ?? 0) * qty;
        items.push({
          label: `${opt.label} × ${qty}${
            opt.unit ? ` ${opt.unit}` : ""
          }`,
          amount,
        });
      } else if (opt.type === "select" && opt.choices) {
        const choice =
          opt.choices.find((c) => c.value === v) ?? opt.choices[0];
        sum += choice.price;
        d += choice.timeDays ?? 0;
        items.push({
          label: `${opt.label}: ${choice.label}`,
          amount: choice.price,
        });
      }
    }

    const rushMul =
      URGENCY.find((u) => u.key === urgency)?.mul ?? 1;
    const total = Math.round(sum * rushMul);

    // ETA päevades; kiiruse puhul lühendame veidi
    const days = Math.max(
      Math.round(d / (rushMul > 1 ? 1.15 : 1)),
      1
    );

    return { total, days, breakdown: items };
  }, [type, state, urgency]);

  // vorminda päevade tekst (ilma "days", "wk", "d")
  const formatDays = (value: number) => {
    if (value >= 7) {
      const weeks = Math.floor(value / 7);
      const rest = value % 7;
      if (rest === 0) {
        return `${weeks} nädalat`;
      }
      return `${weeks} nädalat ${rest} päeva`;
    }
    return `${value} päeva`;
  };

  return (
    <section className="relative w-full max-w-[1000px] mx-auto px-5 md:px-8 py-10 text-white">
      <h1 className="text-2xl md:text-3xl font-semibold bg-[linear-gradient(92.46deg,#717186_-14.53%,#FEFEFE_45.84%,#887AB4_117.34%)] bg-clip-text text-transparent mb-6">
        Projekti hinnakalkulaator
      </h1>

      {/* Tüüp + kiirus */}
      <div className="grid md:grid-cols-3 gap-4 mb-6">
        <SectionCard className="md:col-span-2">
          {/* Projekti tüüp */}
          <label className="block text-sm text-white/80 mb-2">
            Projekti tüüp
          </label>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            {(
              [
                { key: "landing", label: "Landing Page" },
                { key: "business", label: "Ärikoduleht" },
                { key: "ecommerce", label: "E-pood" },
                { key: "startup", label: "Start-up MVP" },
              ] as { key: ProjectType; label: string }[]
            ).map((tItem) => (
              <button
                key={tItem.key}
                onClick={() => setType(tItem.key)}
                className={[
                  "rounded-xl px-4 py-2 text-sm transition border",
                  type === tItem.key
                    ? "bg:white bg-white text-black border-white"
                    : "bg-white/[0.06] text-white/90 border-white/10 hover:bg-white/10",
                ].join(" ")}
              >
                {tItem.label}
              </button>
            ))}
          </div>
        </SectionCard>

        <SectionCard>
          {/* Kiirus */}
          <label className="block text-sm text-white/80 mb-2">
            Kiirus
          </label>
          <div className="flex gap-2">
            {URGENCY.map((u) => (
              <button
                key={u.key}
                onClick={() => setUrgency(u.key)}
                className={[
                  "rounded-full px-4 py-2 text-sm transition border",
                  urgency === u.key
                    ? "bg-[#E2DEDE] text-[#2C2C2C] border-white"
                    : "bg-white/[0.06] text-white/90 border-white/10 hover:bg-white/10",
                ].join(" ")}
                title={`~${Math.round(u.mul * 100 - 100)}% hinna korrigeerimine`}
              >
                {u.label}
              </button>
            ))}
          </div>
        </SectionCard>
      </div>

      {/* Valikud + kokkuvõte */}
      <div className="grid md:grid-cols-3 gap-4">
        {/* Valikud */}
        <SectionCard className="md:col-span-2">
          <h3 className="text-lg font-medium mb-3">
            {BASES[type].title} valikud
          </h3>

          {type === "startup" ? (
            <div className="space-y-3 text-sm text-white/80">
              <p className="text-white/70">
                Start-up&apos;ide ja MVP-de puhul paneme eelarve
                paika koos vastavalt ideele, mahule ja turule
                jõudmise ajale. Iga toode on erinev, seega
                fikseeritud kalkulaatori numbri asemel kujundame
                MVP, mis sobib sinu runway&apos;ga.
              </p>
              <ul className="space-y-1 text-white/75">
                <li>
                  • Selgitame ärimudeli ja MVP fookuse
                </li>
                <li>
                  • Valime 2–3 tuumikfunktsiooni esimesse versiooni
                </li>
                <li>
                  • Lepime kokku realistliku ajakava ja
                  eelarvevahemiku
                </li>
              </ul>
              <p className="text-xs text-white/50">
                * Enamik MVP-sid valmib mõnest nädalast paari kuuni,
                sõltuvalt keerukusest ja integratsioonidest.
              </p>
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              {OPTIONS[type].map((opt) => {
                if (opt.type === "bool" || !opt.type) {
                  const checked = !!state[opt.key];
                  return (
                    <label
                      key={opt.key}
                      className="flex items-start justify-between gap-4 rounded-xl p-3 bg-white/[0.04] hover:bg-white/[0.07] border border-white/10"
                    >
                      <div>
                        <div className="text-sm">{opt.label}</div>
                        {opt.hint && (
                          <div className="text-xs text-white/60">
                            {opt.hint}
                          </div>
                        )}
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-sm text-white/80">
                          +€{opt.price}
                        </span>
                        <input
                          type="checkbox"
                          className="h-5 w-5 rounded-md border border-white/30 bg-black/30 checked:bg-white checked:border-white"
                          checked={checked}
                          onChange={(e) =>
                            setState((s) => ({
                              ...s,
                              [opt.key]: e.target.checked,
                            }))
                          }
                        />
                      </div>
                    </label>
                  );
                }

                if (opt.type === "number") {
                  const val = Number(
                    state[opt.key] ?? opt.min ?? 0
                  );
                  return (
                    <div
                      key={opt.key}
                      className="rounded-xl p-3 bg-white/[0.04] border border-white/10"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="text-sm">{opt.label}</div>
                        <div className="text-sm text-white/80">
                          {val} {opt.unit ?? ""}
                          <span className="ml-3 text-white/60">
                            €{opt.price} / {opt.unit ?? "ühik"}
                          </span>
                        </div>
                      </div>
                      <input
                        type="range"
                        min={opt.min}
                        max={opt.max}
                        step={opt.step ?? 1}
                        value={val}
                        onChange={(e) =>
                          setState((s) => ({
                            ...s,
                            [opt.key]: Number(e.target.value),
                          }))
                        }
                        className="w-full accent-white"
                      />
                    </div>
                  );
                }

                if (opt.type === "select" && opt.choices) {
                  const current =
                    (state[opt.key] as string) ??
                    opt.choices[0].value;
                  return (
                    <div
                      key={opt.key}
                      className="rounded-xl p-3 bg-white/[0.04] border border-white/10"
                    >
                      <div className="text-sm mb-2">
                        {opt.label}
                      </div>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                        {opt.choices.map((c) => (
                          <button
                            key={c.value}
                            onClick={() =>
                              setState((s) => ({
                                ...s,
                                [opt.key]: c.value,
                              }))
                            }
                            className={[
                              "rounded-lg px-3 py-2 text-sm border transition",
                              current === c.value
                                ? "bg-white text-black border-white"
                                : "bg-white/[0.06] text-white/90 border-white/10 hover:bg-white/10",
                            ].join(" ")}
                          >
                            {c.label}
                            {c.price !== 0 && (
                              <span className="block text-xs text-white/70 mt-0.5">
                                +€{c.price}
                              </span>
                            )}
                          </button>
                        ))}
                      </div>
                    </div>
                  );
                }

                return null;
              })}
            </div>
          )}
        </SectionCard>

        {/* Kokkuvõte */}
        <SectionCard>
          {type === "startup" ? (
            <div className="flex flex-col h-full">
              <h3 className="text-lg font-medium mb-3">
                Start-up MVP
              </h3>

              <p className="text-sm text-white/70 mb-4">
                Fikseeritud kalkulaatori hinna asemel hindame sinu
                MVP eelarve koos – lähtudes mahust, funktsioonidest
                ja lansseerimise eesmärkidest.
              </p>

              <div className="space-y-1 text-sm text-white/80 mb-6">
                <p>
                  • Lühike kõne või kiri, et ideest aru saada
                </p>
                <p>
                  • Paneme paika, mis peab kindlasti olema v1-s
                </p>
                <p>
                  • Saad realistliku hinnavahemiku ja ajakava
                </p>
              </div>

              <div className="mt-auto pt-2">
                <Link
                  href={`/contact?subject=${encodeURIComponent(
                    "Start-up MVP — arutame MVP eelarvet"
                  )}`}
                  className="w-full inline-flex items-center justify-center px-5 py-3 rounded-full bg-white text-[#0B0A10] font-medium shadow hover:bg-white/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B89EFF] transition"
                >
                  Aruta MVP eelarvet
                </Link>
              </div>
            </div>
          ) : (
            <div className="flex flex-col h-full">
              <h3 className="text-lg font-medium mb-3">
                Kokkuvõte
              </h3>

              {/* Breakdown + totals */}
              <div className="flex-1 flex flex-col">
                <div className="space-y-2 overflow-y-auto pr-1">
                  {breakdown.map((b, i) => (
                    <div
                      key={i}
                      className="flex items-center justify-between text-sm"
                    >
                      <span className="text-white/80">
                        {b.label}
                      </span>
                      <span className="text-white/90">
                        €{b.amount}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="h-px bg-white/10 my-4" />

                <div className="flex items-center justify-between mb-4">
                  <div>
                    <div className="text-sm text-white/70">
                      Eeldatav aeg
                    </div>
                    <div className="text-lg font-semibold">
                      {formatDays(days)}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-white/70">
                      Kokku
                    </div>
                    <div className="text-2xl font-semibold">
                      €{total}
                    </div>
                  </div>
                </div>
              </div>

              {/* nupp all */}
              <div className="mt-auto pt-2">
                <Link
                  href={`/contact?subject=${encodeURIComponent(
                    `${BASES[type].title} — hinnapakkumine`
                  )}&budget=${total}`}
                  className="w-full inline-flex items-center justify-center px-5 py-3 rounded-full bg-white text-[#0B0A10] font-medium shadow hover:bg-white/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B89EFF] transition"
                >
                  Võta ühendust
                </Link>
              </div>
            </div>
          )}
        </SectionCard>
      </div>

      <p className="mt-4 text-xs text-white/60">
        * Tegemist on ligikaudse hinnanguga. Lõplik hind sõltub
        projekti mahust, sisust ja integratsioonidest.
      </p>
    </section>
  );
}
