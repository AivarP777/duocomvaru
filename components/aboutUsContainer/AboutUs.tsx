'use client';

import React from "react";
import CubeScene from "../threejs/CubeScene";
import { useTranslations } from "next-intl";

function AboutUs() {
  const t = useTranslations("HomeAbout");

  return (
    // 📱 mobiilis vert. paigutus + õhku ümber; 💻 säilitame algse kõrguse
    <div className="flex items-center justify-center py-10 lg:h-[1017px]">
      <div className="flex w-full max-w-[1203px] flex-col items-center justify-center gap-6 px-4 text-white lg:flex-row lg:gap-10 lg:px-0">
        {/* 📱 Mobiili pealkiri (enne kõike) – desktopil peidus */}
        <div className="order-1 w-full text-center lg:hidden">
          <h2 className="text-3xl tracking-wider bg-gradient-to-r from-[#717186] via-[#FEFEFE] to-[#887AB4] bg-clip-text text-transparent">
            {t("title")}
          </h2>
          <h3
            className="
              mt-1 text-2xl font-normal text-white/95 
              blur-sm transition-all duration-300 
              hover:blur-none
              active:blur-none
            "
          >
            {t("subtitle")}
          </h3>
        </div>

        {/* 🧊 Kujund (CubeScene) – mobiilis teiseks, desktopil vasakus veerus */}
        <div className="order-2 flex w-full items-center justify-center lg:order-1 lg:w-1/2">
          <div
            className="
              w-full
              h-[65vh] max-h-[520px]
              sm:h-[60vh] sm:max-h-[560px]
              md:h-[55vh] md:max-h-[600px]

              lg:w-[800px]
              lg:h-[800px]
              lg:max-w-none
              lg:overflow-visible
              lg:mt-32
            "
          >
            <CubeScene />
          </div>
        </div>

        {/* 📝 Tekstiplokk – mobiilis kolmandaks, desktopil paremas veerus */}
        <div className="order-3 flex w-full flex-col items-center justify-center lg:order-2 lg:w-1/2 lg:items-start">
          {/* 💻 Desktopi pealkiri (mobiilis peidetud), et hoida algset ilmet */}
          <h2 className="hidden bg-gradient-to-r from-[#717186] via-[#FEFEFE] to-[#887AB4] bg-clip-text text-transparent text-5xl tracking-wider lg:block">
            {t("title")}
          </h2>
          <h3 className="hidden w-180 h-10 text-center text-3xl font-normal text-white blur-sm hover:blur-none transition-all duration-300 lg:block">
            {t("subtitle")}
          </h3>

          {/* sisu */}
          <div className="mt-4 text-gray-300 text-base leading-relaxed lg:mt-0 lg:w-[583px] lg:text-xl lg:leading-loose">
            {t("bodyPart1")}
            <br />
            <br />
            {t("bodyPart2")}
            <br />
            <br />
            {t("bodyPart3")}
          </div>
        </div>
      </div>
    </div>
  );
}

export default AboutUs;
