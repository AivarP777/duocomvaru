"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useLocale } from "next-intl";

/**
 * DuoCom — Калькулятор стоимости проекта (RU)
 */

type ProjectType = "landing" | "business" | "ecommerce" | "startup";

type Option = {
  key: string;
  label: string;
  hint?: string;
  price: number;
  timeDays?: number; // вклад в срок в днях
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
  landing: { base: 900, baseDays: 7, title: "Лендинг" },
  business: { base: 1800, baseDays: 14, title: "Корпоративный сайт" },
  ecommerce: { base: 2800, baseDays: 18, title: "Интернет-магазин" },
  // Цифры для startup здесь только как внутренняя база,
  // реально мы их не используем в расчётах
  startup: { base: 3200, baseDays: 21, title: "Стартап (MVP)" },
};

// Опции
const OPTIONS: Record<ProjectType, Option[]> = {
  landing: [
    {
      key: "customDesign",
      label: "Кастомный UI-дизайн",
      hint: "Хиро-экран, секции, дизайн-система",
      price: 350,
      timeDays: 2,
      type: "bool",
    },
    {
      key: "animations",
      label: "Микро-анимации",
      hint: "Hover-эффекты, плавные появления",
      price: 180,
      timeDays: 1,
      type: "bool",
    },
    {
      key: "cms",
      label: "CMS (блог / управляемые секции)",
      price: 260,
      timeDays: 1,
      type: "bool",
    },
    {
      key: "seo",
      label: "Базовая SEO-настройка",
      price: 140,
      timeDays: 0.5,
      type: "bool",
    },
    {
      key: "copy",
      label: "Копирайтинг",
      price: 220,
      timeDays: 1,
      type: "bool",
    },
  ],
  business: [
    {
      key: "pages",
      label: "Количество страниц",
      price: 140,
      timeDays: 0.6,
      type: "number",
      min: 3,
      max: 15,
      step: 1,
      unit: "стр.",
    },
    {
      key: "cms",
      label: "CMS (блог, кейсы и т.п.)",
      price: 320,
      timeDays: 1.5,
      type: "bool",
    },
    {
      key: "design",
      label: "Сложность дизайна",
      type: "select",
      choices: [
        { value: "standard", label: "Стандарт", price: 0, timeDays: 0 },
        {
          value: "premium",
          label: "Премиальный визуал",
          price: 380,
          timeDays: 2,
        },
        {
          value: "branded",
          label: "Полноценная бренд-система",
          price: 620,
          timeDays: 3,
        },
      ],
      price: 0,
    },
    {
      key: "animations",
      label: "Продвинутые анимации",
      price: 260,
      timeDays: 1.5,
      type: "bool",
    },
    {
      key: "seo",
      label: "SEO-настройка",
      price: 160,
      timeDays: 0.6,
      type: "bool",
    },
    {
      key: "integrations",
      label: "Интеграции (формы, CRM, аналитика)",
      price: 240,
      timeDays: 1,
      type: "bool",
    },
  ],
  ecommerce: [
    {
      key: "products",
      label: "Стартовое количество товаров",
      price: 6,
      timeDays: 0.02,
      type: "number",
      min: 10,
      max: 500,
      step: 10,
      unit: "шт.",
    },
    {
      key: "payments",
      label: "Платежи и checkout",
      price: 420,
      timeDays: 2,
      type: "bool",
    },
    {
      key: "shipping",
      label: "Доставка и налоги",
      price: 260,
      timeDays: 1,
      type: "bool",
    },
    {
      key: "catalogFilters",
      label: "Фильтры каталога",
      price: 220,
      timeDays: 1,
      type: "bool",
    },
    {
      key: "design",
      label: "Сложность дизайна",
      type: "select",
      choices: [
        { value: "standard", label: "Стандарт", price: 0, timeDays: 0 },
        {
          value: "premium",
          label: "Премиальный визуал",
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
      label: "CMS (блог / лендинги)",
      price: 300,
      timeDays: 1,
      type: "bool",
    },
    {
      key: "training",
      label: "Обучение админке",
      price: 150,
      timeDays: 0.5,
      type: "bool",
    },
  ],
  // Startup не использует детальные опции в этом калькуляторе
  startup: [],
};

// Коэффициенты срочности
const URGENCY = [
  { key: "relaxed", label: "Медл.", mul: 1.0 },
  { key: "standard", label: "Станд.", mul: 1.15 },
  { key: "rush", label: "Срочно", mul: 1.3 },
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

// форматируем дни по-русски
function formatDays(value: number) {
  if (value >= 7) {
    const weeks = Math.floor(value / 7);
    const rest = value % 7;

    const weeksText =
      weeks === 1 ? "1 неделя" : weeks < 5 ? `${weeks} недели` : `${weeks} недель`;

    if (rest === 0) {
      return weeksText;
    }

    const daysText = `${rest} дней`;
    return `${weeksText} ${daysText}`;
  }

  return `${value} дней`;
}

export default function PriceCalculatorRu() {
  const [type, setType] = useState<ProjectType>("landing");

  const [state, setState] = useState<Record<string, OptionValue>>({
    pages: 5,
    products: 50,
    design: "standard",
  });

  const [urgency, setUrgency] =
    useState<(typeof URGENCY)[number]["key"]>("standard");

  // Расчёт стоимости и сроков
  const { total, days, breakdown } = useMemo(() => {
    // Для startup возвращаем 0 — цену считаем индивидуально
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
      { label: `${BASES[type].title} — база`, amount: base },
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
          label: `${opt.label} × ${qty}${opt.unit ? ` ${opt.unit}` : ""}`,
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

    // Оценка сроков в днях; при срочности слегка сокращаем
    const days = Math.max(
      Math.round(d / (rushMul > 1 ? 1.15 : 1)),
      1
    );

    return { total, days, breakdown: items };
  }, [type, state, urgency]);

  return (
    <section className="relative w-full max-w-[1000px] mx-auto px-5 md:px-8 py-10 text-white">
      <h1 className="text-2xl md:text-3xl font-semibold bg-[linear-gradient(92.46deg,#717186_-14.53%,#FEFEFE_45.84%,#887AB4_117.34%)] bg-clip-text text-transparent mb-6">
        Калькулятор стоимости проекта
      </h1>

      {/* Тип проекта + срочность */}
      <div className="grid md:grid-cols-3 gap-4 mb-6">
        <SectionCard className="md:col-span-2">
          {/* Тип проекта */}
          <label className="block text-sm text-white/80 mb-2">
            Тип проекта
          </label>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            {(
              [
                { key: "landing", label: "Лендинг" },
                { key: "business", label: "Корпоративный сайт" },
                { key: "ecommerce", label: "Интернет-магазин" },
                { key: "startup", label: "Стартап (MVP)" },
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
          {/* Срочность */}
          <label className="block text-sm text-white/80 mb-2">
            Срочность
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
                title={`~${Math.round(u.mul * 100 - 100)}% корректировка цены`}
              >
                {u.label}
              </button>
            ))}
          </div>
        </SectionCard>
      </div>

      {/* Опции + Итог */}
      <div className="grid md:grid-cols-3 gap-4">
        {/* Опции */}
        <SectionCard className="md:col-span-2">
          <h3 className="text-lg font-medium mb-3">
            Опции: {BASES[type].title}
          </h3>

          {type === "startup" ? (
            <div className="space-y-3 text-sm text-white/80">
              <p className="text-white/70">
                Для стартапов и MVP мы считаем бюджет индивидуально — исходя
                из идеи, объёма и сроков выхода на рынок. Каждый продукт
                уникален, поэтому вместо жёсткой цифры в калькуляторе мы
                подбираем MVP под ваш runway.
              </p>
              <ul className="space-y-1 text-white/75">
                <li>• Проясняем бизнес-модель и фокус MVP</li>
                <li>• Выбираем 2–3 ключевые функции для первой версии</li>
                <li>• Согласуем реалистичный диапазон бюджета и сроки</li>
              </ul>
              <p className="text-xs text-white/50">
                * Большинство MVP занимают от нескольких недель до пары месяцев
                работы — в зависимости от сложности и количества интеграций.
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
                            €{opt.price} / {opt.unit ?? "ед."}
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

        {/* Итог */}
        <SectionCard>
          {type === "startup" ? (
            <div className="flex flex-col h-full">
              <h3 className="text-lg font-medium mb-3">
                Стартап (MVP)
              </h3>

              <p className="text-sm text-white/70 mb-4">
                Вместо фиксированной цены в калькуляторе мы
                оцениваем MVP вместе с вами — по объёму, функциям
                и целям запуска.
              </p>

              <div className="space-y-1 text-sm text-white/80 mb-6">
                <p>• Короткий созвон или письмо, чтобы понять идею</p>
                <p>• Приоритизируем, что обязательно должно быть в v1</p>
                <p>• Получаете реалистичный диапазон бюджета и сроков</p>
              </div>

              <div className="mt-auto pt-2">
                <Link
                  href={`/contact?subject=${encodeURIComponent(
                    "Start-up (MVP) — обсудить бюджет MVP"
                  )}`}
                  className="w-full inline-flex items-center justify-center px-5 py-3 rounded-full bg-white text-[#0B0A10] font-medium shadow hover:bg-white/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B89EFF] transition"
                >
                  Обсудить бюджет MVP
                </Link>
              </div>
            </div>
          ) : (
            <div className="flex flex-col h-full">
              <h3 className="text-lg font-medium mb-3">
                Итоговая оценка
              </h3>

              {/* Разбивка + итоги */}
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
                      Оценочный срок
                    </div>
                    <div className="text-lg font-semibold">
                      {formatDays(days)}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-white/70">
                      Итого
                    </div>
                    <div className="text-2xl font-semibold">
                      €{total}
                    </div>
                  </div>
                </div>
              </div>

              {/* Кнопка внизу */}
              <div className="mt-auto pt-2">
                <Link
                  href={`/ru/contact?subject=${encodeURIComponent(
                    `${BASES[type].title} — запрос стоимости`
                  )}&budget=${total}`}
                  className="w-full inline-flex items-center justify-center px-5 py-3 rounded-full bg-white text-[#0B0A10] font-medium shadow hover:bg-white/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B89EFF] transition"
                >
                  Обсудить проект
                </Link>
              </div>
            </div>
          )}
        </SectionCard>
      </div>

      <p className="mt-4 text-xs text-white/60">
        * Это ориентировочный расчёт. Финальная цена зависит от
        точного объёма, готовности контента и количества интеграций.
      </p>
    </section>
  );
}
