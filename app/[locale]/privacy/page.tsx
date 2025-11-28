"use client";


import Link from "next/link";
import { useTranslations } from "next-intl";
import type { ReactNode } from "react";


export default function PrivacyPage() {
  const t = useTranslations("Privacy");

  return (
    <main className="min-h-screen bg-black text-white">
      <div className="mx-auto w-full max-w-3xl px-6 py-16 md:py-20">

        {/* HEADER */}
        <header className="mb-10">
          <h1 className="text-3xl md:text-4xl font-semibold tracking-tight">
            {t("title")}
          </h1>
          <p className="mt-2 text-sm text-zinc-300">
            {t("effective")}:{" "}
            <time dateTime="2025-01-01">January 1, 2025</time>
          </p>
        </header>

        {/* QUICK NAV */}
        <nav
          aria-label="Table of contents"
          className="mb-10 rounded-xl border border-white/10 bg-white/5 p-4"
        >
          <ul className="list-disc pl-5 space-y-1 text-sm text-zinc-200">
            <li><a href="#who-we-are">{t("toc.who")}</a></li>
            <li><a href="#information-we-collect">{t("toc.collect")}</a></li>
            <li><a href="#how-we-use">{t("toc.use")}</a></li>
            <li><a href="#sharing">{t("toc.share")}</a></li>
            <li><a href="#security">{t("toc.security")}</a></li>
            <li><a href="#your-rights">{t("toc.rights")}</a></li>
            <li><a href="#contact">{t("toc.contact")}</a></li>
          </ul>
        </nav>

        {/* CONTENT */}
        <section id="who-we-are" className="prose prose-invert max-w-none">
          <p>{t("whoWeAre")}</p>
        </section>

        <Section id="information-we-collect" title={t("section1.title")}>
          <ul>
            <li>{t("section1.p1")}</li>
            <li>{t("section1.p2")}</li>
            <li>{t("section1.p3")}</li>
          </ul>
        </Section>

        <Section id="how-we-use" title={t("section2.title")}>
          <ul>
            <li>{t("section2.p1")}</li>
            <li>{t("section2.p2")}</li>
            <li>{t("section2.p3")}</li>
          </ul>
        </Section>

        <Section id="sharing" title={t("section3.title")}>
          <p>{t("section3.intro")}</p>
          <ul>
            <li>{t("section3.p1")}</li>
            <li>{t("section3.p2")}</li>
            <li>{t("section3.p3")}</li>
          </ul>
        </Section>

        <Section id="security" title={t("section4.title")}>
          <p>{t("section4.text")}</p>
        </Section>

        <Section id="your-rights" title={t("section5.title")}>
          <ul>
            <li>{t("section5.p1")}</li>
            <li>{t("section5.p2")}</li>
            <li>{t("section5.p3")}</li>
          </ul>
          <p className="mt-4 text-sm text-zinc-400">{t("section5.note")}</p>
        </Section>

        <Section id="contact" title={t("contact.title")}>
          <p>{t("contact.text")}</p>

          <ul>
            <li>
              Email:{" "}
              <Link href="mailto:hello@duocom.ee" className="underline">
                hello@duocom.ee
              </Link>
            </li>
            <li>
              WhatsApp:{" "}
              <Link
                href="https://wa.me/37253087885"
                className="underline"
              >
                +372 5308 7885
              </Link>
            </li>
          </ul>
        </Section>

        <footer className="mt-12 border-t border-white/10 pt-6 text-xs text-zinc-400">
          <p>{t("footer")}</p>
        </footer>

      </div>
    </main>
  );
}

type SectionProps = {
  id: string;
  title: string;
  children: ReactNode;
};

function Section({ id, title, children }: SectionProps) {
  return (
    <section id={id} className="mt-10">
      <h2 className="text-xl md:text-2xl font-semibold mb-3">{title}</h2>
      <div className="prose prose-invert max-w-none text-zinc-200">
        {children}
      </div>
    </section>
  );
}

