import { groq } from "next-sanity";
import { sanityFetch } from "@/sanity/lib/fetch";
import { urlFor } from "@/sanity/lib/image";
import NewsFeed from "@/components/blog/NewsFeed";
import StudyCases from "@/components/blog/StudyCases";
import type { SanityImageSource } from "@sanity/image-url/lib/types/types";


type PostDTO = {
  _id: string
  title: string
  excerpt?: string
  publishedAt?: string
  slug: { current: string }
  mainImage?: SanityImageSource
  author?: { name?: string }
  categories?: Array<{ slug?: { current?: string } }>
}

type CategoryWithPosts = {
  _id: string;
  title: string;
  slug: { current: string };
  posts: PostDTO[];
};

// --- Queries ---
const heroQuery = groq`
*[_type == "post"] | order(publishedAt desc)[0]{
  _id, title, excerpt, publishedAt,
  slug, mainImage,
  author->{ name }
}
`;

const sideQuery = groq`
*[_type == "post"] | order(publishedAt desc)[1..3]{
  _id, title, excerpt, publishedAt,
  slug, mainImage,
  author->{ name }
}
`;

const categoriesQuery = groq`
*[_type == "category"] | order(title asc) {
  _id,
  title,
  slug,
  "posts": *[_type == "post" && references(^._id)] | order(publishedAt desc)[0..4]{
    _id,
    title,
    excerpt,
    publishedAt,
    slug,
    mainImage,
    author->{ name }
  }
}
`;


export const revalidate = 60;

export default async function BlogPage() {
  // ✅ fetch hero, side, and categories
  const [heroRaw, sideRaw, categoriesRaw] = await Promise.all([
    sanityFetch<PostDTO>({ query: heroQuery }),
    sanityFetch<PostDTO[]>({ query: sideQuery }),
    sanityFetch<CategoryWithPosts[]>({ query: categoriesQuery }),
  ]);

  const mapPost = (p: PostDTO) => ({
    slug: p.slug?.current ?? "",
    title: p.title,
    excerpt: p.excerpt ?? "",
    category: "general",
    date: p.publishedAt
      ? new Date(p.publishedAt).toLocaleDateString("en-GB")
      : "",
    author: p.author?.name ?? "Unknown",
    image: p.mainImage
      ? urlFor(p.mainImage as any).width(1200).height(800).fit("crop").url()
      : "/fallback.jpg",
  });

  const hero = heroRaw ? mapPost(heroRaw) : undefined;
  const side = (sideRaw ?? []).map(mapPost);

  // ✅ define categories variable properly
  const categories = (categoriesRaw ?? []).filter(
    (cat) => cat.posts && cat.posts.length > 0
  );

  return (
    <main className="min-h-screen bg-black text-white">
      <div className="mx-auto w-full max-w-[1200px] px-5 md:px-8">
        <NewsFeed hero={hero} side={side} />



        {/* ✅ now categories is defined */}
      {categories.map((cat) => (
  <div key={cat._id}>
    <StudyCases
      title={cat.title}
      data={cat.posts.map((post) => mapPost(post))}
    />
  </div>
))}



       
      </div>
    </main>
  );
}
