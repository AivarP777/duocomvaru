// app/blog/[slug]/page.tsx
import { groq } from "next-sanity";
import type { Metadata } from "next";
import { sanityFetch } from "@/sanity/lib/fetch";
import { urlFor } from "@/sanity/lib/image";
import PostView from "@/components/blog/PostView";
import type { PortableTextBlock } from "@portabletext/types";
import type { SanityImageSource } from "@sanity/image-url/lib/types/types";
import { getLocale } from "next-intl/server";
import { headers } from "next/headers";

export const revalidate = 60;

/* Types */
type Lang = "en" | "et";

type Category = { title?: string; slug?: string };
type PostDTO = {
  _id: string;
  title?: string;
  titleEt?: string;
  publishedAt?: string;
  author?: { name?: string } | null;
  categories?: Category[];
  mainImage?: SanityImageSource | null;
  body?: PortableTextBlock[];
  bodyEt?: PortableTextBlock[];
  slug?: { current?: string };
  slugEt?: { current?: string };
};

/* Queries */
/* note: match either slug.current OR slugEt.current */
const postBySlugQuery = groq`
*[_type == "post" && (slug.current == $slug || slugEt.current == $slug)][0]{
  _id,
  title, titleEt,
  publishedAt,
  author->{ name },
  categories[]->{ title, "slug": slug.current },
  mainImage{..., asset->},
  body, bodyEt,
  slug, slugEt
}
`;

/* collect both types of slugs for SSG generation */
const allSlugsQuery = groq`
*[_type == "post"]{
  "en": slug.current,
  "et": slugEt.current
}
`;

/* Type guard to extract slug without using `any` */
function hasSlug(x: unknown): x is { params: { slug: string } } {
  if (!x || typeof x !== "object") return false;
  const rec = x as Record<string, unknown>;
  const p = rec["params"];
  if (!p || typeof p !== "object") return false;
  const pr = p as Record<string, unknown>;
  return typeof pr["slug"] === "string";
}

/* Helper to pick localized field with fallback */
function pickLocalized(obj: Record<string, any>, base: string, locale: Lang) {
  if (locale === "et") {
    const maybe = obj[`${base}Et`];
    if (maybe !== undefined && maybe !== null && String(maybe).trim() !== "") return maybe;
  }
  return obj[base];
}

/* Page — accept `unknown`, narrow with guard */
export default async function BlogPostPage(props: unknown) {
  if (!hasSlug(props)) {
    return (
      <main className="min-h-[60vh] grid place-items-center text-white">
        Invalid route params.
      </main>
    );
  }

  const { slug } = props.params;

  // Determine user locale via next-intl; fallback to Accept-Language if needed
  const localeRaw = await getLocale(); // returns string like "en" or "et"
  let locale: Lang = localeRaw === "et" ? "et" : "en";

  // If getLocale isn't available or you want to prefer the slug-matched locale,
  // we'll resolve which slug matched after fetching the post.
  const post = await sanityFetch<PostDTO | null>({
    query: postBySlugQuery,
    params: { slug },
    revalidate: 300,
  });

  if (!post) {
    return (
      <main className="min-h-[60vh] grid place-items-center text-white">
        Post not found.
      </main>
    );
  }

  // Determine which slug matched the route — if slug matches slugEt, prefer 'et' for canonical
  const matchedLocale: Lang =
    post.slugEt?.current === slug ? "et" : post.slug?.current === slug ? "en" : locale;

  // Use the resolved locale to pick correct fields (but still fallback if missing)
  const title = pickLocalized(post as any, "title", locale);
  const body = pickLocalized(post as any, "body", locale);
  const displayDate = post.publishedAt
    ? new Date(post.publishedAt).toLocaleDateString(locale === "et" ? "et-EE" : "en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      })
    : undefined;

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
        title={title ?? ""}
        author={post.author?.name ?? ""}
        date={displayDate}
        heroUrl={heroUrl}
        categories={categories}
        body={body ?? []}
      />
    </main>
  );
}

/* SSG helpers */
export async function generateStaticParams() {
  // get all slugs (both en and et)
  const rows = await sanityFetch<Array<{ en?: string; et?: string }>>({
    query: allSlugsQuery,
    revalidate: 300,
  });

  const seen = new Set<string>();
  const params: Array<{ slug: string }> = [];

  (rows ?? []).forEach((r) => {
    if (r.en && typeof r.en === "string" && r.en.trim()) {
      if (!seen.has(r.en)) {
        seen.add(r.en);
        params.push({ slug: r.en });
      }
    }
    if (r.et && typeof r.et === "string" && r.et.trim()) {
      if (!seen.has(r.et)) {
        seen.add(r.et);
        params.push({ slug: r.et });
      }
    }
  });

  return params;
}

export async function generateMetadata(props: unknown): Promise<Metadata> {
  if (!hasSlug(props)) return { title: "Not found – Blog" };
  const { slug } = props.params;

  // fetch post same as page
  const post = await sanityFetch<PostDTO | null>({
    query: postBySlugQuery,
    params: { slug },
    revalidate: 300,
  });

  if (!post) return { title: "Not found – Blog" };

  // locale for metadata — prefer slug-matched locale, fallback to getLocale()
  const slugMatchedLocale: Lang =
    post.slugEt?.current === slug ? "et" : post.slug?.current === slug ? "en" : "en";

  const localeRaw = await getLocale();
  const locale: Lang = localeRaw === "et" ? "et" : "en";

  const useLocaleForMeta = slugMatchedLocale ?? locale;

  const title = pickLocalized(post as any, "title", useLocaleForMeta) ?? "Blog";
  const descriptionText = post.body && post.body.length ? undefined : title;
  const ogImage = post.mainImage
    ? urlFor(post.mainImage).width(1200).height(630).fit("crop").url()
    : undefined;

  // build canonical/og url base — if you're using locale path segments (/et/...), adapt accordingly.
  // Here I assume default EN path is /blog/[slug] and ET is /blog/[slug] (if you don't use /et/ prefix).
  // If you DO use /et/ prefix, change below to `https://duocom.ee/et/blog/${slug}`
  const baseUrl =
    useLocaleForMeta === "et" ? `https://duocom.ee/et/blog/${slug}` : `https://duocom.ee/blog/${slug}`;

  return {
    title,
    description: descriptionText,
    openGraph: {
      title,
      description: descriptionText,
      images: ogImage ? [{ url: ogImage }] : undefined,
      url: baseUrl,
    },
  };
}
