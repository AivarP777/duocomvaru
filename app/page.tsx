import AboutUs from "@/components/aboutUsContainer/AboutUs";
import LatestWork from "@/components/latestwork/Main";
import ServicesContainer from "@/components/ServicesContainer/ServicesContainer";
import Hero from "@/components/hero/hero";
import Image from "next/image";
import WhyUs from "@/components/WhyUs/WhyUs";
import Logos from "@/components/WhyUs/Logos";
import ProgressTimeline from "@/components/Progress/ProgressTimeline";

export default function HomePage() {
  return (
    <div className="relative w-full overflow-hidden">
      
      {/* Shared background with extended height */}
   <div className="absolute inset-0 z-[-5]">
  <Image
    src="/backgrounds/herobg.png"
    alt="Background"
    fill
    priority
    quality={100}
    className="object-cover"
  />
  <div className="absolute inset-0 bg-black/50" />

  {/* Fade mask ala allserva, gradientiga ühtlustab */}
  <div className="absolute bottom-0 w-full h-40 bg-gradient-to-b from-transparent to-black" />
</div>

      {/* Content that sits above the background */}
      <div className="relative z-10">
      <Hero />
      </div>
      <div className="relative z-5">
      <ServicesContainer />
      </div>
      <AboutUs />
      <LatestWork />
      <WhyUs/>
      <Logos />
      <ProgressTimeline/>
    </div>
  );
}


