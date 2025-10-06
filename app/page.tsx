import AboutUs from "@/components/aboutUsContainer/AboutUs";
import LatestWork from "@/components/latestwork/Main";
import ServicesContainer from "@/components/ServicesContainer/ServicesContainer";
import Hero from "@/components/hero/hero";
import Image from "next/image";
import WhyUs from "@/components/WhyUs/WhyUs";
import Logos from "@/components/WhyUs/Logos";
import ProgressTimeline from "@/components/Progress/ProgressTimeline";
import SwiperCarousel from "@/components/Carousel/SwipeCarousel";
// import BlogSlider from "@/components/BlogCarousel/BlogSlider";
import StudyCases from "@/components/blog/StudyCases";

export default function HomePage() {
  return (
    <div className="relative w-full overflow-hidden bg-black text-white">
      {/* 🌌 Global background */}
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
        <div className="absolute bottom-0 w-full h-40 bg-gradient-to-b from-transparent to-black" />
      </div>

      {/* 🚀 Hero Section with fade-out mask */}
      <section
        className="relative z-10 overflow-visible"
        style={{
          WebkitMaskImage: "linear-gradient(to bottom, black 70%, transparent 100%)",
          maskImage: "linear-gradient(to bottom, black 70%, transparent 100%)",
        }}
      >
        <Hero />
      </section>

      {/* 💎 Services Section overlay */}
      <section className="relative z-[20] -mt-80">
        {/* Pehme must gradient hero peale (üleminek) */}
        <div className="absolute -top-40 left-0 right-0 h-0 bg-gradient-to-b from-black to-transparent pointer-events-none" />

        {/* Services konteiner ise */}
        <div className="relative bg-gradient-to-b from-[#0a0a0a] to-black/90 rounded-t-3xl ring-1 ring-white/10 backdrop-blur-[2px] shadow-[0_-20px_60px_rgba(0,0,0,0.4)]">
          <ServicesContainer />
        </div>
      </section>

      {/* 🧠 About Us + Latest Work */}
      <section className="relative w-screen min-h-screen bg-black overflow-hidden">
        <div className="relative z-10">
          <AboutUs />
        </div>
      </section>

      <LatestWork />

      {/* ⭐ Why Us + Logos */}
      <WhyUs />
      <Logos />

      {/* ⏳ Timeline + Carousel + Study Cases */}
      <section className="relative w-screen min-h-screen bg-black overflow-hidden">
        <div className="absolute top-[30%] left-[-10%] w-[900px] h-[600px] mb-50 bg-gradient-to-br from-purple-500 via-pink-500 to-transparent opacity-25 rounded-full blur-[200px] pointer-events-none z-0" />
        <div className="relative z-10 mt-40">
          <ProgressTimeline />

          <div className="mt-40">
            <SwiperCarousel />
          </div>

          <div className="mt-25">
            <StudyCases />
            <div className="mt-35"></div>
          </div>
        </div>
      </section>
    </div>
  );
}
