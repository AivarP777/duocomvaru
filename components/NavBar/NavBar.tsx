'use client';

import Link from "next/link";
import React, { useEffect, useRef, useState } from "react";
import Menu from "./Menu";
import Image from "next/image";

export default function NavBar() {
  const [hidden, setHidden] = useState(false);     // kas navbar on peidus
  const [scrolled, setScrolled] = useState(false); // lisame varju/blur’i kui pole topis
  const lastY = useRef(0);
  const ticking = useRef(false);

  useEffect(() => {
    // algväärtus SSR turvaliselt
    lastY.current = typeof window !== "undefined" ? window.scrollY : 0;

    const onScroll = () => {
      if (ticking.current) return;
      ticking.current = true;

      requestAnimationFrame(() => {
        const y = window.scrollY;
        setScrolled(y > 8);

        // iOS “bounce” ja topi lähedal: ära peida
        if (y < 10) {
          setHidden(false);
          lastY.current = y;
          ticking.current = false;
          return;
        }

        const delta = y - lastY.current;

        // väike surnud tsoon, et nav ei “väreleks”
        const threshold = 6;

        if (delta > threshold) {
          // kerime ALLA → peida
          setHidden(true);
        } else if (delta < -threshold) {
          // kerime ÜLES → näita
          setHidden(false);
        }

        lastY.current = y;
        ticking.current = false;
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={[
        "fixed top-0 inset-x-0 z-50",
        "transition-transform duration-300 will-change-transform",
        hidden ? "-translate-y-full" : "translate-y-0",
      ].join(" ")}
    >
      <div
        className={[
          "w-full",
          "bg-black/75",                 // läbipaistev taust
          "backdrop-blur-md",            // kerge blur kerides
          "border-b",
          scrolled ? "border-white/10 shadow-[0_6px_20px_rgba(0,0,0,0.35)]" : "border-transparent",
          "flex items-center",
          // mobiili küljevahed (desktopile ei puutu)
          "pl-4 pr-4 md:px-35",
          // kõrgus: mobiil õhem, desktop sama
          "py-3 md:py-5",
        ].join(" ")}
      >
        {/* Vasak: logo */}
        <div className="flex-shrink-0">
          <Link href="/" aria-label="DuoCom home">
            <Image src="/svg/logo.svg" alt="DuoCom logo" width={142} height={36} />
          </Link>
        </div>

        {/* Kesk: desktopi nav (ainult md+) */}
        <div className="hidden md:flex flex-grow justify-center">
          <Menu variant="desktop" />
        </div>

        {/* Parem: mobiiliburger (ainult < md) */}
        <div className="ml-auto md:hidden">
          <Menu variant="mobile" />
        </div>

        {/* Parem CTA – ainult desktopil */}
        <div className="hidden md:flex flex-shrink-0 ml-6">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center px-8 py-2 rounded-full bg-white text-[#0B0A10] font-medium shadow hover:bg-white/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B89EFF] transition"
          >
            Let’s Talk
          </Link>
        </div>
      </div>
    </div>
  );
}
