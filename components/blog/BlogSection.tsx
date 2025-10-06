'use client';

import Image from 'next/image';
import Link from 'next/link';

type Post = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  author: string;
  image: string;
};

const demo: Post = {
  slug: 'affordable-nodejs-hosting',
  title: 'Affordable NodeJS Hosting – What You Need to Know',
  excerpt:
    'When building a web application, the question of hosting inevitably comes up ipsum ibrum jne.',
  category: 'nodejs-hosting',
  date: '07/22/2025',
  author: 'Erik@duocom.ee',
  image: '/backgrounds/duocomabout.png',
};

const postsRight: Post[] = [demo, demo].map((p, i) => ({ ...p, slug: p.slug + '-' + i }));
const cases: Post[] = [demo, demo, demo, demo].map((p, i) => ({ ...p, slug: p.slug + '-c' + i }));
const clients: Post[] = [demo, demo].map((p, i) => ({ ...p, slug: p.slug + '-cl' + i }));

export default function BlogSection() {
  return (
    <section className="py-14 md:py-20">
      <div className="mx-auto w-full max-w-[1200px] px-5 md:px-8">
        {/* News and Feed */}
        <SectionTitle center>News and Feed</SectionTitle>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-[1fr_480px] gap-6">
          {/* BIG LEFT CARD */}
          <BigCard post={demo} />

          {/* RIGHT STACK (2) */}
          <div className="grid gap-6">
            {postsRight.map((p) => (
              <SideCard key={p.slug} post={p} />
            ))}
          </div>
        </div>

        <GlowDivider className="my-16" />

        {/* Study cases */}
        <SectionTitle>Study cases</SectionTitle>
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          {cases.slice(0, 2).map((p) => (
            <WideCard key={p.slug} post={p} />
          ))}
        </div>

        <GlowDivider className="my-16" />

        {/* Clients */}
        <SectionTitle>Clients</SectionTitle>
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          {clients.map((p) => (
            <WideCard key={p.slug} post={p} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- UI blocks ---------- */

function SectionTitle({
  children,
  center = false,
}: React.PropsWithChildren<{ center?: boolean }>) {
  return (
    <h2
      className={`text-3xl md:text-[48px] md:leading-[60px] font-medium ${
        center ? 'text-center' : ''
      } bg-[linear-gradient(92.65deg,#717186_-21.07%,#FEFEFE_38.96%,#887AB4_110.06%)]
         bg-clip-text text-transparent`}
    >
      {children}
    </h2>
  );
}

function GlowDivider({ className = '' }: { className?: string }) {
  return (
    <div className={`flex justify-center ${className}`}>
      <div className="h-[6px] w-[214px] rounded-full bg-[radial-gradient(50%_200%_at_50%_50%,#A76BF2,transparent)]" />
    </div>
  );
}

function CardShell({
  children,
  className = '',
}: React.PropsWithChildren<{ className?: string }>) {
  return (
    <div
      className={`rounded-[16px] border border-[#2B2A2A] bg-black/10 shadow-[inset_0_0_200px_-22px_rgba(61,61,61,0.55)] ${className}`}
    >
      {children}
    </div>
  );
}

function BigCard({ post }: { post: Post }) {
  return (
    <Link href={`/blog/${post.slug}`} className="group">
      <CardShell className="p-3">
        <div className="relative h-[330px] md:h-[560px] rounded-[12px] overflow-hidden">
          <Image
            src={post.image}
            alt={post.title}
            fill
            sizes="(min-width:1024px) 720px, 100vw"
            className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
          />
          {/* overlay text */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
          <div className="absolute left-5 bottom-5 right-5 space-y-2">
            <span className="text-[12px] text-[#AFAFAF]">{post.category}</span>
            <h3 className="text-white text-2xl md:text-[40px] md:leading-[50px] max-w-[540px]">
              {post.title}
            </h3>
            <p className="text-[#DEDEDE] text-sm md:text-[20px] md:leading-7 max-w-[510px]">
              {post.excerpt}
            </p>
          </div>
        </div>
      </CardShell>
    </Link>
  );
}

function SideCard({ post }: { post: Post }) {
  return (
    <Link href={`/blog/${post.slug}`} className="group">
      <CardShell className="p-3">
        <div className="grid grid-cols-[140px_1fr] gap-3 items-center">
          <div className="relative h-[120px] rounded-[12px] overflow-hidden">
            <Image
              src={post.image}
              alt={post.title}
              fill
              sizes="200px"
              className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.05]"
            />
          </div>
          <div className="pr-2">
            <span className="text-[12px] text-[#AFAFAF]">{post.category}</span>
            <h4 className="text-white text-[20px] leading-[27px] mt-1 line-clamp-2">
              {post.title}
            </h4>
            <p className="text-[#AFAFAF] text-[16px] leading-5 mt-1 line-clamp-2">{post.excerpt}</p>
            <div className="mt-2 text-[12px] text-[#AFAFAF] flex items-center gap-3">
              <span>{post.author}</span>
              <span>{post.date}</span>
            </div>
          </div>
        </div>
      </CardShell>
    </Link>
  );
}

function WideCard({ post }: { post: Post }) {
  return (
    <Link href={`/blog/${post.slug}`} className="group">
      <CardShell className="p-3">
        <div className="grid grid-cols-[180px_1fr] gap-4">
          <div className="relative h-[160px] rounded-[12px] overflow-hidden">
            <Image
              src={post.image}
              alt={post.title}
              fill
              sizes="240px"
              className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.05]"
            />
          </div>
          <div className="pr-3">
            <span className="text-[12px] text-[#AFAFAF]">{post.category}</span>
            <h4 className="text-white text-[20px] leading-[27px] mt-1 line-clamp-2">{post.title}</h4>
            <p className="text-[#AFAFAF] text-[16px] leading-[20px] mt-1 line-clamp-2">{post.excerpt}</p>
            <div className="mt-2 text-[12px] text-[#AFAFAF] flex items-center gap-3">
              <span>{post.author}</span>
              <span>{post.date}</span>
            </div>
          </div>
        </div>
      </CardShell>
    </Link>
  );
}
