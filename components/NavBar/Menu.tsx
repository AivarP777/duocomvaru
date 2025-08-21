'use client'
import React, { useRef, useState } from 'react'
import { Calculator, Menu as MenuIcon, X, ChevronDown } from 'lucide-react'
import Link from 'next/link'

const menuItems = [
  { label: 'About Us', href: '/about' },
  {
    label: 'Services',
    dropdown: [
      { label: 'Business web', href: '/websites' },
      { label: 'E-Commerce', href: '/services/ecommerce' },
      { label: 'MVP Launch', href: '/services/mvp' },
    ],
  },
  { label: 'Our Clients', href: '/clients' },
  { label: 'Blog', href: '/blog' },
]

export default function Menu() {
  const [desktopServicesOpen, setDesktopServicesOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false)

  // --- Lihtne "hover intent": viivitus + hover-buffer ---
  const closeTimerRef = useRef<number | null>(null)
  const openNow = () => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current)
      closeTimerRef.current = null
    }
    setDesktopServicesOpen(true)
  }
  const scheduleClose = (delay = 220) => {
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current)
    closeTimerRef.current = window.setTimeout(() => {
      setDesktopServicesOpen(false)
      closeTimerRef.current = null
    }, delay)
  }

  return (
    <div className="relative">
      {/* Top bar */}
      <div className="flex items-center justify-between gap-4">
        {/* Desktop nav */}
        <nav className="hidden md:flex items-center justify-between gap-6 text-sm text-white font-medium">
          {menuItems.map((item, idx) => {
            if (!('dropdown' in item)) {
              return (
                <div key={idx} className="relative">
                  <Link href={item.href} className="px-3 py-2 hover:text-[#B89EFF] transition">
                    <p className="font-normal">{item.label}</p>
                  </Link>
                </div>
              )
            }

            return (
              <div
                key={idx}
                className="relative"
                // NB: kasutame pointer- sündmusi; lihtsalt hoia või lahku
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

                {/* Hover-buffer: katab mt-2 tühimiku, et mouseleave ei laksaks kohe */}
                {desktopServicesOpen && (
                  <div
                    // sama lai kui dropdown; h=8px (mt-2)
                    className="absolute left-0 top-full w-52 h-2"
                    onPointerEnter={openNow}
                    onPointerLeave={() => scheduleClose(220)}
                    aria-hidden
                  />
                )}

                {desktopServicesOpen && (
                  <div
                    role="menu"
                    // mt-2 jääb alles (ruum + varju jaoks); buffer katab selle augu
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
                )}
              </div>
            )
          })}

          <Link
            href="/calculator"
            className="ml-2 flex items-center gap-2 px-4 py-2 border border-[#B89EFF] text-[#B89EFF] rounded-[8px] hover:bg-[#B89EFF]/10 transition"
          >
            <Calculator size={16} />
            <span className="text-sm">Price Calculator</span>
          </Link>
        </nav>

        {/* Mobile controls */}
        <div className="md:hidden flex items-center">
          <button
            aria-label="Open menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
            className="p-2 rounded-md border border-white/10 hover:bg-white/5"
          >
            {mobileOpen ? <X size={24} /> : <MenuIcon size={24} />}
          </button>
        </div>
      </div>

      {/* Fullscreen mobile menu */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 bg-[#0b0b0b] text-white flex flex-col p-6">
          <div className="flex justify-end">
            <button
              aria-label="Close menu"
              onClick={() => setMobileOpen(false)}
              className="p-2 rounded-md border border-white/10 hover:bg-white/5"
            >
              <X size={24} />
            </button>
          </div>

          <div className="flex flex-col gap-4 mt-10 text-lg">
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
                )
              }

              return (
                <div key={idx} className="flex flex-col">
                  <button
                    onClick={() => setMobileServicesOpen((v) => !v)}
                    className="flex items-center justify-between hover:text-[#B89EFF] transition"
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
              )
            })}

            <div className="mt-8">
              <Link
                href="/calculator"
                onClick={() => setMobileOpen(false)}
                className="w-full flex items-center justify-center gap-2 px-4 py-3 border border-[#B89EFF] text-[#B89EFF] rounded-[8px] hover:bg-[#B89EFF]/10 transition"
              >
                <Calculator size={18} />
                <span className="text-base">Price Calculator</span>
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
