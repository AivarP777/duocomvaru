'use client';

import Image from 'next/image';
import Link from 'next/link';
import SectionTitle from '@/components/ui/SectionTitle';
import CardShell from '@/components/ui/CardShell';
import HorizontalSlider from '@/components/ui/HorizontalSlider';

type CaseCard = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  author: string;
  image: string;
};

const demo: CaseCard = {
  slug: 'case-node-hosting',
  title: 'Affordable NodeJS Hosting – What You Need to Know',
  excerpt:
    'When building a web application, the question of hosting inevitably comes up ipsum ibrum jne.',
  category: 'nodejs-hosting',
  date: '07/22/2025',
  author: 'Erik@duocom.ee',
  image: '/backgrounds/duocomabout.png',
};

const items: CaseCard[] = Array.from({ length: 8 }).map((_, i) => ({
  ...demo,
  slug: demo.slug + '-' + i,
}));

export default function StudyCases({ data = items }: { data?: CaseCard[] }) {
  return (
    <section className="py-14">
      {/* container tagab sama joonduslaia kõikidel lehtedel */}
      <div className="mx-auto max-w-[1200px] px-50 md:px-0">
        <SectionTitle>Study cases</SectionTitle>

        <HorizontalSlider pad={false} className="mt-8">
          {data.map((p) => (
            <Link key={p.slug} href={`/cases/${p.slug}`} className="group">
              <CardShell className="p-3 w-[520px]">
                <div className="grid grid-cols-[180px_1fr] gap-4">
                  <div className="relative h-[160px] rounded-[12px] overflow-hidden">
                    <Image
                      src={p.image}
                      alt={p.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.05]"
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
                    <div className="mt-2 text-[12px] text-[#AFAFAF] flex items-center gap-3">
                      <span>{p.author}</span>
                      <span>{p.date}</span>
                    </div>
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
