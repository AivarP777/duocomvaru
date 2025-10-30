// app/blog/[slug]/page.tsx
import { groq } from "next-sanity";
import type { Metadata } from "next";
import { sanityFetch } from "@/sanity/lib/fetch";
import { urlFor } from "@/sanity/lib/image";
import PostView from "@/components/blog/PostView";
import type { PortableTextBlock } from "@portabletext/types";
import type { SanityImageSource } from "@sanity/image-url/lib/types/types";

export const revalidate = 60;

/* Types */
type Category = { title?: string; slug?: string };
type PostDTO = {
  _id: string;
  title: string;
  publishedAt?: string;
  author?: { name?: string } | null;
  categories?: Category[];
  mainImage?: SanityImageSource | null;
  body?: PortableTextBlock[];
  slug?: { current?: string };
};

/* Queries */
const postBySlugQuery = groq`
*[_type == "post" && slug.current == $slug][0]{
  _id,
  title,
  publishedAt,
  author->{ name },
  categories[]->{ title, "slug": slug.current },
  mainImage{..., asset->},
  body,
  slug
}
`;

const allSlugsQuery = groq`
*[_type == "post" && defined(slug.current)][].slug.current
`;

/* Page — accept any to bypass the bogus global PageProps constraint */
export default async function BlogPostPage(props: any) {
  const { params } = props as { params: { slug: string } };

  const post = await sanityFetch<PostDTO | null>({
    query: postBySlugQuery,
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

  const heroUrl = post.mainImage
    ? urlFor(post.mainImage).width(1600).height(900).fit("crop").url()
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

/* SSG helpers */
export async function generateStaticParams() {
  const slugs = await sanityFetch<string[]>({ query: allSlugsQuery, revalidate: 300 });
  return (slugs ?? []).map((slug) => ({ slug }));
}

export async function generateMetadata(
  props: any
): Promise<Metadata> {
  const { params } = props as { params: { slug: string } };

  const post = await sanityFetch<PostDTO | null>({
    query: postBySlugQuery,
    params: { slug: params.slug },
    revalidate: 300,
  });

  if (!post) return { title: "Not found – Blog" };

  const ogImage = post.mainImage
    ? urlFor(post.mainImage).width(1200).height(630).fit("crop").url()
    : undefined;

  return {
    title: post.title,
    description: post.body && post.body.length ? undefined : post.title,
    openGraph: {
      title: post.title,
      description: post.body && post.body.length ? undefined : post.title,
      images: ogImage ? [{ url: ogImage }] : undefined,
    },
  };
}
