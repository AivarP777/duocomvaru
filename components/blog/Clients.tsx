'use client';

import Image from 'next/image';
import Link from 'next/link';
import SectionTitle from '@/components/ui/SectionTitle';
import CardShell from '@/components/ui/CardShell';
import HorizontalSlider from '@/components/ui/HorizontalSlider';

type ClientCard = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  image: string;
};

const demo: ClientCard = {
  slug: 'client-node-hosting',
  title: 'Affordable NodeJS Hosting – What You Need to Know',
  excerpt:
    'When building a web application, the question of hosting inevitably comes up ipsum ibrum jne.',
  category: 'client-case',
  author: 'Erik@duocom.ee',
  image: '/backgrounds/duocomabout.png',
};

const items: ClientCard[] = Array.from({ length: 8 }).map((_, i) => ({
  ...demo,
  slug: `${demo.slug}-${i}`,
}));

export default function Clients({ data = items }: { data?: ClientCard[] }) {
  return (
    <section className="py-12 text-white">
      {/* hoia joondus sama mis teistel plokkidel */}
      <div className="mx-auto max-w-[1200px] px-5 md:px-0">
        <SectionTitle>Clients</SectionTitle>

        {/* pad={false} → nooled joondavad vasaku servaga nagu Study Casesil
            (HorizontalSlider-is peavad olema viimased muudatused: text-white + aria-disabled) */}
        <HorizontalSlider pad={false} className="mt-8" gapClass="gap-6">
          {data.map((p) => (
            <Link key={p.slug} href={`/clients/${p.slug}`} className="block">
              <CardShell className="p-3 w-[520px]">
                <div className="grid grid-cols-[180px_1fr] gap-4">
                  <div className="relative h-[160px] rounded-[12px] overflow-hidden">
                    <Image
                      src={p.image}
                      alt={p.title}
                      fill
                      className="object-cover transition-transform duration-500 hover:scale-[1.05]"
                    />
                  </div>
                  <div className="pr-3">
                    <span className="text-[12px] text-[#AFAFAF]">{p.category}</span>
                    <h4 className="text-white text-[20px] leading-[27px] mt-1 line-clamp-2">
                      {p.title}
                    </h4>
                    <p className="text-[#AFAFAF] text-[16px] leading-[20px] mt-1 line-clamp-2">
                      {p.excerpt}
                    </p>
                    <div className="mt-2 text-[12px] text-[#AFAFAF]">{p.author}</div>
                  </div>
                </div>
              </CardShell>
            </Link>
          ))}
        </HorizontalSlider>
      </div>
    </section>
  );
}
