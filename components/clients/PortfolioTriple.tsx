'use client';

import Image from 'next/image';
import Link from 'next/link';
import CardShell from '@/components/ui/CardShell';

type Img = { src: string; alt?: string; href?: string };

type Props = {
  title: string;
  siteLabel?: string;
  siteHref?: string;
  readMoreHref?: string;
  images: [Img, Img, Img]; // [left, topRight, bottomRight]
  className?: string;
};

export default function PortfolioTriple({
  title,
  siteLabel,
  siteHref,
  readMoreHref,
  images,
  className = '',
}: Props) {
  const [left, topRight, bottomRight] = images;

  return (
    <CardShell className={`rounded-[25px] p-4 md:p-5 ${className}`}>
      {/* ülemine rida – võrdsed paddings, tiitel keskel */}
      <div className="grid grid-cols-[1fr_auto_1fr] items-center">
        <div className="justify-self-start">
          {siteLabel && (
            <Link
              href={siteHref ?? '#'}
              className="text-[14px] md:text-[16px] font-medium
                         bg-[linear-gradient(92.55deg,#717186_-14.53%,#FEFEFE_52.61%,#887AB4_132.13%)]
                         bg-clip-text text-transparent hover:opacity-90"
            >
              {siteLabel}
            </Link>
          )}
        </div>

        <h3
          className="justify-self-center text-[28px] md:text-[36px] leading-[36px] md:leading-[44px] font-medium
                     bg-[linear-gradient(92.55deg,#717186_-14.53%,#FEFEFE_52.61%,#887AB4_132.13%)]
                     bg-clip-text text-transparent"
        >
          {title}
        </h3>

        <div className="justify-self-end">
          {readMoreHref && (
            <Link
              href={readMoreHref}
              className="text-[14px] md:text-[16px] font-medium
                         bg-[linear-gradient(92.55deg,#717186_-14.53%,#FEFEFE_52.61%,#887AB4_132.13%)]
                         bg-clip-text text-transparent hover:opacity-90"
            >
              Read More
            </Link>
          )}
        </div>
      </div>

     

      {/* pildigrid – võrdsed VAHED igal pool */}
      <div className="mt-4 grid gap-4 md:gap-5 lg:grid-cols-2">
        {/* vasak suur – kõrgus sünkroonis parempoolse kahega */}
        <Link href={left.href ?? '#'} className="block">
          <div className="relative h-[420px] md:h-[680px] rounded-[24px] overflow-hidden border border-[#2B2A2A]">
            <Image
              src={left.src}
              alt={left.alt ?? title}
              fill
              className="object-cover transition-transform duration-500 hover:scale-[1.03]"
            />
          </div>
        </Link>

        {/* paremal kaks – nii et 202*2 + 16 (gap-4) = 420  |  328*2 + 20 (gap-5) = 676~680 */}
        <div className="grid gap-4 md:gap-5">
          {[topRight, bottomRight].map((img, i) => (
            <Link href={img.href ?? '#'} key={i} className="block">
              <div className="relative h-[202px] md:h-[328px] rounded-[24px] overflow-hidden border border-[#2B2A2A]">
                <Image
                  src={img.src}
                  alt={img.alt ?? `${title} image ${i + 2}`}
                  fill
                  className="object-cover transition-transform duration-500 hover:scale-[1.03]"
                />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </CardShell>
  );
}
