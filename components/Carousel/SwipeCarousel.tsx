'use client';

import { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/effect-coverflow';
import { EffectCoverflow } from 'swiper/modules';
import type { Swiper as SwiperType } from 'swiper';
import CarouselCard, { type CarouselCardProps } from './CarouselCard';

const slides: CarouselCardProps[] = [
  { title: 'New Portfolio', content: '“Working with this team has been really smooth and easy. Whenever I want to update something on my website, communication is clear and fast, and they always understand what I’m after. They also share great design suggestions and know how to bring a nice balance between my ideas and their creative input. A great team to build a beautiful website with!”', author: 'Gregor', company: 'GregorHargel.com' },
  { title: 'E-Commerce', content: '“Working with DuoCom felt effortless. They understood exactly what we wanted for our shop — clean, warm, and easy to use. Every idea turned into something better than expected. It honestly felt like building something cool with friends who really know their craft.”', author: 'Inga', company: 'Puidubutiik' },
  { title: 'From Old to New', content: '“DuoCom turned our old website into something we’re proud of. It’s modern, simple, and feels like us — just what we needed.”', author: 'Meelis', company: 'Leigri Puukoda' },
  { title: 'New Portfolio', content: '“Working with this team has been really smooth and easy. Whenever I want to update something on my website, communication is clear and fast, and they always understand what I’m after. They also share great design suggestions and know how to bring a nice balance between my ideas and their creative input. A great team to build a beautiful website with!”', author: 'Gregor', company: 'GregorHargel.com' },
  { title: 'E-Commerce', content: '“Working with DuoCom felt effortless. They understood exactly what we wanted for our shop — clean, warm, and easy to use. Every idea turned into something better than expected. It honestly felt like building something cool with friends who really know their craft.”', author: 'Inga', company: 'Puidubutiik' },
  { title: 'From Old to New', content: '“DuoCom turned our old website into something we’re proud of. It’s modern, simple, and feels like us — just what we needed.”', author: 'Meelis', company: 'Leigri Puukoda' },
];

type SwiperCSSVars = {
  '--swiper-wrapper-transition-timing-function'?: string;
};

export default function SwiperCarousel() {
  const [active, setActive] = useState(0);
  const [swiper, setSwiper] = useState<SwiperType | null>(null);

  const swiperStyle: React.CSSProperties & SwiperCSSVars = {
    '--swiper-wrapper-transition-timing-function': 'cubic-bezier(.22,.61,.36,1)',
  };

  return (
    <Swiper
  effect="coverflow"
  grabCursor
  centeredSlides
  loop
  speed={700}
  resistanceRatio={0.55}
  longSwipesMs={320}
  coverflowEffect={{
    rotate: 0,
    stretch: 0,
    depth: 120,
    modifier: 1.5,
    slideShadows: false,
  }}
  onInit={(sw) => {
    setSwiper(sw);
    setActive(sw.realIndex);
  }}
  onSwiper={setSwiper}
  onSlideChange={(sw) => setActive(sw.realIndex)}
  slideToClickedSlide
  modules={[EffectCoverflow]}
  className="w-screen px-4 sm:px-8 py-12 sm:py-16 -mt-6 sm:mt-0 -mb-20 sm:mb-0"
  style={swiperStyle}
  // ✅ ainult siin lisame breakpointsid
  breakpoints={{
    0: {          // 📱 mobiil
      slidesPerView: 1.15,
      spaceBetween: 40,  // väike vahe kaartide vahel
    },
    640: {       // sm: alates ~640px
      slidesPerView: 1.3,
      spaceBetween: -20,
    },
    1024: {      // 💻 desktop
      slidesPerView: 2,
      spaceBetween: -50,
    },
  }}
>
  {slides.map((slide, i) => (
    <SwiperSlide
      key={i}
      className="!flex justify-center mt-10 sm:mt-20 cursor-pointer"
      onClick={() => swiper?.slideToLoop(i)}
    >
      <div className="w-[340px] sm:w-[420px] md:w-[513px]">
        <CarouselCard {...slide} isActive={i === active} />
      </div>
    </SwiperSlide>
  ))}
</Swiper>
  );
}
