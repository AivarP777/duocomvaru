'use client';

import Image from "next/image";
import Link from "next/link";
import SectionTitle from "@/components/ui/SectionTitle";
import CardShell from "@/components/ui/CardShell";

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
  slug: "affordable-nodejs-hosting",
  title: "Affordable NodeJS Hosting – What You Need to Know",
  excerpt:
    "When building a web application, the question of hosting inevitably comes up ipsum ibrum jne.",
  category: "nodejs-hosting",
  date: "07/22/2025",
  author: "Erik@duocom.ee",
  image: "/backgrounds/duocomabout.png",
};

// parem veerg: 3 kaarti (mitte 2)
const rightThree: Post[] = Array.from({ length: 3 }).map((_, i) => ({
  ...demo,
  slug: `${demo.slug}-r${i + 1}`,
}));

// ...same imports & types...

export default function NewsFeed({
  hero = demo,
  side = rightThree,
}: { hero?: Post; side?: Post[] }) {
  // ensure we never render more than 3 total (1 hero + 2 side)
  const sideLimited = (side ?? []).slice(0, 2);

  return (
    <section className="py-12">
      <SectionTitle center>News and Feed</SectionTitle>

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-[1fr_480px] gap-6">
        {/* Big left */}
        <Link href={`/blog/${hero.slug}`} className="group">
          <CardShell className="p-3">
            <div className="relative h-[330px] md:h-[560px] rounded-[12px] overflow-hidden">
              <Image
                src={hero.image}
                alt={hero.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
              <div className="absolute left-5 bottom-5 right-5 space-y-2">
                
                <h3 className="text-white text-2xl md:text-[40px] md:leading-[50px] max-w-[540px]">
                  {hero.title}
                </h3>
                <p className="text-[#DEDEDE] text-sm md:text-[20px] md:leading-7 max-w-[510px]">
                  {hero.excerpt}
                </p>
              </div>
            </div>
          </CardShell>
        </Link>

        {/* Right stack (2) */}
        <div className="grid gap-6">
          {sideLimited.map((p) => (
            <Link href={`/blog/${p.slug}`} key={p.slug} className="group">
              <CardShell className="p-3">
                <div className="grid grid-cols-[140px_1fr] gap-3 items-center">
                  <div className="relative h-[120px] rounded-[12px] overflow-hidden">
                    <Image
                      src={p.image}
                      alt={p.title}
                      fill
                      className="object-cover group-hover:scale-[1.05] transition-transform"
                    />
                  </div>
                  <div className="pr-2">
                    <span className="text-[12px] text-[#AFAFAF]">{p.category}</span>
                    <h4 className="text-white text-[20px] leading-[27px] mt-1 line-clamp-2">
                      {p.title}
                    </h4>
                    <p className="text-[#AFAFAF] text-[16px] leading-5 mt-1 line-clamp-2">
                      {p.excerpt}
                    </p>
                    <div className="mt-2 text-[12px] text-[#AFAFAF] flex items-center gap-3">
                      <span>{p.author}</span>
                      <span>{p.date}</span>
                    </div>
                  </div>
                </div>
              </CardShell>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
