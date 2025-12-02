// app/[locale]/terms/page.tsx
import type { Metadata } from "next";
import Terms from "@/components/terms/Terms";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Terms & Conditions | DuoCom",
  description:
    "Read the terms and conditions for using DuoCom’s website and working with us on web development projects.",
  keywords: [
    "terms and conditions",
    "duocom terms",
    "website terms",
    "web development agreement"
  ],
  openGraph: {
    title: "Terms & Conditions | DuoCom",
    description:
      "Terms and conditions for using DuoCom’s website and working with us on projects.",
    url: "https://duocom.ee/terms",
    siteName: "DuoCom",
    type: "website",
    images: [
      {
        url: "https://duocom.ee/backgrounds/duocomabout-og.jpg",
        width: 1200,
        height: 630,
        alt: "DuoCom Terms & Conditions"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Terms & Conditions | DuoCom",
    description:
      "Read the terms and conditions for using DuoCom’s website and services.",
    images: ["https://duocom.ee/backgrounds/duocomabout-og.jpg"],
    creator: "@duocomdev"
  },
  robots: { index: true, follow: true },
  alternates: { canonical: "https://duocom.ee/terms" }
};

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <div className="bg-[url('/backgrounds/design2.jpg')] bg-cover bg-center bg-no-repeat">
        <div className="min-h-screen bg-black/75">
          <Terms />
        </div>
      </div>
    </main>
  );
}
