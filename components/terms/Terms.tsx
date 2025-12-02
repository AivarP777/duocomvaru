"use client";

import React from "react";
import { useTranslations } from "next-intl";

export default function Terms() {
  const t = useTranslations("Terms");

  return (
    <section className="py-10 md:py-16">
      <div className="mx-auto w-full max-w-[800px] px-5 md:px-8">
        {/* Pealkiri */}
        <h1
          className="
            text-3xl md:text-4xl font-medium leading-tight
            bg-[linear-gradient(90deg,#717186_0%,#FEFEFE_45%,#887AB4_100%)]
            bg-clip-text text-transparent
          "
        >
          {t("title")}
        </h1>

        {/* Viimati uuendatud */}
        <p className="mt-2 text-xs md:text-sm text-white/60">
          {t("lastUpdated")}
        </p>

        {/* Intro */}
        <p className="mt-6 text-sm md:text-base leading-relaxed text-white/80">
          {t("intro")}
        </p>

        <div className="mt-10 space-y-8 text-sm md:text-base leading-relaxed text-white/80">
          {/* 1. Üldinfo / Overview */}
          <section>
            <h2 className="text-lg md:text-xl font-semibold text-white mb-2">
              {t("sectionOverviewTitle")}
            </h2>
            <p>{t("sectionOverviewBody1")}</p>
            <p className="mt-3">{t("sectionOverviewBody2")}</p>
          </section>

          {/* 2. Veebilehe kasutamine / Website use */}
          <section>
            <h2 className="text-lg md:text-xl font-semibold text-white mb-2">
              {t("sectionWebsiteTitle")}
            </h2>
            <p>{t("sectionWebsiteBody1")}</p>
            <ul className="mt-3 list-disc list-inside space-y-1">
              <li>{t("sectionWebsiteList1")}</li>
              <li>{t("sectionWebsiteList2")}</li>
              <li>{t("sectionWebsiteList3")}</li>
            </ul>
            <p className="mt-3">{t("sectionWebsiteBody2")}</p>
          </section>

          {/* 3. Pakkumised ja projektid / Proposals & projects */}
          <section>
            <h2 className="text-lg md:text-xl font-semibold text-white mb-2">
              {t("sectionProjectsTitle")}
            </h2>
            <p>{t("sectionProjectsBody1")}</p>
            <p className="mt-3">{t("sectionProjectsBody2")}</p>
            <ul className="mt-3 list-disc list-inside space-y-1">
              <li>{t("sectionProjectsList1")}</li>
              <li>{t("sectionProjectsList2")}</li>
              <li>{t("sectionProjectsList3")}</li>
            </ul>
          </section>

          {/* 4. Tasumine / Payments */}
          <section>
            <h2 className="text-lg md:text-xl font-semibold text-white mb-2">
              {t("sectionPaymentsTitle")}
            </h2>
            <p>{t("sectionPaymentsBody1")}</p>
            <p className="mt-3">{t("sectionPaymentsBody2")}</p>
          </section>

          {/* 5. Vastutus ja garantiid / Liability */}
          <section>
            <h2 className="text-lg md:text-xl font-semibold text-white mb-2">
              {t("sectionLiabilityTitle")}
            </h2>
            <p>{t("sectionLiabilityBody1")}</p>
            <p className="mt-3">{t("sectionLiabilityBody2")}</p>
          </section>

          {/* 6. Muudatused ja kontakt / Changes & contact */}
          <section>
            <h2 className="text-lg md:text-xl font-semibold text-white mb-2">
              {t("sectionChangesTitle")}
            </h2>
            <p>{t("sectionChangesBody1")}</p>
            <p className="mt-3">{t("sectionChangesBody2")}</p>
          </section>
        </div>
      </div>
    </section>
  );
}
