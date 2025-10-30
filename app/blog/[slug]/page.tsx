// app/blog/[slug]/page.tsx
import { groq } from "next-sanity";
import { sanityFetch } from "@/sanity/lib/fetch";
import { urlFor } from "@/sanity/lib/image";
import PostView from "@/components/blog/PostView";
import type { PortableTextBlock } from "@portabletext/types";
import type { SanityImageSource } from "@sanity/image-url/lib/types/types";

type Category = {
  title?: string;
  slug?: string;
};

type PostDTO = {
  title: string;
  publishedAt?: string;
  author?: { name?: string } | null;
  categories?: Category[];
  mainImage?: SanityImageSource | null;
  body?: PortableTextBlock[];
};

// ✅ Correct type for props (no Promise!)
type Props = {
  params: { slug: string };
};

// --- GROQ query ---
const postQuery = groq`
*[_type == "post" && slug.current == $slug][0]{
  title,
  publishedAt,
  author->{ name },
  categories[]->{ title, "slug": slug.current },
  mainImage{..., asset->},
  body
}
`;

// --- Page component ---
export default async function BlogPostPage({ params }: Props) {
  const post = await sanityFetch<PostDTO | null>({
    query: postQuery,
    params: { slug: params.slug },
    revalidate: 300,
  });

  if (!post) {
    return (
      <main className="min-h-[60vh] grid place-items-center text-white">
        Post not found.
      </main>
    );
  }

  const heroUrl =
    post.mainImage && typeof post.mainImage === "object"
      ? urlFor(post.mainImage as SanityImageSource)
          .width(1600)
          .height(900)
          .fit("crop")
          .url()
      : "/fallback.jpg";

  const categories =
    post.categories?.map((c) => ({
      title: c.title ?? c.slug ?? "general",
      slug: c.slug ?? "general",
    })) ?? [];

  return (
    <main className="min-h-screen bg-black">
      <PostView
        title={post.title}
        author={post.author?.name ?? "Unknown"}
        date={
          post.publishedAt
            ? new Date(post.publishedAt).toLocaleDateString("en-GB", {
                day: "2-digit",
                month: "short",
                year: "numeric",
              })
            : undefined
        }
        heroUrl={heroUrl}
        categories={categories}
        body={post.body ?? []}
      />
    </main>
  );
}
