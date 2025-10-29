// app/blog/[slug]/page.tsx
import { groq } from "next-sanity";
import { sanityFetch } from "@/sanity/lib/fetch";
import { urlFor } from "@/sanity/lib/image";
import PostView from "@/components/blog/PostView";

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

export default async function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = await sanityFetch<any>({ query: postQuery, params: { slug: params.slug }, revalidate: 300 });
  if (!post) return <main className="min-h-[60vh] grid place-items-center text-white">Post not found.</main>;

  const heroUrl = post.mainImage
    ? urlFor(post.mainImage).width(1600).height(900).fit("crop").url()
    : "/fallback.jpg";

  return (
    <main className="min-h-screen bg-black">
      <PostView
        title={post.title}
        author={post.author?.name}
        date={post.publishedAt ? new Date(post.publishedAt).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }) : undefined}
        heroUrl={heroUrl}
        categories={(post.categories ?? []).map((c: any) => ({ title: c.title ?? c.slug, slug: c.slug }))}
        body={post.body}
      />
    </main>
  );
}
