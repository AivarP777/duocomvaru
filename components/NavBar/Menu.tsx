'use client'
import React, { useState } from 'react'
import { Calculator } from 'lucide-react'
import Link from 'next/link'

const menuItems = [
  { label: 'About Us', href: '/about' },
  {
    label: 'Services',
    dropdown: [
      { label: 'Web Development', href: '/services/web' },
      { label: 'E-Commerce', href: '/services/ecommerce' },
      { label: 'MVP Launch', href: '/services/mvp' },
    ],
  },
  { label: 'Our Clients', href: '/clients' },
  { label: 'Blog', href: '/blog' },
]

function Menu() {
  const [servicesOpen, setServicesOpen] = useState(false)

  return (
    <nav className="flex items-center justify-between gap-6 text-sm text-white font-medium">
      {menuItems.map((item, idx) => (
        <div
          key={idx}
          className="relative"
          onMouseEnter={() => item.dropdown && setServicesOpen(true)}
          onMouseLeave={() => item.dropdown && setServicesOpen(false)}
        >
          {item.dropdown ? (
            <>
              <button className="px-3 py-2 hover:text-[#B89EFF] transition">
                {item.label}
              </button>
              {servicesOpen && (
                <div className="absolute top-full left-0 mt-2 w-48 bg-[#0b0b0b] border border-gray-800 rounded-md shadow-lg z-50">
                  {item.dropdown.map((sub, i) => (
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
            </>
          ) : (
            <Link href={item.href} className="px-3 py-2 hover:text-[#B89EFF] transition">
              <p className='font-normal'>{item.label}</p>
            </Link>
          )}
        </div>
      ))}

      {/* Price Calculator Button */}
      <Link
        href="/calculator"
        className="ml-4 flex items-center gap-2 px-4 py-2 border border-[#B89EFF] text-[#B89EFF] rounded-[8px] hover:bg-[#B89EFF]/10 transition"
      >
        <Calculator size={16} />
        <span className="text-sm">Price Calculator</span>
      </Link>
    </nav>
  )
}

export default Menu
