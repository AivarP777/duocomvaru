// app/[locale]/blog/[slug]/page.tsx
import { notFound } from 'next/navigation';
import { groq } from 'next-sanity';
import { sanityFetch } from '@/sanity/lib/fetch';
import { getLocale } from 'next-intl/server';
import { PortableText } from '@portabletext/react';
import { pickSlug, pickLocalized, type Lang } from '@/lib/i18n';

type Props = { params: { locale: string; slug: string } };
export const revalidate = 60;

const postQuery = groq`
*[_type == "post" && (
  slug.current == $slug ||
  slugEt.current == $slug
)][0]{
  _id,
  title, titleEt,
  excerpt, excerptEt,
  body, bodyEt,
  publishedAt,
  slug, slugEt,
  mainImage,
  author->{name}
}
`;

export default async function PostPage({ params }: Props) {
  const { slug } = params;
  const localeRaw = await getLocale();
  const locale: Lang = localeRaw === 'et' ? 'et' : 'en';

  const postRaw = await sanityFetch({ query: postQuery, params: { slug } });

  if (!postRaw) return notFound();

  // use helpers
  const title = pickLocalized(postRaw, 'title', locale) ?? '';
  const body = pickLocalized(postRaw, 'body', locale) ?? [];
  const excerpt = pickLocalized(postRaw, 'excerpt', locale) ?? '';
  const slugResolved = pickSlug(postRaw, locale);

  return (
    <article className="prose prose-invert mx-auto px-6 md:px-8">
      <h1>{title}</h1>
      <p className="text-sm text-gray-400">{excerpt}</p>
      <PortableText value={body} />
    </article>
  );
}
