// components/PriceCalculatorByLocale.tsx
"use client";

import { useLocale } from "next-intl";
import type { Locale } from "@/i18n/routing";

import PriceCalculatorEt from "./PriceCalculatorEt";
import PriceCalculatorEn from "./PriceCalculatorEn";
import PriceCalculatorRu from "./PriceCalculatorRu";

export default function PriceCalculatorByLocale() {
  const locale = useLocale() as Locale;

  if (locale === "et") return <PriceCalculatorEt />;
  if (locale === "ru") return <PriceCalculatorRu />;

  // default EN
  return <PriceCalculatorEn />;
}
