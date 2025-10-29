"use client";

import Image from "next/image";
import Link from "next/link";

type PostCardProps = {
  slug: string;
  title: string;
  excerpt: string;
  image: string;
  author: string;
  date: string;
  category?: string;
};

export default function PostCard({
  slug,
  title,
  excerpt,
  image,
  author,
  date,
  category,
}: PostCardProps) {
  return (
    <Link
      href={`/blog/${slug}`}
      className="group flex min-w-[280px] flex-col overflow-hidden rounded-2xl bg-zinc-900 shadow-md transition hover:scale-[1.02] hover:shadow-lg"
    >
      <div className="relative h-48 w-full">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover transition group-hover:brightness-110"
        />
      </div>

      <div className="flex flex-col gap-2 p-4">
        <h3 className="text-lg font-semibold group-hover:text-blue-400 transition">
          {title}
        </h3>

        <p className="line-clamp-2 text-sm text-gray-400">{excerpt}</p>

        <div className="mt-3 flex justify-between text-xs text-gray-500">
          <span>{author}</span>
          <span>{date}</span>
        </div>

        {category && (
          <span className="mt-1 inline-block w-fit rounded-full bg-blue-500/20 px-3 py-1 text-[11px] uppercase tracking-wider text-blue-300">
            {category}
          </span>
        )}
      </div>
    </Link>
  );
}
