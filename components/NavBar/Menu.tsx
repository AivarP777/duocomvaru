'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Calculator, X, ChevronDown } from 'lucide-react';
import Link from 'next/link';
import { createPortal } from 'react-dom';

type Variant = 'all' | 'desktop' | 'mobile';

const menuItems = [
  { label: 'About Us', href: '/about' },
  {
    label: 'Services',
    dropdown: [
      { label: 'Business web', href: '/services/websites' },
      { label: 'E-Commerce solutions', href: '/services/ecommerce' },
      { label: 'Start-up MVP', href: '/services/mvp' },
    ],
  },
  { label: 'Our Clients', href: '/clients' },
  { label: 'Blog', href: '/blog' },
];

export default function Menu({ variant = 'all' }: { variant?: Variant }) {
  const [desktopServicesOpen, setDesktopServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  // SSR-safe portal mount
  useEffect(() => setMounted(true), []);

  // Lukusta body-scroll kui mobiilimenüü on avatud
  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = prev; };
  }, [mobileOpen]);

  // Hover intent desktopi dropdownile
  const closeTimerRef = useRef<number | null>(null);
  const openNow = () => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setDesktopServicesOpen(true);
  };
  const scheduleClose = (delay = 220) => {
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    closeTimerRef.current = window.setTimeout(() => {
      setDesktopServicesOpen(false);
      closeTimerRef.current = null;
    }, delay);
  };

  const showDesktop = variant !== 'mobile';
  const showMobile = variant !== 'desktop';

  return (
    <div className="relative w-full">
      <div className="flex items-center justify-center gap-4">
        {/* Desktop nav */}
        {showDesktop && (
          <nav className="hidden md:flex items-center justify-center gap-6 text-sm text-white font-medium">
            {menuItems.map((item, idx) => {
              if (!('dropdown' in item)) {
                return (
                  <div key={idx} className="relative">
                    <Link href={item.href} className="px-3 py-2 hover:text-[#B89EFF] transition">
                      <p className="font-normal">{item.label}</p>
                    </Link>
                  </div>
                );
              }
              return (
                <div
                  key={idx}
                  className="relative"
                  onPointerEnter={openNow}
                  onPointerLeave={() => scheduleClose(220)}
                >
                  <button
                    className="px-3 py-2 hover:text-[#B89EFF] transition inline-flex items-center gap-1"
                    aria-haspopup="menu"
                    aria-expanded={desktopServicesOpen}
                  >
                    {item.label}
                    <ChevronDown size={14} className="opacity-70" />
                  </button>

                  {desktopServicesOpen && (
                    <>
                      <div
                        className="absolute left-0 top-full w-52 h-2"
                        onPointerEnter={openNow}
                        onPointerLeave={() => scheduleClose(220)}
                        aria-hidden
                      />
                      <div
                        role="menu"
                        className="absolute top-full left-0 mt-2 w-52 bg-[#0b0b0b] border border-gray-800 rounded-md shadow-lg z-50 overflow-hidden"
                        onPointerEnter={openNow}
                        onPointerLeave={() => scheduleClose(180)}
                      >
                        {item.dropdown?.map((sub, i) => (
                          <Link
                            key={i}
                            href={sub.href}
                            className="block px-4 py-2 text-sm text-gray-200 hover:bg-[#1a1a1a] hover:text-white transition"
                          >
                            {sub.label}
                          </Link>
                        ))}
                      </div>
                    </>
                  )}
                </div>
              );
            })}

            <Link
              href="/calculator"
              className="flex items-center gap-2 px-4 py-2 border border-[#B89EFF] text-[#B89EFF] rounded-[8px] hover:bg-[#B89EFF]/10 transition"
            >
              <Calculator size={16} />
              <span className="text-sm">Price Calculator</span>
            </Link>
          </nav>
        )}

        {/* Mobile burger */}
        {showMobile && (
          <div className="md:hidden flex items-center">
            <button
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen(v => !v)}
              className="relative w-10 h-10 flex items-center justify-center rounded-md hover:bg-white/5 transition"
            >
              {mobileOpen ? (
                <X size={26} stroke="white" strokeWidth={1.5} />
              ) : (
                // Figma-stiilis burger (kolm kapslit)
                <svg
                  width="35"
                  height="25"
                  viewBox="0 0 25 20"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M20.8413 0.75H3.44597L1.14365 2.75L3.44597 4.75H20.8413L23.1436 2.75L20.8413 0.75Z"
                    stroke="white"
                    strokeWidth="1.5"
                  />
                  <path
                    d="M20.8413 7.75H3.44597L1.14365 9.75L3.44597 11.75H20.8413L23.1436 9.75L20.8413 7.75Z"
                    stroke="white"
                    strokeWidth="1.5"
                  />
                  <path
                    d="M20.8413 14.75H3.44597L1.14365 16.75L3.44597 18.75H20.8413L23.1436 16.75L20.8413 14.75Z"
                    stroke="white"
                    strokeWidth="1.5"
                  />
                </svg>
              )}
            </button>
          </div>
        )}
      </div>

      {/* Mobile FULLSCREEN MENU via PORTAL (vältimaks transform-stacking probleemi) */}
      {mounted && showMobile && mobileOpen && createPortal(
        <div
          className="fixed inset-0 z-[999] text-white"
          role="dialog"
          aria-modal="true"
        >
          {/* taust: tume + blur */}
          <div className="absolute inset-0 bg-black/70 backdrop-blur-xl" />

          {/* sisu */}
          <div className="relative h-full w-full flex flex-col p-6">
            <div className="flex justify-end">
              <button
                aria-label="Close menu"
                onClick={() => setMobileOpen(false)}
                className="p-2 rounded-md border border-white/10 hover:bg-white/5"
              >
                <X size={24} stroke="white" strokeWidth={1.5} />
              </button>
            </div>

            <div className="flex flex-col gap-4 mt-10 text-lg overflow-y-auto overscroll-contain">
              {/* Home esimesena */}
              <Link
                href="/"
                onClick={() => setMobileOpen(false)}
                className="hover:text-[#B89EFF] transition"
              >
                Home
              </Link>

              {/* ülejäänud menüüelemendid */}
              {menuItems.map((item, idx) => {
                if (!('dropdown' in item)) {
                  return (
                    <Link
                      key={idx}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="hover:text-[#B89EFF] transition"
                    >
                      {item.label}
                    </Link>
                  );
                }
                return (
                  <div key={idx} className="flex flex-col">
                    <button
                      onClick={() => setMobileServicesOpen(v => !v)}
                      className="flex items-center justify-between hover:text-[#B89EFF] transition"
                      aria-expanded={mobileServicesOpen}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        size={18}
                        className={`transition-transform ${mobileServicesOpen ? 'rotate-180' : ''}`}
                      />
                    </button>
                    {mobileServicesOpen && (
                      <div className="flex flex-col mt-2 ml-4 gap-2 text-base text-gray-300">
                        {item.dropdown?.map((sub, i) => (
                          <Link
                            key={i}
                            href={sub.href}
                            onClick={() => setMobileOpen(false)}
                            className="hover:text-white transition"
                          >
                            {sub.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}

              {/* CTA-d menüüs */}
              <div className="mt-8 space-y-3">
                <Link
                  href="/contact"
                  onClick={() => setMobileOpen(false)}
                  className="w-full inline-flex items-center justify-center px-5 py-3 rounded-full bg-white text-[#0B0A10] font-medium shadow hover:bg-white/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B89EFF] transition"
                >
                  Let’s Talk
                </Link>

                <Link
                  href="/calculator"
                  onClick={() => setMobileOpen(false)}
                  className="w-full flex items-center justify-center gap-2 px-4 py-3 border border-[#B89EFF] text-[#B89EFF] rounded-[10px] hover:bg-[#B89EFF]/10 transition"
                >
                  <Calculator size={18} />
                  <span className="text-base">Price Calculator</span>
                </Link>
              </div>
            </div>
          </div>
        </div>,
        document.body
      )}
    </div>
  );
}
