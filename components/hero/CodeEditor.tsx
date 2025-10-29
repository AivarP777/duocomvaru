"use client";

import { useEffect, useState } from "react";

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
}`;

export function CodeEditor() {
  const [displayedCode, setDisplayedCode] = useState("");
  const speed = 10; // characters per millisecond

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setDisplayedCode(code.slice(0, i));
      i++;
      if (i > code.length) clearInterval(interval);
    }, speed);

    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className="relative w-full max-w-[1000px] h-[400px] sm:h-[500px] md:h-[631px] 
                 overflow-hidden rounded-tl-[20px] rounded-tr-[20px] md:rounded-tl-[36px] md:rounded-tr-[36px]
                 border border-violet-900/60 bg-gradient-to-b from-indigo-950/60 to-indigo-950/20 p-4 sm:p-6"
    >
      <pre className="text-[10px] sm:text-xs md:text-sm text-white font-mono whitespace-pre-wrap leading-tight">
        {displayedCode}
        <span className="animate-pulse text-purple-400">|</span>
      </pre>

      {/* Fade overlay bottom */}
      <div className="pointer-events-none absolute bottom-0 left-0 w-full h-16 sm:h-20 bg-gradient-to-t from-indigo-950/90 to-transparent" />
    </div>
  );
}
