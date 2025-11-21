// i18n/request.ts
import {getRequestConfig} from 'next-intl/server';
import {routing} from './routing';

export default getRequestConfig(async ({requestLocale}) => {
  let locale = await requestLocale;

  // Kui URL-i locale on jama või puudub → defaultLocale
  if (!locale || !routing.locales.includes(locale as any)) {
    locale = routing.defaultLocale;
  }

  return {
    locale,
    // Sul on messages/et.json ja messages/en.json juurkaustas
    messages: (await import(`../messages/${locale}.json`)).default
  };
});
