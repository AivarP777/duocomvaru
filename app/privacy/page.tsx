// app/privacy/page.tsx
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy | Entersoft Team OÜ",
  description:
    "How Entersoft Team OÜ collects, uses, and protects your personal data. Learn about your rights and how to contact us.",
  robots: { index: true, follow: true },
  openGraph: {
    title: "Privacy Policy | Entersoft Team OÜ",
    description:
      "How Entersoft Team OÜ collects, uses, and protects your personal data.",
    type: "article",
  },
};

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <div className="mx-auto w-full max-w-3xl px-6 py-16 md:py-20">
        {/* Header */}
        <header className="mb-10">
          <h1 className="text-3xl md:text-4xl font-semibold tracking-tight">
            Privacy Policy
          </h1>
          <p className="mt-2 text-sm text-zinc-300">
            Effective Date: <time dateTime="2025-01-01">January 1, 2025</time>
          </p>
        </header>

        {/* Quick Nav */}
        <nav
          aria-label="Table of contents"
          className="mb-10 rounded-xl border border-white/10 bg-white/5 p-4"
        >
          <ul className="list-disc pl-5 space-y-1 text-sm text-zinc-200">
            <li>
              <a href="#who-we-are" className="hover:underline">
                Who We Are
              </a>
            </li>
            <li>
              <a href="#information-we-collect" className="hover:underline">
                1. Information We Collect
              </a>
            </li>
            <li>
              <a href="#how-we-use" className="hover:underline">
                2. How We Use Your Information
              </a>
            </li>
            <li>
              <a href="#sharing" className="hover:underline">
                3. Sharing Your Information
              </a>
            </li>
            <li>
              <a href="#security" className="hover:underline">
                4. Data Security
              </a>
            </li>
            <li>
              <a href="#your-rights" className="hover:underline">
                5. Your Rights
              </a>
            </li>
            <li>
              <a href="#contact" className="hover:underline">
                Contact Us
              </a>
            </li>
          </ul>
        </nav>

        {/* Content */}
        <section id="who-we-are" className="prose prose-invert max-w-none">
          <p>
            Entersoft Team OÜ (“we”, “our company”, or “me”) is committed to
            protecting your privacy. This Privacy Policy explains how we
            collect, use, disclose, and safeguard your information when you
            visit our website.
          </p>
        </section>

        <Section id="information-we-collect" title="1. Information We Collect">
          <ul>
            <li>
              <strong>Personal data:</strong> Name, email address, contact
              details.
            </li>
            <li>
              <strong>Usage data:</strong> Pages visited, time spent on site,
              browser type, IP address.
            </li>
            <li>
              <strong>Cookies:</strong> We use cookies to enhance the user
              experience. You can disable cookies in your browser settings.
            </li>
          </ul>
        </Section>

        <Section id="how-we-use" title="2. How We Use Your Information">
          <ul>
            <li>Provide and improve our website services.</li>
            <li>
              Communicate with you, including sending service-related updates
              and newsletters.
            </li>
            <li>
              Monitor and analyze usage of our website to improve our user
              experience.
            </li>
          </ul>
        </Section>

        <Section id="sharing" title="3. Sharing Your Information">
          <p>We do not sell or rent your personal information to third parties.</p>
          <p>We may share your information with:</p>
          <ul>
            <li>Service providers who assist with the operation of our website.</li>
            <li>Legal authorities if required by law.</li>
            <li>
              Business partners with your consent for joint marketing purposes.
            </li>
          </ul>
        </Section>

        <Section id="security" title="4. Data Security">
          <p>
            We implement a variety of security measures to maintain the safety
            of your personal information. These include using encryption,
            firewalls, and other appropriate security technologies to protect
            your data from unauthorized access, alteration, or destruction.
          </p>
        </Section>

        <Section id="your-rights" title="5. Your Rights">
          <ul>
            <li>
              <strong>Access:</strong> You can request access to your personal
              information that we have collected.
            </li>
            <li>
              <strong>Correction:</strong> You can correct any inaccurate or
              incomplete data.
            </li>
            <li>
              <strong>Deletion:</strong> You can request deletion of your
              personal information, subject to certain conditions.
            </li>
          </ul>
          <p className="mt-4 text-sm text-zinc-400">
            To exercise your rights, please contact us using the details below.
          </p>
        </Section>

        <Section id="contact" title="Contact Us">
          <p>
            If you have any questions about this Privacy Policy or our practices,
            please contact us at:
          </p>
          <ul>
            <li>
              Email:{" "}
              <Link
                href="mailto:privacy@yourcompany.com"
                className="underline"
              >
                privacy@yourcompany.com
              </Link>
            </li>
            <li>
              Whatsapp:{" "}
              <Link href="https://wa.me/37253087885?text=Hi%20there!%20👋%20Thanks%20for%20reaching%20out%20to%20DuoCom.%20Please%20tell%20us%20how%20we%20can%20help%20—%20we’ll%20get%20back%20to%20you%20as%20soon%20as%20possible.
" className="underline">
                +372 5308 7885
              </Link>
            </li>
          </ul>
        </Section>

        <footer className="mt-12 border-t border-white/10 pt-6 text-xs text-zinc-400">
          <p>
            We may update this Privacy Policy from time to time. Changes will be
            posted on this page with an updated effective date.
          </p>
        </footer>
      </div>
    </main>
  );
}

/** Small helper for consistent section styles */
function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="mt-10">
      <h2 className="text-xl md:text-2xl font-semibold mb-3">{title}</h2>
      <div className="prose prose-invert max-w-none text-zinc-200">
        {children}
      </div>
    </section>
  );
}
