"use client";

import { useLocale } from "next-intl";
import type { Locale } from "@/i18n/routing";

// kõik kolm faili on samas /components kaustas → suhtelised importid
import PriceCalculatorEt from "./PriceCalculatorEt";
import PriceCalculatorEn from "./PriceCalculatorEn";

export default function PriceCalculatorByLocale() {
  const locale = useLocale() as Locale;

  // ET → eestikeelne kalkulaator
  if (locale === "et") {
    return <PriceCalculatorEt />;
  }

  // EN ja muu → ingliskeelne kalkulaator
  return <PriceCalculatorEn />;
}
