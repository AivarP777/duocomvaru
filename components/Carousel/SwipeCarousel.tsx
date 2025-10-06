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

export default function SwiperCarousel() {
  const [active, setActive] = useState(0);
  const [swiper, setSwiper] = useState<SwiperType | null>(null);

  return (
    <Swiper
      effect="coverflow"
      grabCursor
      centeredSlides
      slidesPerView={2}
      spaceBetween={-50}
      loop
      speed={700}                         // ⬅️ pehmem kestus
      resistanceRatio={0.55}              // ⬅️ drag “kummisem”
      longSwipesMs={320}                  // ⬅️ pikema swipe'i kestus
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
      slideToClickedSlide                 // ⬅️ klikk viib slide'i keskmesse
      modules={[EffectCoverflow]}
      className="w-screen px-8 py-16"
      // ⬇️ üksikasjalik easing slidi üleminekule
      style={{ ['--swiper-wrapper-transition-timing-function' as any]: 'cubic-bezier(.22,.61,.36,1)' }}
    >
      {slides.map((slide, i) => (
        <SwiperSlide
          key={i}
          className="!flex justify-center mt-20 cursor-pointer"
          onClick={() => swiper?.slideToLoop(i)}   // ⬅️ loop-režiimis kindel klikk-keskmesse
        >
          <div className="w-[513px]">
            <CarouselCard {...slide} isActive={i === active} />
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
