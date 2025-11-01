// app/category/[slug]/page.tsx
import { groq } from 'next-sanity';
import { sanityFetch } from '@/sanity/lib/fetch';
import { urlFor } from '@/sanity/lib/image';
import StudyCases from '@/components/blog/StudyCases';
import type { SanityImageSource } from '@sanity/image-url/lib/types/types';
import type { Metadata } from 'next';

export const revalidate = 60;

/* Types */
interface Post {
  _id: string;
  title: string;
  excerpt?: string;
  publishedAt?: string;
  slug: { current: string };
  mainImage?: SanityImageSource | null;
  author?: { name?: string };
  categories?: { title?: string; slug?: string }[];
}

/* GROQ */
const categoryPostsQuery = groq`
*[_type == "post" && references(*[_type == "category" && slug.current == $slug]._id)]
| order(publishedAt desc) {
  _id, title, excerpt, publishedAt, slug, mainImage, author->{ name },
  categories[]->{ title, "slug": slug.current }
}
`;

const allCategorySlugsQuery = groq`
*[_type == "category" && defined(slug.current)][].slug.current
`;

/* Guard: extract { params: { slug: string } } without using `any` */
function hasSlug(x: unknown): x is { params: { slug: string } } {
  if (!x || typeof x !== 'object') return false;
  const r = x as Record<string, unknown>;
  const p = r.params;
  if (!p || typeof p !== 'object') return false;
  return typeof (p as Record<string, unknown>).slug === 'string';
}

/* Page (server component) */
export default async function CategoryPage(props: unknown) {
  if (!hasSlug(props)) {
    return (
      <main className="min-h-[60vh] grid place-items-center text-white">
        Invalid route params.
      </main>
    );
  }

  const { slug } = props.params;

  const posts = await sanityFetch<Post[]>({
    query: categoryPostsQuery,
    params: { slug },
    revalidate: 300,
  });

  if (!posts || posts.length === 0) {
    return (
      <main className="min-h-[60vh] grid place-items-center text-white">
        No posts found in this category.
      </main>
    );
  }

  const mappedPosts = posts.map((p) => ({
    slug: p.slug.current,
    title: p.title,
    excerpt: p.excerpt ?? '',
    category: p.categories?.[0]?.slug ?? 'general',
    date: p.publishedAt
      ? new Date(p.publishedAt).toLocaleDateString('en-GB', {
          day: '2-digit',
          month: 'short',
          year: 'numeric',
        })
      : '',
    author: p.author?.name ?? 'Unknown',
    image: p.mainImage
      ? urlFor(p.mainImage).width(1200).height(800).fit('crop').url()
      : '/fallback.jpg',
  }));

  return (
    <main className="min-h-screen bg-black text-white">
      <div className="mx-auto max-w-[1200px] px-5 md:px-8 py-10">
        <h1 className="text-3xl font-bold mb-8 capitalize">
          Category: {slug}
        </h1>
        <StudyCases data={mappedPosts} />
      </div>
    </main>
  );
}

/* Optional SSG helpers (safe with server component) */
export async function generateStaticParams() {
  const slugs = await sanityFetch<string[]>({
    query: allCategorySlugsQuery,
    revalidate: 300,
  });
  return (slugs ?? []).map((slug) => ({ slug }));
}

export async function generateMetadata(props: unknown): Promise<Metadata> {
  if (!hasSlug(props)) return { title: 'Not found – Category' };
  const { slug } = props.params;
  return {
    title: `${slug} – Blog`,
    description: `Posts in ${slug}`,
  };
}
