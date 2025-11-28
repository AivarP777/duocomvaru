// app/[locale]/layout.tsx
import type { ReactNode } from "react";
import Script from "next/script";
import { notFound } from "next/navigation";
import { NextIntlClientProvider } from "next-intl";

import NavBar from "@/components/NavBar/NavBar";
import Footer from "@/components/footer/Footer";

import { routing, type Locale } from "@/i18n/routing";

import etMessages from "@/messages/et.json";
import enMessages from "@/messages/en.json";
import ruMessages from "@/messages/ru.json";

const messagesByLocale: Record<Locale, any> = {
  et: etMessages,
  en: enMessages,
  ru: ruMessages,
};


type Props = {
  children: ReactNode;
  params: { locale: Locale };
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default function LocaleLayout({ children, params }: Props) {
  const { locale } = params;

  if (!routing.locales.includes(locale)) {
    notFound();
  }

  const messages = messagesByLocale[locale];

  return (
    <>
      {/* Google Analytics Script */}
      <Script
        strategy="afterInteractive"
        src="https://www.googletagmanager.com/gtag/js?id=G-5VWYD712ZZ"
      />
      <Script
        id="google-analytics"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-5VWYD712ZZ');
            `,
        }}
      />

      <NextIntlClientProvider locale={locale} messages={messages}>
        <NavBar />
        {children}
        <Footer />
      </NextIntlClientProvider>
    </>
  );
}
