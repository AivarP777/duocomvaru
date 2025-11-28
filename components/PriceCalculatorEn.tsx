'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';

/**
 * DuoCom — Price Calculator
 * - Project types: Landing, Business Web, E-Commerce, Startup (MVP)
 * - Options per type
 * - Live total & ETA
 * - Dark / gradient aesthetic
 */

type ProjectType = 'landing' | 'business' | 'ecommerce' | 'startup';

type Option = {
  key: string;
  label: string;
  hint?: string;
  price: number;
  timeDays?: number; // contribution to ETA
  type?: 'bool' | 'number' | 'select';
  min?: number;
  max?: number;
  step?: number;
  unit?: string;
  choices?: { value: string; label: string; price: number; timeDays?: number }[];
};

const BASES: Record<ProjectType, { base: number; baseDays: number; title: string }> = {
  landing: { base: 900, baseDays: 7, title: 'Landing Page' },
  business: { base: 1800, baseDays: 14, title: 'Business Web' },
  ecommerce: { base: 2800, baseDays: 18, title: 'E-Commerce' },
  // numbreid me tegelikult ei kasuta startupi puhul kalkulatsioonis,
  // aga jätame mingi sisemise defaulti alles
  startup: { base: 3200, baseDays: 21, title: 'Startup (MVP)' },
};

// Options
const OPTIONS: Record<ProjectType, Option[]> = {
  landing: [
    { key: 'customDesign', label: 'Custom UI Design', hint: 'Hero, sections, style system', price: 350, timeDays: 2, type: 'bool' },
    { key: 'animations', label: 'Micro-animations', hint: 'Hover & reveal effects', price: 180, timeDays: 1, type: 'bool' },
    { key: 'cms', label: 'CMS (blog/sections)', price: 260, timeDays: 1, type: 'bool' },
    { key: 'seo', label: 'SEO setup', price: 140, timeDays: 0.5, type: 'bool' },
    { key: 'copy', label: 'Copywriting', price: 220, timeDays: 1, type: 'bool' },
  ],
  business: [
    { key: 'pages', label: 'Pages', price: 140, timeDays: 0.6, type: 'number', min: 3, max: 15, step: 1, unit: 'pg' },
    { key: 'cms', label: 'CMS (blog, case studies)', price: 320, timeDays: 1.5, type: 'bool' },
    {
      key: 'design',
      label: 'Design complexity',
      type: 'select',
      choices: [
        { value: 'standard', label: 'Standard', price: 0, timeDays: 0 },
        { value: 'premium', label: 'Premium visuals', price: 380, timeDays: 2 },
        { value: 'branded', label: 'Brand system', price: 620, timeDays: 3 },
      ],
      price: 0,
    },
    { key: 'animations', label: 'Advanced animations', price: 260, timeDays: 1.5, type: 'bool' },
    { key: 'seo', label: 'SEO setup', price: 160, timeDays: 0.6, type: 'bool' },
    { key: 'integrations', label: 'Integrations (forms, CRM, analytics)', price: 240, timeDays: 1, type: 'bool' },
  ],
  ecommerce: [
    { key: 'products', label: 'Initial products', price: 6, timeDays: 0.02, type: 'number', min: 10, max: 500, step: 10, unit: 'qty' },
    { key: 'payments', label: 'Payments & checkout', price: 420, timeDays: 2, type: 'bool' },
    { key: 'shipping', label: 'Shipping & taxes', price: 260, timeDays: 1, type: 'bool' },
    { key: 'catalogFilters', label: 'Catalog filters', price: 220, timeDays: 1, type: 'bool' },
    {
      key: 'design',
      label: 'Design complexity',
      type: 'select',
      choices: [
        { value: 'standard', label: 'Standard', price: 0, timeDays: 0 },
        { value: 'premium', label: 'Premium visuals', price: 420, timeDays: 2 },
      ],
      price: 0,
    },
    { key: 'seo', label: 'SEO + schema', price: 220, timeDays: 1, type: 'bool' },
    { key: 'cms', label: 'CMS (blog / landing builder)', price: 300, timeDays: 1, type: 'bool' },
    { key: 'training', label: 'Admin training', price: 150, timeDays: 0.5, type: 'bool' },
  ],
  // Startup ei kasuta detailseid valikuid kalkulaatoris
  startup: [],
};

// Rush multiplier by urgency
const URGENCY = [
  { key: 'relaxed', label: 'Relaxed', mul: 1.0 },
  { key: 'standard', label: 'Standard', mul: 1.15 },
  { key: 'rush', label: 'Rush', mul: 1.3 },
] as const;

