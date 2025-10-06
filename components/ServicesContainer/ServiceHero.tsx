'use client';

import * as React from 'react';
import Image from 'next/image';

export type CTA = { label: string; href?: string; onClick?: () => void };
export type InputCfg = { placeholder?: string; onSubmit?: (email: string) => void };

export type ServiceHeroProps = {
  title: string;                             // nt "eCommerce"
  accent?: string;                           // aktsent, default "#498DAA"
  description: string;                       // 20/40, #CDCDDD
  bullets?: string[];                        // 2×2 grid
  image: { src: string; alt?: string; priority?: boolean };
  cta?: CTA;
  input?: InputCfg;
  imageSide?: 'right' | 'left';              // pildi pool (default 'right')
  className?: string;
};

export default function ServiceHero({
  title,
  accent = '#498DAA',
  description,
  bullets = [],
  image,
  cta,
  input,
  imageSide = 'right',
  className = '',
}: ServiceHeroProps) {
  const [email, setEmail] = React.useState('');

  const gradientTitle = `linear-gradient(92.03deg, ${accent} -13.65%, #FEFEFE 27.18%, #FEFEFE 75.54%)`;

  // mobile: tekst enne pilti; lg: vastavalt imageSide
  const containerOrder =
    imageSide === 'right'
      ? { text: 'order-1 lg:order-1', media: 'order-2 lg:order-2' }
      : { text: 'order-1 lg:order-2', media: 'order-2 lg:order-1' };

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    input?.onSubmit?.(email);
  }

  return (
    <section className={`relative w-full bg-black text-white overflow-hidden ${className}`}>
      {/* pehme aurora aktsendiga */}
      <div
        className="pointer-events-none absolute -left-24 -top-24 h-[46rem] w-[46rem] rounded-full blur-3xl"
        style={{
          background: `radial-gradient(closest-side, ${hexToRgba(accent, 0.22)}, ${hexToRgba(
            accent,
            0.08
          )}, transparent)`,
        }}
      />

      <div className="relative mx-auto max-w-[1282px] px-6 md:px-10 py-16 lg:py-24 grid gap-10 lg:gap-16 lg:grid-cols-12 items-center">
        {/* TEXT */}
        <div className={`lg:col-span-6 ${containerOrder.text}`}>
          <h1
            className="text-5xl md:text-[64px] leading-[80px] font-medium bg-clip-text text-transparent select-none"
            style={{ backgroundImage: gradientTitle, fontFamily: 'var(--font-orbitron, Orbitron)' }}
          >
            {title}
          </h1>

          <p
            className="mt-6 text-[20px] leading-[40px] max-w-[589px]"
            style={{ color: '#CDCDDD', fontFamily: 'var(--font-inter, Inter)' }}
          >
            {description}
          </p>

          {bullets.length > 0 && (
            <div
              className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-4 text-[20px] leading-[24px]"
              style={{ color: '#CDCDDD', fontFamily: 'var(--font-inter, Inter)' }}
            >
              {bullets.map((b, i) => (
                <Bullet key={i} accent={accent}>
                  {b}
                </Bullet>
              ))}
            </div>
          )}

          {(input || cta) && (
            <form onSubmit={submit} className="mt-8 flex flex-wrap items-center gap-3">
              {input && (
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={input.placeholder ?? 'Enter Your Email'}
                  className="h-[50px] w-[367px] rounded-[24px] bg-transparent px-5 outline-none placeholder:text-[#D2D0D0]"
                  style={{
                    border: `1px solid ${accent}`,
                    color: '#FEFEFE',
                    fontFamily: 'var(--font-inter, Inter)',
                  }}
                />
              )}

              {cta &&
                (cta.href ? (
                  <a
                    href={cta.href}
                    className="grid place-items-center h-[39px] w-[135px] rounded-[22px]"
                    style={{
                      background: '#F0F0F0',
                      color: '#2C2C2C',
                      fontFamily: 'var(--font-orbitron, Orbitron)',
                      fontWeight: 500,
                      fontSize: 16,
                      lineHeight: '20px',
                    }}
                  >
                    {cta.label}
                  </a>
                ) : (
                  <button
                    type={input?.onSubmit ? 'submit' : 'button'}
                    onClick={cta.onClick}
                    className="h-[39px] w-[135px] rounded-[22px] text-center"
                    style={{
                      background: '#F0F0F0',
                      color: '#2C2C2C',
                      fontFamily: 'var(--font-orbitron, Orbitron)',
                      fontWeight: 500,
                      fontSize: 16,
                      lineHeight: '20px',
                    }}
                  >
                    {cta.label}
                  </button>
                ))}
            </form>
          )}
        </div>

        {/* MEDIA */}
        <div className={`lg:col-span-6 relative h-[340px] sm:h-[420px] md:h-[480px] ${containerOrder.media}`}>
          <Image
            src={image.src}
            alt={image.alt ?? `${title} preview`}
            fill
            priority={image.priority}
            className="object-contain drop-shadow-[0_10px_40px_rgba(0,0,0,0.6)]"
            sizes="(min-width:1024px) 50vw, 90vw"
          />
        </div>
      </div>
    </section>
  );
}

/* ── pisikomponendid ───────────────────────────────────────────── */

function Bullet({ children, accent }: { children: React.ReactNode; accent: string }) {
  return (
    <div className="flex items-center gap-3">
      <span className="grid place-items-center h-6 w-6 rounded-full border" style={{ borderColor: accent }}>
        <svg viewBox="0 0 20 20" className="h-4 w-4" aria-hidden="true">
          <path d="M5 10l3 3 7-7" fill="none" stroke={accent} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
      <span>{children}</span>
    </div>
  );
}

/* heks → rgba util aktsendi auroraks */
function hexToRgba(hex: string, alpha = 1) {
  const h = hex.replace('#', '');
  const full = h.length === 3 ? h.split('').map(x => x + x).join('') : h;
  const bigint = parseInt(full, 16);
  const r = (bigint >> 16) & 255;
  const g = (bigint >> 8) & 255;
  const b = bigint & 255;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}
