import AboutUs from "@/components/aboutUsContainer/AboutUs";
import LatestWork from "@/components/latestwork/Main";
import ServicesContainer from "@/components/ServicesContainer/ServicesContainer";
import Hero from "@/components/hero/hero";
import Image from "next/image";
import WhyUs from "@/components/WhyUs/WhyUs";
import Logos from "@/components/WhyUs/Logos";
import ProgressTimeline from "@/components/Progress/ProgressTimeline";
import SwiperCarousel from "@/components/Carousel/SwipeCarousel";
import BlogSlider from "@/components/BlogCarousel/BlogSlider";

export default function HomePage() {


  return (
    <div className="relative w-full overflow-hidden">
      {/* Global background */}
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

      {/* Hero Section */}
      <div className="relative z-10">
        <Hero />
      </div>

      {/* Services Section */}
      <div className="relative z-5">
        <ServicesContainer />
      </div>

      {/* About + Latest Work with glow */}
      <div className="relative w-screen min-h-screen bg-black overflow-hidden">
        <div className="absolute top-[30%] left-[-10%] w-[800px] h-[300px]  bg-gradient-to-br from-purple-500 via-pink-500 to-transparent opacity-25 rounded-full blur-[150px] pointer-events-none z-0" />
        <div className="relative z-10">
          <AboutUs />
        </div>
      </div>
          <LatestWork />

      {/* Why Us + Logos */}
      <WhyUs />
      <Logos />

      {/* Timeline + Carousel with separate glow */}
      <div className="relative w-screen min-h-screen bg-black overflow-hidden">
        <div className="absolute top-[30%] left-[-10%] w-[900px] h-[600px] mb-50 bg-gradient-to-br from-purple-500 via-pink-500 to-transparent opacity-25 rounded-full blur-[200px] pointer-events-none z-0" />
        <div className="relative z-10">
          <ProgressTimeline />
          <div className="mt-20">
          <SwiperCarousel />

          </div>
         <BlogSlider/>
        </div>
      </div>
        
    </div>
  );
}
