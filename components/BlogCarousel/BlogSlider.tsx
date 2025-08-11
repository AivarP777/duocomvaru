// components/BlogSlider.tsx
'use client'

import { Swiper, SwiperSlide } from 'swiper/react'
import { Pagination, A11y } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'

import BlogCard, { type BlogPost } from './BlogCard'

const demoPosts: BlogPost[] = [
  {
    id: '1',
    title: 'Affordable Node.js Hosting — What You Need to Know',
    excerpt: 'When building a web application, the question of hosting inevitably comes up. Here is…',
    image: '/images/blog/node-hosting.jpg',
    category: 'node.js hosting',
    author: 'DuoCom team',
    date: '12.03.2025',
  },
  {
    id: '2',
    title: 'Sanity + Next.js 15: Lightning‑fast content pipelines',
    excerpt: 'We wired GROQ queries, ISR and image pipelines to ship blog pages under 100ms TTFB.',
    image: '/images/blog/sanity-next.jpg',
    category: 'headless cms',
    author: 'Mikk',
    date: '05.03.2025',
  },
  {
    id: '3',
    title: 'Design tokens that scale from landing to app',
    excerpt: 'How we keep buttons, spacing and typography consistent across projects with zero drift.',
    image: '/images/blog/design-tokens.jpg',
    category: 'design systems',
    author: 'Aivar',
    date: '27.02.2025',
  },
  // lisa veel...
]

export default function BlogSlider({ posts = demoPosts }: { posts?: BlogPost[] }) {
  return (
    <div className="relative w-full mt-80">
      <Swiper
        modules={[Pagination, A11y]}
        loop
        centeredSlides
        spaceBetween={24}
        slidesPerView={1.1}
        breakpoints={{
          640: { slidesPerView: 1.4, spaceBetween: 24 },
          768: { slidesPerView: 2.1, spaceBetween: 24 },
          1024:{ slidesPerView: 2.6, spaceBetween: 28 },
          1280:{ slidesPerView: 3.1, spaceBetween: 28 },
        }}
        pagination={{
          el: '.blog-swiper-pagination',
          clickable: true,
        }}
        className="!overflow-visible pb-16"
      >
        {posts.map((post) => (
          <SwiperSlide key={post.id} className="!h-auto">
            <BlogCard post={post} />
          </SwiperSlide>
        ))}
      </Swiper>

      {/* keskne pill‑pagination (custom container) */}
      <div className="blog-swiper-pagination absolute left-1/2 -translate-x-1/2 bottom-2 flex items-center gap-2" />
    </div>
  )
}
