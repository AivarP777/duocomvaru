import Image from "next/image"
import { EmailForm } from "./EmailForm"
import { Palette, PackageCheck, HeartHandshake } from "lucide-react"
import { CodeEditor } from "./CodeEditor"
import CurvedLoop from '@/components/ui/ui/CurvedLoop';
import GalaxyScene from "@/components/threejs/GalaxyScene";

export default function Hero() {
  const purpleSVG = <svg width="8" height="8" viewBox="0 0 8 8" fill="none" xmlns="http://www.w3.org/2000/svg">
<circle cx="4" cy="4" r="4" fill="#A76BF2"/>
</svg>

  return (
    <section className="relative w-full min-h-screen flex flex-col justify-center items-center text-center px-6 py-24 text-white overflow-hidden z-50">
      
      {/* Taustapilt <Image> komponendina */}


      {/* Optional overlay kui vaja kontrasti */}
      <div className="absolute inset-0 z-[-1]" />

      {/* Sissejuhatus */}
      <div className="flex items-center gap-2">
        {purpleSVG}
         <span className="text-white font-medium">Software Company Active</span>
      </div>
    <div className="w-[889px]">
  <h1
    className="text-7xl font-medium leading-[100px] tracking-wider
               bg-gradient-to-r from-[#717186] via-[#FEFEFE] to-[#887AB4]
               bg-clip-text text-transparent mb-4"
  >
    Speed Up Your Software Success
  </h1>
  <p className="mb-10 text-center justify-start text-gray-500 text-xl font-medium relative z-30">Powered by Next.js — for speed, stability, and seamless user journeys</p>
</div>

    <div className=" relative z-30 w-[530px] flex gap-10 items-center justify-center mb-10">
      <p className="text-white text-[16px] flex gap-2"><Palette height={19} width={19}/> Modern design</p>
      <p className="text-white text-[16px] flex gap-2"><PackageCheck height={19} width={19}/> Delivery</p>
      <p className="text-white text-[16px] flex gap-2 "><HeartHandshake height={19} width={19}/> Reliable Support</p>
    </div>
    <div className="-mb-70  relative z-30">

    <EmailForm/>
    </div>
    <div className="mb-20">

    <GalaxyScene/>
    </div>
   

    </section>
  )
}
