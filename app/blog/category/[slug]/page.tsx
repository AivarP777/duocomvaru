import { groq } from "next-sanity";
import { sanityFetch } from "@/sanity/lib/fetch";
import { urlFor } from "@/sanity/lib/image";
import Link from "next/link";
import Image from "next/image";

type Post = {
  _id: string;
  title: string;
  slug: string;
  excerpt?: string;
  image?: string;
  author?: string;
  date?: string;
  category?: string;
};

// GROQ query to fetch all posts in the category
const categoryPostsQuery = groq`
*[_type == "post" && count((categories[]->slug.current)[@ == $slug]) > 0]
| order(publishedAt desc) {
  _id,
  title,
  slug,
  excerpt,
  publishedAt,
  mainImage,
  author->{ name },
  categories[]->{ title, "slug": slug.current }
}
`;

export const revalidate = 60;

export default async function CategoryPage({ params }: { params: { slug: string } }) {
  const { slug } = params;
  const posts = await sanityFetch<any[]>({
    query: categoryPostsQuery,
    params: { slug },
    revalidate,
  });

  if (!posts?.length)
    return (
      <main className="min-h-[60vh] grid place-items-center text-white bg-black">
        <div className="text-center">
          <h1 className="text-3xl font-bold">No posts found in this category</h1>
          <p className="opacity-70 mt-2">Check back later for new updates.</p>
        </div>
      </main>
    );

  const mapPost = (p: any): Post => ({
    _id: p._id,
    title: p.title,
    slug: p.slug?.current ?? "",
    excerpt: p.excerpt ?? "",
    author: p.author?.name ?? "Unknown",
    category: p.categories?.[0]?.title ?? "General",
    date: p.publishedAt
      ? new Date(p.publishedAt).toLocaleDateString("en-GB")
      : undefined,
    image: p.mainImage ? urlFor(p.mainImage).width(800).height(600).fit("crop").url() : "/fallback.jpg",
  });

  const mapped = posts.map(mapPost);

  return (
    <main className="min-h-screen bg-black text-white">
      <div className="mx-auto w-full max-w-[1200px] px-5 md:px-8 py-10">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-8 capitalize">
          {mapped[0]?.category || slug.replace(/-/g, " ")}
        </h1>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {mapped.map((p) => (
            <Link
              key={p._id}
              href={`/blog/${p.slug}`}
              className="group rounded-2xl overflow-hidden border border-white/10 hover:border-white/30 transition-all"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={p.image || "/fallback.jpg"}
                  alt={p.title}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              </div>

              <div className="p-5">
                <div className="text-sm text-zinc-400">
                  {p.date} • {p.author}
                </div>
                <h2 className="mt-2 text-xl font-bold group-hover:text-white/80 transition">
                  {p.title}
                </h2>
                {p.excerpt && (
                  <p className="mt-1 text-zinc-400 line-clamp-3">{p.excerpt}</p>
                )}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
