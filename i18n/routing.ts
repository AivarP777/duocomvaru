import {defineRouting} from 'next-intl/routing';

export const routing = defineRouting({
  locales: ['et', 'en'],
  defaultLocale: 'et',
  // kui tahad, et URL-id oleks alati /et/..., /en/..., jäta 'always'
  // kui tahad, et default locale oleks lihtsalt / (ilma /et), kasuta 'as-needed'
  localePrefix: 'always'
});

export type Locale = (typeof routing.locales)[number];
