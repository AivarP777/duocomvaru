"use client";

import { Link } from "@/i18n/navigation";
import React, { useEffect, useRef, useState } from "react";
import Menu from "./Menu";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { LocaleSwitcher } from "./LocaleSwitcher";


export default function NavBar() {
  const [hidden, setHidden] = useState(false);     // peidus kerides alla
  const [scrolled, setScrolled] = useState(false); // varju/blur kui pole topis
  const [barHeight, setBarHeight] = useState(0);   // navbari tegelik kõrgus
  const lastY = useRef(0);
  const ticking = useRef(false);
  const barRef = useRef<HTMLDivElement | null>(null);
  const t = useTranslations("Nav");

  // mõõdame navbari kõrguse ja hoiame seda spacer'iks
  useEffect(() => {
    const measure = () => {
      if (barRef.current) setBarHeight(barRef.current.offsetHeight);
    };
    measure();
    window.addEventListener("resize", measure);
    // kui fontid/ikoonid laadivad hiljem, mõõdame uuesti
    const id = window.setTimeout(measure, 100);
    return () => {
      window.removeEventListener("resize", measure);
      window.clearTimeout(id);
    };
  }, []);

  useEffect(() => {
    lastY.current = typeof window !== "undefined" ? window.scrollY : 0;

    const onScroll = () => {
      if (ticking.current) return;
      ticking.current = true;

      requestAnimationFrame(() => {
        const y = window.scrollY;
        setScrolled(y > 8);

        if (y < 10) {
          setHidden(false);
          lastY.current = y;
          ticking.current = false;
          return;
        }

        const delta = y - lastY.current;
        const threshold = 6;

        if (delta > threshold) {
          setHidden(true); // alla → peida
        } else if (delta < -threshold) {
          setHidden(false); // üles → näita
        }

        lastY.current = y;
        ticking.current = false;
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* FIXED NAV */}
      <div
        className={[
          "fixed top-0 inset-x-0 z-50",
          "transition-transform duration-300 will-change-transform",
          hidden ? "-translate-y-full" : "translate-y-0",
        ].join(" ")}
      >
        <div
          ref={barRef}
          className={[
            "w-full",
            "bg-black/55", // läbipaistev must
            "backdrop-blur-md", // kerge blur
            "border-b",
            scrolled
              ? "border-white/10 shadow-[0_6px_20px_rgba(0,0,0,0.35)]"
              : "border-transparent",
            "py-3 md:py-5",
            "pl-2 pr-6 xl:px-35", // suurem padding alates XL
          ].join(" ")}
        >
          <div className="flex items-center w-full">
            {/* Vasak: logo */}
            <div className="flex flex-1 items-center">
              <Link href="/" aria-label="DuoCom home">
                <Image
                  src="/svg/logo.svg"
                  alt="DuoCom logo"
                  width={142}
                  height={36}
                />
              </Link>
            </div>

            {/* Kesk: desktop nav – ainult XL ja suurem, hoitakse keskel */}
            <div className="hidden xl:flex justify-center">
              <Menu variant="desktop" />
            </div>

            {/* Parem: CTA + keeleswitcher + burger */}
            <div className="flex flex-1 items-center justify-end gap-3">
              {/* Desktop: keeleswitcher + CTA – ainult XL ja suurem */}
              <div className="hidden xl:flex items-center gap-3">
                <LocaleSwitcher />

                <Link
                  href="/contact"
                  className="
                    inline-flex items-center justify-center
                    px-8 py-2 rounded-full font-medium transition-all duration-300
                    bg-white text-[#0B0A10] shadow-sm
                    hover:bg-gradient-to-r hover:from-[#C22B89] hover:to-[#A76BF2] hover:text-white
                    hover:shadow-[0_0_18px_rgba(167,107,242,0.6)]
                    active:scale-[0.97]
                    focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B89EFF]/60
                  "
                >
                  {t("ctaTalk")}
                </Link>
              </div>

              {/* Mobile / tablet / väiksemad läpakad: burger-menüü */}
              <div className="xl:hidden">
                <Menu variant="mobile" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* SPACER – tõukab sisu alla navbari kõrguse võrra */}
      <div style={{ height: barHeight }} aria-hidden />
    </>
  );
}
