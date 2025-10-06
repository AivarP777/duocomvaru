import Link from "next/link"
import React from "react"
import Menu from "./Menu"
import Image from "next/image"

function NavBar() {
  return (
    <div className="w-full bg-black flex items-center justify-between px-35 py-5">
      {/* Vasak logo */}
      <div className="flex-shrink-0">
        <Link href="/">
          <Image src="/svg/logo.svg" alt="DuoCom logo" width={142} height={36} />
        </Link>
      </div>

      {/* Keskmine nav-menüü */}
      <div className="flex-grow flex justify-center">
        <Menu />
      </div>

      {/* Parem CTA */}
      <div className="flex-shrink-0">
        <Link
          href="/contact"
          className="inline-flex items-center justify-center px-8 py-2 rounded-full bg-white text-[#0B0A10] font-medium shadow hover:bg-white/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B89EFF] transition"
        >
          Let’s Talk
        </Link>
      </div>
    </div>
  )
}

export default NavBar
