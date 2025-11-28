import {defineRouting} from 'next-intl/routing';

export const routing = defineRouting({
  // enne: locales: ['et', 'en'],
  locales: ['et', 'en', 'ru'],
  defaultLocale: 'et',
  localePrefix: 'always'
});

export type Locale = (typeof routing.locales)[number];
