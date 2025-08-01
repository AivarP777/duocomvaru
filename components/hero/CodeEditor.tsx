"use client"

import { useEffect, useState } from "react"

const code = `import Image from "next/image"
import { EmailForm } from "./EmailForm"
import { Palette, PackageCheck, HeartHandshake } from "lucide-react"
import { CodeEditor } from "./CodeEditor"

export default function Hero() {
  const purpleSVG = <svg width="8" height="8" viewBox="0 0 8 8" fill="none" xmlns="http://www.w3.org/2000/svg">
<circle cx="4" cy="4" r="4" fill="#A76BF2"/>
</svg>

  return (
    <section className="...">
      <EmailForm/>
      <CodeEditor/>
    </section>
  )
}`

export function CodeEditor() {
  const [displayedCode, setDisplayedCode] = useState("")
  const speed = 10 // millisekundit tähe kohta

  useEffect(() => {
    let i = 0
    const interval = setInterval(() => {
      setDisplayedCode(code.slice(0, i))
      i++
      if (i > code.length) clearInterval(interval)
    }, speed)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="relative w-full max-w-[1005px] h-[631px] overflow-hidden rounded-tl-[36px] rounded-tr-[36px] border border-violet-950 bg-gradient-to-b from-indigo-950/50 to-indigo-950/0 p-6">
      <pre className="text-xs text-white font-mono whitespace-pre-wrap leading-snug">
        {displayedCode}
        <span className="animate-pulse text-purple-400">|</span>
      </pre>

      {/* Fade overlay lõpus */}
      <div className="pointer-events-none absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-indigo-950/90 to-transparent" />
    </div>
  )
}
