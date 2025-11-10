// app/about/page.tsx
import type { Metadata } from "next";
import About from "@/components/about/About";
import StudyCases from "@/components/blog/StudyCases";

import { groq } from "next-sanity";
import { sanityFetch } from "@/sanity/lib/fetch";
import { urlFor } from "@/sanity/lib/image";
import type { SanityImageSource } from "@sanity/image-url/lib/types/types";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "About Us | DuoCom",
  description:
    "Meet the DuoCom team — full-stack developers and designers creating fast, scalable, and beautiful web experiences.",
  keywords: [
    // EN
    "about DuoCom",
    "DuoCom team",
    "full stack development",
    "UI UX design",
    // ET
    "DuoCom meeskond",
    "meist",
    "täisteenuse arendus",
    "veebiarendus tiim",
  ],
  openGraph: {
    title: "About Us | DuoCom",
    description:
      "Full-stack development & UI/UX design. Learn more about the people behind DuoCom.",
    url: "https://duocom.ee/about",
    siteName: "DuoCom",
    type: "website",
    images: [
      {
        url: "https://duocom.ee/backgrounds/duocomabout-og.jpg",
        width: 1200,
        height: 630,
        alt: "About DuoCom",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Us | DuoCom",
    description:
      "Full-stack development & UI/UX design. Learn more about the people behind DuoCom.",
    images: ["https://duocom.ee/backgrounds/duocomabout-og.jpg"],
    creator: "@duocomdev",
  },
  robots: { index: true, follow: true },
  alternates: { canonical: "https://duocom.ee/about" },
};

// --- sama DTO + query + map mis avalehel --- //
type PostDTO = {
  _id: string;
  title: string;
  excerpt?: string;
  publishedAt?: string;
  slug: { current: string };
  mainImage?: SanityImageSource;
  author?: { name?: string };
};

// 5 viimast postitust (uuemad esimesena), draftid välja
const latestPostsQuery = groq`
*[_type == "post" && !(_id in path("drafts.**"))]
| order(publishedAt desc)[0..4]{
  _id, title, excerpt, publishedAt, slug, mainImage, author->{ name }
}
`;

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
    ? urlFor(p.mainImage).width(1200).height(800).fit("crop").url()
    : "/fallback.jpg",
});

// NB! Muudame AboutPage async-iks, et saaks Sanityst fetchida
export default async function AboutPage() {
  const latest = await sanityFetch<PostDTO[]>({ query: latestPostsQuery });
  const blockData = (latest ?? []).map(mapPost);

  return (
    <main
      className="min-h-screen bg-cover bg-center bg-no-repeat text-white"
      style={{
        backgroundImage: "url('/backgrounds/design2.jpg')",
        backgroundPosition: "-0px -0px",
        backgroundColor: "#000",
      }}
    >
      <div className="bg-black/57 min-h-screen">
        <About />
        <div className="mx-auto w-full max-w-[1200px] px-5 md:px-8">
          {blockData.length > 0 && (
            <StudyCases title="Latest posts" data={blockData} />
          )}
        </div>
      </div>
    </main>
  );
}
