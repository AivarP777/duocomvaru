// app/[locale]/blog/page.tsx
import type { Metadata } from 'next';
import { groq } from 'next-sanity';
import { sanityFetch } from '@/sanity/lib/fetch';
import { getLocale } from 'next-intl/server';
import NewsFeed from '@/components/blog/NewsFeed';
import StudyCases from '@/components/blog/StudyCases';
import { pickLocalized, mapPostFactory, normalizeLang, type Lang } from '@/lib/i18n';

export const revalidate = 60;

// GROQ
const heroQuery = groq`
*[_type=="post" && !(_id in path("drafts.**"))] 
| order(publishedAt desc)[0]{
  _id, title, titleEt, excerpt, excerptEt, publishedAt, slug, slugEt, mainImage, author->{name}
}
`;

const sideQuery = groq`
*[_type=="post" && !(_id in path("drafts.**"))] 
| order(publishedAt desc)[1..3]{
  _id, title, titleEt, excerpt, excerptEt, publishedAt, slug, slugEt, mainImage, author->{name}
}
`;

const categoriesQuery = groq`
*[_type=="category"] | order(title asc){
  _id, title, titleEt, slug,
  "posts": *[_type=="post" && !(_id in path("drafts.**")) && references(^._id)]
           | order(publishedAt desc)[0..4]{
    _id, title, titleEt, excerpt, excerptEt, publishedAt, slug, slugEt, mainImage, author->{name}
  }
}
`;

type LangType = Lang;

export async function generateMetadata(): Promise<Metadata> {
  const localeRaw = await getLocale();
  const locale = normalizeLang(localeRaw) as LangType;

  // fetch hero for OG (may be undefined)
  const hero = await sanityFetch({ query: heroQuery });

  const title = locale === 'et' ? 'Blogi | DuoCom' : 'Blog | DuoCom';
  const description =
    locale === 'et'
      ? 'Uudised ja juhtumiuuringud veebist, e-poest ja MVP arendusest.'
      : 'Latest articles and study cases about web, e-commerce and MVP development.';

  // OG image — kui hero ja hero.mainImage on olemas, püüa asset url; muidu fallback
  const ogImageUrl =
    hero?.mainImage?.asset?.url ?? 'https://duocom.ee/backgrounds/blog-og.png';

  return {
    title,
    description,
    alternates: { canonical: locale === 'et' ? 'https://duocom.ee/et/blog' : 'https://duocom.ee/blog' },
    openGraph: {
      title,
      description,
      url: locale === 'et' ? 'https://duocom.ee/et/blog' : 'https://duocom.ee/blog',
      siteName: 'DuoCom',
      type: 'website',
      images: [{ url: ogImageUrl, width: 1200, height: 630, alt: 'DuoCom Blog' }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImageUrl],
      creator: '@duocomdev',
    },
    robots: { index: true, follow: true },
  };
}

export default async function BlogPage() {
  const localeRaw = await getLocale();
  const locale = normalizeLang(localeRaw) as LangType;

  const [heroRaw, sideRaw, categoriesRaw] = await Promise.all([
    sanityFetch({ query: heroQuery }),
    sanityFetch({ query: sideQuery }),
    sanityFetch({ query: categoriesQuery }),
  ]);

  const mapPost = mapPostFactory(locale);

  const hero = heroRaw ? mapPost(heroRaw) : undefined;
  const side = (sideRaw ?? []).map(mapPost);
  const categories = (categoriesRaw ?? [])
    .filter((c: any) => (c.posts ?? []).length)
    .map((cat: any) => ({
      _id: cat._id,
      title: pickLocalized(cat, 'title', locale) ?? cat.title,
      slug: cat.slug,
      posts: (cat.posts ?? []).map(mapPost),
    }));

  return (
    <main className="min-h-screen bg-black text-white">
      <div className="mx-auto w-full max-w-[1200px] px-5 md:px-8">
        <NewsFeed hero={hero} side={side} />

        {categories.map((cat: any) => (
          <div key={cat._id} className="mt-12 md:mt-16">
            <StudyCases title={cat.title} data={cat.posts} />
          </div>
        ))}
      </div>
    </main>
  );
}
