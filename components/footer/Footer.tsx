'use client'
import Image from "next/image"
import gridBg from "@/public/backgrounds/footer.png"
import Squares from "@/components/background/Squares/Squares";


export default function Footer() {
  return (
    <footer className="relative w-full text-white overflow-hidden">
      {/* Background */}
    <div className="absolute inset-0 -z-10 bg-gradient-to-b from-black via-black to-purple-900">
  <Squares direction="diagonal" speed={0.5} borderColor="#656565ff" />
</div>


      {/* Content */}
      <div className="max-w-6xl mx-auto px-6 py-12 flex flex-col items-center gap-6 relative z-10">
        {/* Top Section */}
        <div className="text-center space-y-4">
          <h2 className="text-3xl font-bold">
            Stay Connected <span className="text-purple-400">&</span>
          </h2>
          <p className="text-lg text-gray-300">get us know your idea!</p>

          {/* Email Input */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <input
              type="email"
              placeholder="Enter Your Email"
              className="px-4 py-2 rounded-full border border-gradient-to-r from-[#A76BF2] via-[#498DAA] to-[#C22B89] bg-black text-white focus:outline-none w-64 text-center sm:text-left"
            />
            <button className="px-6 py-2 rounded-full bg-white text-black font-semibold hover:bg-gray-200 transition">
              Send!
            </button>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="flex gap-8 text-sm">
          <a href="#" className="hover:text-purple-400">Home</a>
          <a href="#" className="hover:text-purple-400">Services</a>
          <a href="#" className="font-bold hover:text-purple-400">Portfolio</a>
          <a href="#" className="hover:text-purple-400">About</a>
          <a href="#" className="hover:text-purple-400">Contact</a>
        </nav>

        {/* Policies */}
        <div className="flex flex-wrap justify-center gap-6 text-xs text-gray-400">
          <a href="#" className="hover:text-purple-400">Privacy Policy</a>
          <a href="#" className="hover:text-purple-400">Terms of use</a>
          <a href="#" className="hover:text-purple-400">Cookies</a>
        </div>

        {/* Copyright */}
        <p className="text-xs text-gray-500">
          All rights reserved {(new Date().getFullYear())} copyright
        </p>
      </div>
    </footer>
  )
}