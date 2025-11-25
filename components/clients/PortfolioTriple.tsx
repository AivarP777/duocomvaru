"use client";

import Image from "next/image";
import Link from "next/link";
import CardShell from "@/components/ui/CardShell";

type Img = { src: string; alt?: string; href?: string };

type Props = {
  title: string;
  siteLabel?: string;
  siteHref?: string;
  readMoreHref?: string;
  readMoreLabel?: string; // 👈 uus prop
  images: [Img, Img, Img];
  className?: string;
};

export default function PortfolioTriple({
  title,
  siteLabel,
  siteHref,
  readMoreHref,
  readMoreLabel = "Read More",
  images,
  className = "",
}: Props) {
  const [left, topRight, bottomRight] = images;

  // üks ühtne fallback kõikidele piltidele
  const defaultImageHref = readMoreHref ?? siteHref ?? "#";

  return (
    <CardShell className={`rounded-[25px] p-4 md:p-5 ${className}`}>
      {/* === Ülemine rida === */}
      <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] items-center">
        {/* Vasak (siteLabel) – ainult md+ */}
        <div className="justify-self-start hidden md:block">
          {siteLabel && (
            <Link
              href={siteHref ?? "#"}
              className="text-[14px] md:text-[16px] font-medium
                         bg-[linear-gradient(92.55deg,#717186_-14.53%,#FEFEFE_52.61%,#887AB4_132.13%)]
                         bg-clip-text text-transparent hover:opacity-90"
            >
              {siteLabel}
            </Link>
          )}
        </div>

        {/* Pealkiri */}
        <h3
          className="
            justify-self-center 
            text-[24px] leading-[30px]
            sm:text-[28px] sm:leading-[34px]
            md:text-[36px] md:leading-[44px]
            font-medium
            bg-[linear-gradient(92.55deg,#717186_-14.53%,#FEFEFE_52.61%,#887AB4_132.13%)]
            bg-clip-text text-transparent
          "
        >
          {title}
        </h3>

        {/* Paremal Read More – ainult desktopil */}
        <div className="justify-self-end hidden md:block">
          {readMoreHref && (
            <Link
              href={readMoreHref}
              className="text-[14px] md:text-[16px] font-medium
                         bg-[linear-gradient(92.55deg,#717186_-14.53%,#FEFEFE_52.61%,#887AB4_132.13%)]
                         bg-clip-text text-transparent hover:opacity-90"
            >
              {readMoreLabel}
            </Link>
          )}
        </div>
      </div>

      {/* === Pildid === */}
      <div className="mt-4 grid gap-4 md:gap-5 lg:grid-cols-2">
        {/* Vasak suur pilt */}
        <Link href={left.href ?? defaultImageHref} className="block">
          <div className="relative h-[420px] md:h-[680px] rounded-[24px] overflow-hidden border border-[#2B2A2A]">
            <Image
              src={left.src}
              alt={left.alt ?? title}
              fill
              className="object-cover transition-transform duration-500 hover:scale-[1.03]"
            />
          </div>
        </Link>

        {/* Paremal kaks väikest */}
        <div className="grid gap-4 md:gap-5">
          {[topRight, bottomRight].map((img, i) => (
            <Link
              href={img.href ?? defaultImageHref}
              key={i}
              className="block"
            >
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

      {/* === Read More – mobiilis piltide all === */}
      {readMoreHref && (
        <div className="mt-4 text-center md:hidden">
          <Link
            href={readMoreHref}
            className="
              inline-flex items-center justify-center
              h-[36px] px-5 rounded-full
              text-[14px] font-medium
              border border-white/70 hover:border-white
              text-white hover:bg-white/10 transition
            "
          >
            {readMoreLabel}
          </Link>
        </div>
      )}
    </CardShell>
  );
}
