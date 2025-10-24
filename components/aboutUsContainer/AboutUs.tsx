import React from "react";
import CubeScene from "../threejs/CubeScene";

function AboutUs() {
  return (
    // 📱 mobiilis vert. paigutus + õhku ümber; 💻 säilitame algse kõrguse
    <div className="flex items-center justify-center py-10 lg:h-[1017px]">
      <div className="flex w-full max-w-[1203px] flex-col items-center justify-center gap-6 px-4 text-white lg:flex-row lg:gap-10 lg:px-0">
        {/* 📱 Mobiili pealkiri (enne kõike) – desktopil peidus */}
        <div className="order-1 w-full text-center lg:hidden">
          <h2 className="text-3xl tracking-wider bg-gradient-to-r from-[#717186] via-[#FEFEFE] to-[#887AB4] bg-clip-text text-transparent">
            Real developers
          </h2>
          <h3
  className="
    mt-1 text-2xl font-normal text-white/95 
    blur-sm transition-all duration-300 
    hover:blur-none          /* desktop hover */
    active:blur-none         /* mobiil – vajutades kaob blur */
  "
>
  No Bullsh*it
</h3>
        </div>

        {/* 🧊 Kujund (CubeScene) – mobiilis teiseks, desktopil vasakus veerus */}
<div className="order-2 flex w-full items-center justify-center lg:order-1 lg:w-1/2">
  {/* 📱 Mobiilis suur ja keskel, 💻 Desktopil fikseeritud suurus + saab nihutada */}
  <div
    className="
      aspect-square
      w-[100vw]              /* ✅ Mobiilis suur - võtab 75% ekraanist */
      max-w-[400px]         /* ✅ Ei lähe liiga suureks väikestel telefonidel */
      sm:w-[60vw] sm:max-w-[450px]
      md:w-[50vw] md:max-w-[500px]

      lg:w-[800px]          /* ✅ Desktopi suurus */
      lg:h-[800px]
      lg:max-w-none
      lg:overflow-visible
      lg:mt-32              /* ✅ Liiguta desktopis allapoole (vajadusel muuda) */
    "
  >
    <CubeScene />
  </div>
</div>

        {/* 📝 Tekstiplokk – mobiilis kolmandaks, desktopil paremas veerus */}
        <div className="order-3 flex w-full flex-col items-center justify-center lg:order-2 lg:w-1/2 lg:items-start">
          {/* 💻 Desktopi pealkiri (mobiilis peidetud), et hoida algset ilmet */}
          <h2 className="hidden bg-gradient-to-r from-[#717186] via-[#FEFEFE] to-[#887AB4] bg-clip-text text-transparent text-5xl tracking-wider lg:block">
            Real developers
          </h2>
          <h3 className="hidden w-180 h-10 text-center text-3xl font-normal text-white blur-sm hover:blur-none transition-all duration-300 lg:block">
            No Bullsh*it
          </h3>

          {/* 📱 Mobiilis täislai, väiksem kiri; 💻 säilita algne w-[583px] ja suurus */}
          <div className="mt-4 text-gray-300 text-base leading-relaxed lg:mt-0 lg:w-[583px] lg:text-xl lg:leading-loose">
            At DuoCom, we combine clean design with smart technology to create
            websites that are not just visually striking, but also fast,
            responsive, and tailored to your goals. <br />
            <br />
            Whether youre starting fresh or updating an outdated site, we help
            turn your vision into a powerful online presence.
            <br />
            Were a small, <br />
            <br />
            Focused team of a designer and a developer, working closely with
            clients to build modern, user-friendly websites that stand out and
            deliver results.
          </div>
        </div>
      </div>
    </div>
  );
}

export default AboutUs;
