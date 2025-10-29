'use client';

import { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/effect-coverflow';
import { EffectCoverflow } from 'swiper/modules';
import type { Swiper as SwiperType } from 'swiper';
import CarouselCard, { type CarouselCardProps } from './CarouselCard';

const slides: CarouselCardProps[] = [
  { title: 'Uus koduleht', content: 'We redesigned and developed a brand-new website for Imuripoisid...', author: 'Aivar', company: 'Imuripoisid OÜ' },
  { title: 'SEO boost', content: 'Google armastas meid kohe.', author: 'Tiina', company: 'Tarkvara24' },
  { title: 'Tellimussüsteem', content: 'Custom backend with Montonio, Omniva and SMS integration.', author: 'Karl', company: 'E-pood123' },
  { title: 'Landing redesign', content: 'Conversion rate tõusis 23%', author: 'Maris', company: 'Kohvikud.ee' },
  { title: 'CMS integratsioon', content: 'Sanity + Next.js 15 + Montonio = 🔥', author: 'Mikk', company: 'Intweb' },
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
  className="w-screen px-4 sm:px-8 py-12 sm:py-16 -mt-6 sm:mt-0 -mb-40 sm:mb-0"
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
