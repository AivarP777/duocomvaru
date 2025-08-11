// SwiperCarousel.tsx
'use client'

import { useState } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'
import 'swiper/css/effect-coverflow'
import { EffectCoverflow } from 'swiper/modules'
import CarouselCard, { type CarouselCardProps } from './CarouselCard'

const slides: CarouselCardProps[] = [
  { title: 'Uus koduleht', content: 'We redesigned and developed a brand-new website for Imuripoisid...', author: 'Aivar', company: 'Imuripoisid OÜ' },
  { title: 'SEO boost', content: 'Google armastas meid kohe.', author: 'Tiina', company: 'Tarkvara24' },
  { title: 'Tellimussüsteem', content: 'Custom backend with Montonio, Omniva and SMS integration.', author: 'Karl', company: 'E-pood123' },
  { title: 'Landing redesign', content: 'Conversion rate tõusis 23%', author: 'Maris', company: 'Kohvikud.ee' },
  { title: 'CMS integratsioon', content: 'Sanity + Next.js 15 + Montonio = 🔥', author: 'Mikk', company: 'Intweb' },
]

export default function SwiperCarousel() {
  const [active, setActive] = useState(0)

  return (
    <Swiper
      effect="coverflow"
      grabCursor
      centeredSlides
      slidesPerView={2}
      spaceBetween={10}
      loop
      coverflowEffect={{ rotate: 0, stretch: 0, depth: 120, modifier: 1.5, slideShadows: false }}
      onInit={(swiper) => setActive(swiper.realIndex)}
      onSlideChange={(swiper) => setActive(swiper.realIndex)}
      modules={[EffectCoverflow]}
      className="w-screen px-8 py-16"
    >
      {slides.map((slide, i) => (
        <SwiperSlide key={i} className="!flex justify-center mt-20">
          <div className="w-[513px]">
            <CarouselCard {...slide} isActive={i === active} />
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  )
}
