// components/BlogCard.tsx
import Image from "next/image"
import clsx from "clsx"

export type BlogPost = {
  id: string
  title: string
  excerpt: string
  image: string
  category?: string
  author?: string
  date?: string // ISO või “dd.mm.yyyy”
}

export default function BlogCard({ post }: { post: BlogPost }) {
  return (
    <article
      className={clsx(
        "group flex gap-4 rounded-2xl bg-[#0b0d12] p-3 mb-20",
        "border border-white/5 shadow-[0_8px_40px_rgba(0,0,0,0.35)]",
        "transition-all duration-300 hover:border-white/10 hover:shadow-[0_12px_60px_rgba(167,107,242,0.12)]"
      )}
    >
      <div className="relative shrink-0 overflow-hidden rounded-xl w-[220px] h-[140px]">
        <Image
          src={post.image}
          alt={post.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
          sizes="220px"
        />
        {/* õrn vasak serva glow */}
        <span className="pointer-events-none absolute inset-0 rounded-xl bg-[linear-gradient(180deg,rgba(167,107,242,0.06),rgba(194,43,137,0.04))]" />
      </div>

      <div className="min-w-0 pr-2">
        {post.category && (
          <div className="text-[11px] uppercase tracking-wider text-white/40 mb-1">
            {post.category}
          </div>
        )}
        <h3 className="text-lg md:text-xl font-semibold text-white leading-tight mb-1 line-clamp-2">
          {post.title}
        </h3>
        <p className="text-sm text-white/70 line-clamp-2 mb-3">
          {post.excerpt}
        </p>
        <div className="flex items-center gap-3 text-[12px] text-white/50">
          {post.author && <span>{post.author}</span>}
          {post.author && post.date && <span className="opacity-30">•</span>}
          {post.date && <time>{post.date}</time>}
        </div>
      </div>
    </article>
  )
}
