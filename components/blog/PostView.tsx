// components/blog/PostView.tsx
import Image from "next/image";
import Link from "next/link";
import { PortableText, type PortableTextComponents } from "@portabletext/react";
import type { PortableTextBlock } from '@portabletext/types' // ✅ add this


type Category = { title: string; slug: string };
export type PostViewProps = {
  title: string;
  heroUrl: string;            // final URL (build with urlFor() before passing)
  author?: string;
  date?: string;              // already formatted like "30/10/2025"
  categories?: Category[];
  body: PortableTextBlock[];             // Portable Text value
};

export default function PostView({
  title,
  heroUrl,
  author = "Unknown",
  date,
  categories = [],
  body,
}: PostViewProps) {
  return (
    <article className="mx-auto w-full max-w-[1000px] px-5 md:px-8 py-10 text-white">
      {/* Hero */}
      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-white/10">
        <Image src={heroUrl} alt={title} fill className="object-cover" priority />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
      </div>

      {/* Header */}
      <header className="mt-6">
        <div className="flex flex-wrap items-center gap-3 text-sm text-zinc-300">
          {categories.map((c) => (
            <Link
              key={c.slug}
              href={`/blog/category/${c.slug}`}
              className="rounded-full border border-white/15 px-3 py-1 hover:border-white/40"
            >
              {c.title}
            </Link>
          ))}
          {date && <span className="opacity-70">• {date}</span>}
          {author && <span className="opacity-90">• by {author}</span>}
        </div>

        <h1 className="mt-3 text-3xl md:text-5xl font-extrabold tracking-tight">{title}</h1>
      </header>

      {/* Body */}
      <section className="prose prose-invert prose-zinc max-w-none mt-8">
        <PortableText value={body} components={ptComponents} />
      </section>

      {/* Footer: share */}
      <footer className="mt-10 border-t border-white/10 pt-6">
        <div className="text-sm text-zinc-300">Share</div>
        <div className="mt-3 flex flex-wrap gap-3">
          <ShareLink platform="X" href={buildShare("x")} />
          <ShareLink platform="LinkedIn" href={buildShare("linkedin")} />
          <ShareLink platform="Facebook" href={buildShare("facebook")} />
        </div>
      </footer>
    </article>
  );
}

/* -------- Portable Text components -------- */
const ptComponents: PortableTextComponents = {
  types: {
    image: ({ value }) => {
      // value.asset/_ref comes from Sanity; we expect page code to send prebuilt URLs.
      // If you pass raw Sanity images into PostView, swap this to use your urlFor().
      const src: string | undefined = value?.url || value?.src;
      if (!src) return null;
      return (
        <figure className="my-6 overflow-hidden rounded-xl border border-white/10">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} alt={value?.alt || ""} className="w-full h-auto" />
          {value?.caption && (
            <figcaption className="text-sm opacity-70 px-3 py-2">{value.caption}</figcaption>
          )}
        </figure>
      );
    },
    codeBlock: ({ value }) => (
      <pre className="my-6 overflow-x-auto rounded-lg border border-white/10 bg-black/50 p-4 text-sm leading-6">
        <code>{value?.code}</code>
      </pre>
    ),
  },
  block: {
    h2: ({ children }) => <h2 className="mt-10 text-2xl md:text-3xl font-bold">{children}</h2>,
    h3: ({ children }) => <h3 className="mt-8 text-xl md:text-2xl font-semibold">{children}</h3>,
    blockquote: ({ children }) => (
      <blockquote className="border-l-4 border-white/20 pl-4 italic opacity-90">{children}</blockquote>
    ),
  },
  marks: {
    link: ({ children, value }) => {
      const href = value?.href || "#";
      const external = /^https?:\/\//.test(href);
      return (
        <a
          href={href}
          target={external ? "_blank" : undefined}
          rel={external ? "noopener noreferrer" : undefined}
          className="underline decoration-white/30 underline-offset-4 hover:decoration-white"
        >
          {children}
        </a>
      );
    },
  },
  list: {
    bullet: ({ children }) => <ul className="list-disc pl-6">{children}</ul>,
    number: ({ children }) => <ol className="list-decimal pl-6">{children}</ol>,
  },
};

/* -------- Share helpers (no client hooks needed) -------- */
function buildShare(type: "x" | "linkedin" | "facebook") {
  if (typeof window === "undefined") return "#";
  const url = encodeURIComponent(window.location.href);
  const text = encodeURIComponent(document.title);
  switch (type) {
    case "x":
      return `https://twitter.com/intent/tweet?url=${url}&text=${text}`;
    case "linkedin":
      return `https://www.linkedin.com/shareArticle?mini=true&url=${url}&title=${text}`;
    case "facebook":
      return `https://www.facebook.com/sharer/sharer.php?u=${url}`;
  }
}

function ShareLink({ platform, href }: { platform: string; href: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="rounded-full border border-white/15 px-4 py-2 text-sm hover:border-white/40"
    >
      {platform}
    </a>
  );
}
