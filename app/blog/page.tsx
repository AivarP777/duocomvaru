// app/blog/page.tsx  (SERVER COMPONENT)
import type { Metadata } from 'next';
import { groq } from 'next-sanity';
import { sanityFetch } from '@/sanity/lib/fetch';
import { urlFor } from '@/sanity/lib/image';
import type { SanityImageSource } from '@sanity/image-url/lib/types/types';

import NewsFeed from '@/components/blog/NewsFeed';
import StudyCases from '@/components/blog/StudyCases';

export const revalidate = 60;

// -------- Types --------
type PostDTO = {
  _id: string;
  title: string;
  excerpt?: string;
  publishedAt?: string;
  slug: { current: string };
  mainImage?: SanityImageSource;
  author?: { name?: string };
};

type CategoryWithPosts = {
  _id: string;
  title: string;
  slug: { current: string };
  posts: PostDTO[];
};

// -------- GROQ (draftid välja) --------
const heroQuery = groq`
*[_type=="post" && !(_id in path("drafts.**"))] 
| order(publishedAt desc)[0]{
  _id, title, excerpt, publishedAt, slug, mainImage, author->{name}
}
`;

const sideQuery = groq`
*[_type=="post" && !(_id in path("drafts.**"))] 
| order(publishedAt desc)[1..3]{
  _id, title, excerpt, publishedAt, slug, mainImage, author->{name}
}
`;

const categoriesQuery = groq`
*[_type=="category"] | order(title asc){
  _id, title, slug,
  "posts": *[_type=="post" && !(_id in path("drafts.**")) && references(^._id)]
           | order(publishedAt desc)[0..4]{
    _id, title, excerpt, publishedAt, slug, mainImage, author->{name}
  }
}
`;

// -------- Metadata (dünaamiline OG pilt hero põhjal) --------
export async function generateMetadata(): Promise<Metadata> {
  const hero = await sanityFetch<PostDTO>({ query: heroQuery });

  const title = 'Blog | DuoCom';
  const description =
    'Latest articles and study cases about web, e-commerce and MVP development. / Uudised ja juhtumiuuringud veebist, e-poest ja MVP arendusest.';

  const ogImage =
    hero?.mainImage
      ? urlFor(hero.mainImage).width(1200).height(630).fit('crop').url()
      : 'https://duocom.ee/backgrounds/blog-og.png';

  return {
    title,
    description,
    keywords: [
      // EN
      'web development blog','next.js tips','headless cms','ecommerce development','mvp development',
      // ET
      'veebiarendus blogi','Next.js nõuanded','headless CMS','e-pood arendus','MVP arendus',
    ],
    alternates: { canonical: 'https://duocom.ee/blog' },
    openGraph: {
      title,
      description,
      url: 'https://duocom.ee/blog',
      siteName: 'DuoCom',
      type: 'website',
      images: [{ url: ogImage, width: 1200, height: 630, alt: 'DuoCom Blog' }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImage],
      creator: '@duocomdev',
    },
    robots: { index: true, follow: true },
  };
}

// -------- Page --------
export default async function BlogPage() {
  const [heroRaw, sideRaw, categoriesRaw] = await Promise.all([
    sanityFetch<PostDTO>({ query: heroQuery }),
    sanityFetch<PostDTO[]>({ query: sideQuery }),
    sanityFetch<CategoryWithPosts[]>({ query: categoriesQuery }),
  ]);

  const mapPost = (p: PostDTO) => ({
    slug: p.slug?.current ?? '',
    title: p.title,
    excerpt: p.excerpt ?? '',
    category: 'general',
    date: p.publishedAt ? new Date(p.publishedAt).toLocaleDateString('en-GB') : '',
    author: p.author?.name ?? 'Unknown',
    image: p.mainImage
      ? urlFor(p.mainImage).width(1200).height(800).fit('crop').url()
      : '/fallback.jpg',
  });

  const hero = heroRaw ? mapPost(heroRaw) : undefined;
  const side = (sideRaw ?? []).map(mapPost);
  const categories = (categoriesRaw ?? []).filter((c) => c.posts?.length);

  return (
    <main className="min-h-screen bg-black text-white">
      <div className="mx-auto w-full max-w-[1200px] px-5 md:px-8">
        <NewsFeed hero={hero} side={side} />

        {categories.map((cat) => (
          <div key={cat._id} className="mt-12 md:mt-16">
            <StudyCases title={cat.title} data={cat.posts.map(mapPost)} />
          </div>
        ))}
      </div>
    </main>
  );
}