function SectionCard({
  children,
  className = '',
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

export default function PriceCalculator() {
  const [type, setType] = useState<ProjectType>('landing');

  const [state, setState] = useState<Record<string, OptionValue>>({
    pages: 5,
    products: 50,
    design: 'standard',
  });

  const [urgency, setUrgency] = useState<(typeof URGENCY)[number]['key']>('standard');

  // Compute price/time
  const { total, days, breakdown } = useMemo(() => {
    // Startup: ei arvuta numbreid, tagastame tühjad väärtused
    if (type === 'startup') {
      return { total: 0, days: 0, breakdown: [] as { label: string; amount: number }[] };
    }

    const base = BASES[type].base;
    const baseDays = BASES[type].baseDays;

    let sum = base;
    let d = baseDays;
    const items: { label: string; amount: number }[] = [{ label: `${BASES[type].title} base`, amount: base }];

    for (const opt of OPTIONS[type]) {
      const v = state[opt.key];
      if (opt.type === 'bool') {
        if (v) {
          sum += opt.price;
          d += opt.timeDays ?? 0;
          items.push({ label: opt.label, amount: opt.price });
        }
      } else if (opt.type === 'number') {
        const qty = typeof v === 'number' ? v : (opt.min ?? 0);
        const amount = qty * opt.price;
        sum += amount;
        d += (opt.timeDays ?? 0) * qty;
        items.push({ label: `${opt.label} × ${qty}${opt.unit ? ` ${opt.unit}` : ''}`, amount });
      } else if (opt.type === 'select' && opt.choices) {
        const choice = opt.choices.find((c) => c.value === v) ?? opt.choices[0];
        sum += choice.price;
        d += choice.timeDays ?? 0;
        items.push({ label: `${opt.label}: ${choice.label}`, amount: choice.price });
      }
    }

    const rushMul = URGENCY.find((u) => u.key === urgency)?.mul ?? 1;
    const total = Math.round(sum * rushMul);

    // timeline is approximate; convert days -> weeks/days
    const days = Math.max(Math.round(d / (rushMul > 1 ? 1.15 : 1)), 1); // rush shortens ETA a bit

    return { total, days, breakdown: items };
  }, [type, state, urgency]);

  return (
    <section className="relative w-full max-w-[1000px] mx-auto px-5 md:px-8 py-10 text-white">
      <h1 className="text-2xl md:text-3xl font-semibold bg-[linear-gradient(92.46deg,#717186_-14.53%,#FEFEFE_45.84%,#887AB4_117.34%)] bg-clip-text text-transparent mb-6">
        Project Price Calculator
      </h1>

      {/* Top selector & urgency */}
      <div className="grid md:grid-cols-3 gap-4 mb-6">
        <SectionCard className="md:col-span-2">
          {/* Project Type */}
          <label className="block text-sm text-white/80 mb-2">Project Type</label>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            {(
              [
                { key: 'landing', label: 'Landing Page' },
                { key: 'business', label: 'Business Web' },
                { key: 'ecommerce', label: 'E-Commerce' },
                { key: 'startup', label: 'Startup (MVP)' },
              ] as { key: ProjectType; label: string }[]
            ).map((tItem) => (
              <button
                key={tItem.key}
                onClick={() => setType(tItem.key)}
                className={[
                  'rounded-xl px-4 py-2 text-sm transition border',
                  type === tItem.key ? 'bg:white bg-white text-black border-white' : 'bg-white/[0.06] text-white/90 border-white/10 hover:bg-white/10',
                ].join(' ')}
              >
                {tItem.label}
              </button>
            ))}
          </div>
        </SectionCard>

        <SectionCard>
          {/* Urgency */}
          <label className="block text-sm text-white/80 mb-2">Urgency</label>
          <div className="flex gap-2">
            {URGENCY.map((u) => (
              <button
                key={u.key}
                onClick={() => setUrgency(u.key)}
                className={[
                  'rounded-full px-4 py-2 text-sm transition border',
                  urgency === u.key ? 'bg-[#E2DEDE] text-[#2C2C2C] border-white' : 'bg-white/[0.06] text-white/90 border-white/10 hover:bg-white/10',
                ].join(' ')}
                title={`~${Math.round(u.mul * 100 - 100)}% price adj.`}
              >
                {u.label}
              </button>
            ))}
          </div>
        </SectionCard>
      </div>

      {/* Options + Summary */}
      <div className="grid md:grid-cols-3 gap-4">
        {/* Options */}
        <SectionCard className="md:col-span-2">
          <h3 className="text-lg font-medium mb-3">{BASES[type].title} Options</h3>

          {type === 'startup' ? (
            <div className="space-y-3 text-sm text-white/80">
              <p className="text-white/70">
                For startups and MVPs we price projects together based on your idea, scope and launch timing. Every product
                is different, so instead of a fixed calculator number we&apos;ll shape an MVP that fits your runway.
              </p>
              <ul className="space-y-1 text-white/75">
                <li>• Clarify your business model and MVP focus</li>
                <li>• Choose 2–3 core features for the first version</li>
                <li>• Agree on a realistic timeline and budget range</li>
              </ul>
              <p className="text-xs text-white/50">
                * Most MVPs land somewhere between a few weeks and a couple of months of work, depending on complexity and integrations.
              </p>
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              {OPTIONS[type].map((opt) => {
                if (opt.type === 'bool' || !opt.type) {
                  const checked = !!state[opt.key];
                  return (
                    <label
                      key={opt.key}
                      className="flex items-start justify-between gap-4 rounded-xl p-3 bg-white/[0.04] hover:bg-white/[0.07] border border-white/10"
                    >
                      <div>
                        <div className="text-sm">{opt.label}</div>
                        {opt.hint && <div className="text-xs text-white/60">{opt.hint}</div>}
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-sm text-white/80">+€{opt.price}</span>
                        <input
                          type="checkbox"
                          className="h-5 w-5 rounded-md border border-white/30 bg-black/30 checked:bg-white checked:border-white"
                          checked={checked}
                          onChange={(e) => setState((s) => ({ ...s, [opt.key]: e.target.checked }))}
                        />
                      </div>
                    </label>
                  );
                }

                if (opt.type === 'number') {
                  const val = Number(state[opt.key] ?? opt.min ?? 0);
                  return (
                    <div key={opt.key} className="rounded-xl p-3 bg-white/[0.04] border border-white/10">
                      <div className="flex items-center justify-between mb-2">
                        <div className="text-sm">{opt.label}</div>
                        <div className="text-sm text-white/80">
                          {val} {opt.unit ?? ''}
                          <span className="ml-3 text-white/60">
                            €{opt.price} / {opt.unit ?? 'unit'}
                          </span>
                        </div>
                      </div>
                      <input
                        type="range"
                        min={opt.min}
                        max={opt.max}
                        step={opt.step ?? 1}
                        value={val}
                        onChange={(e) => setState((s) => ({ ...s, [opt.key]: Number(e.target.value) }))}
                        className="w-full accent-white"
                      />
                    </div>
                  );
                }

                if (opt.type === 'select' && opt.choices) {
                  const current = (state[opt.key] as string) ?? opt.choices[0].value;
                  return (
                    <div key={opt.key} className="rounded-xl p-3 bg-white/[0.04] border border-white/10">
                      <div className="text-sm mb-2">{opt.label}</div>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                        {opt.choices.map((c) => (
                          <button
                            key={c.value}
                            onClick={() => setState((s) => ({ ...s, [opt.key]: c.value }))}
                            className={[
                              'rounded-lg px-3 py-2 text-sm border transition',
                              current === c.value ? 'bg-white text-black border-white' : 'bg-white/[0.06] text-white/90 border-white/10 hover:bg-white/10',
                            ].join(' ')}
                          >
                            {c.label}
                            {c.price !== 0 && <span className="block text-xs text-white/70 mt-0.5">+€{c.price}</span>}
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

        {/* Summary */}
        <SectionCard>
          {type === 'startup' ? (
            <div className="flex flex-col h-full">
              <h3 className="text-lg font-medium mb-3">Startup (MVP)</h3>

              <p className="text-sm text-white/70 mb-4">
                Instead of a fixed calculator price, we&apos;ll estimate your MVP together based on scope, features and launch
                goals.
              </p>

              <div className="space-y-1 text-sm text-white/80 mb-6">
                <p>• Quick call or email to understand your idea</p>
                <p>• Prioritise what absolutely needs to be in v1</p>
                <p>• Get a realistic budget range and timeline</p>
              </div>

              <div className="mt-auto pt-2">
                <Link
                  href={`/contact?subject=${encodeURIComponent('Startup (MVP) — Discuss MVP budget')}`}
                  className="w-full inline-flex items-center justify-center px-5 py-3 rounded-full bg-white text-[#0B0A10] font-medium shadow hover:bg-white/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B89EFF] transition"
                >
                  Discuss MVP budget
                </Link>
              </div>
            </div>
          ) : (
            <div className="flex flex-col h-full">
              <h3 className="text-lg font-medium mb-3">Summary</h3>

              {/* Breakdown + totals */}
              <div className="flex-1 flex flex-col">
                <div className="space-y-2 overflow-y-auto pr-1">
                  {breakdown.map((b, i) => (
                    <div key={i} className="flex items-center justify-between text-sm">
                      <span className="text-white/80">{b.label}</span>
                      <span className="text-white/90">€{b.amount}</span>
                    </div>
                  ))}
                </div>

                <div className="h-px bg-white/10 my-4" />

                <div className="flex items-center justify-between mb-4">
                  <div>
                    <div className="text-sm text-white/70">Estimated Time</div>
                    <div className="text-lg font-semibold">
                      {days >= 7 ? `${Math.floor(days / 7)} wk ${days % 7 ? `${days % 7} d` : ''}` : `${days} days`}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-white/70">Total</div>
                    <div className="text-2xl font-semibold">€{total}</div>
                  </div>
                </div>
              </div>

              {/* Button pinned bottom */}
              <div className="mt-auto pt-2">
                <Link
                  href={`/en/contact?subject=${encodeURIComponent(BASES[type].title + ' — Quote')}&budget=${total}`}
                  className="w-full inline-flex items-center justify-center px-5 py-3 rounded-full bg-white text-[#0B0A10] font-medium shadow hover:bg-white/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B89EFF] transition"
                >
                  Let’s Talk
                </Link>
              </div>
            </div>
          )}
        </SectionCard>
      </div>

      <p className="mt-4 text-xs text-white/60">
        * This is an indicative estimate. Final quote depends on scope, content readiness and integrations.
      </p>
    </section>
  );
}
