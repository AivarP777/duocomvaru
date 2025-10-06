'use client';

import React, { useEffect, useRef, useState } from 'react';

type Props = {
  children: React.ReactNode;
  className?: string;
  /** Lisa sisemine külgpadi (vaikimisi true). Pane avalehel pad={false}, et vasak serv joonduks pealkirjaga. */
  pad?: boolean;
  /** Vahe kaartide vahel (Tailwind klass). */
  gapClass?: string; // nt "gap-6"
};

export default function HorizontalSlider({
  children,
  className = '',
  pad = true,
  gapClass = 'gap-6',
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const updateEdgeState = () => {
    const el = ref.current;
    if (!el) return;
    const { scrollLeft, scrollWidth, clientWidth } = el;
    setAtStart(scrollLeft <= 1);
    setAtEnd(scrollLeft + clientWidth >= scrollWidth - 1);
  };

  useEffect(() => {
    updateEdgeState();
    const el = ref.current;
    if (!el) return;
    const onScroll = () => updateEdgeState();
    el.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', updateEdgeState);
    return () => {
      el.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', updateEdgeState);
    };
  }, []);

  const step = (dir: number) => {
    const el = ref.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.9, behavior: 'smooth' });
  };

  return (
    <div className={`relative ${className}`}>
      {/* Rida ise */}
      <div
        ref={ref}
        className={[
          'flex',
          gapClass,
          'overflow-x-auto scroll-smooth snap-x snap-mandatory pb-2',
          pad ? 'px-5 md:px-8' : '',
          '[-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden',
        ].join(' ')}
      >
        {React.Children.map(children, (child) => (
          <div className="shrink-0 snap-start">{child}</div>
        ))}
      </div>

      {/* Äärefade – ei blokeeri klikke */}
      <div
        aria-hidden
        className={[
          'pointer-events-none absolute inset-y-0 left-0 w-10',
          'bg-gradient-to-r from-black to-transparent',
          pad ? 'ml-0' : '',
        ].join(' ')}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-black to-transparent"
      />

     {/* Prev */}
<button
  aria-label="Previous"
  onClick={() => !atStart && step(-1)}
  aria-disabled={atStart}
  tabIndex={atStart ? -1 : 0}
  className={[
    'absolute left-1 top-1/2 -translate-y-1/2',
    'text-white',
    'rounded-full border border-white/20 bg-black/40 backdrop-blur',
    'w-9 h-9 grid place-items-center hover:bg-black/60 transition',
    atStart ? 'opacity-40 cursor-default' : 'cursor-pointer',
  ].join(' ')}
>
  ‹
</button>

{/* Next */}
<button
  aria-label="Next"
  onClick={() => !atEnd && step(1)}
  aria-disabled={atEnd}
  tabIndex={atEnd ? -1 : 0}
  className={[
    'absolute right-1 top-1/2 -translate-y-1/2',
    'text-white',
    'rounded-full border border-white/20 bg-black/40 backdrop-blur',
    'w-9 h-9 grid place-items-center hover:bg-black/60 transition',
    atEnd ? 'opacity-40 cursor-default' : 'cursor-pointer',
  ].join(' ')}
>
  ›
</button>
    </div>
  );
}
