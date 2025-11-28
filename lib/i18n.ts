// lib/i18n.ts
import { urlFor } from '@/sanity/lib/image';
import type { SanityImageSource } from '@sanity/image-url/lib/types/types';

export type Lang = 'en' | 'et';

/** Normalize locale to just "en" | "et" */
export function normalizeLang(raw?: string | null): Lang {
  if (!raw) return 'en';
  const r = String(raw).toLowerCase();
  if (r.startsWith('et')) return 'et';
  return 'en';
}

/** Check if a value is empty (null, undefined, "", empty object) */
function isEmptyValue(v: any) {
  if (v === undefined || v === null) return true;
  if (typeof v === 'string') return v.trim() === '';
  if (Array.isArray(v)) return v.length === 0;
  if (typeof v === 'object') return Object.keys(v).length === 0;
  return false;
}

/** Pick localized field with fallback */
export function pickLocalized(obj: any, base: string, rawLang?: string | Lang) {
  const lang = normalizeLang(rawLang);
  const enVal = obj?.[base];
  const etVal = obj?.[`${base}Et`];

  if (lang === 'et') {
    return !isEmptyValue(etVal) ? etVal : enVal;
  }
  return !isEmptyValue(enVal) ? enVal : etVal;
}

/** Pick proper slug */
export function pickSlug(p: any, rawLang?: string | Lang) {
  const lang = normalizeLang(rawLang);
  if (!p) return '';

  if (lang === 'et') {
    if (p.slugEt?.current?.trim()) return p.slugEt.current;
    if (p.slug?.current?.trim()) return p.slug.current;
    return '';
  }

  if (p.slug?.current?.trim()) return p.slug.current;
  if (p.slugEt?.current?.trim()) return p.slugEt.current;
  return '';
}

/** Map post fields according to locale */
export function mapPostFactory(rawLang?: string | Lang) {
  const lang = normalizeLang(rawLang);

  return (p: any) => {
    const title = pickLocalized(p, 'title', lang) ?? '';
    const excerpt = pickLocalized(p, 'excerpt', lang) ?? '';
    const slug = pickSlug(p, lang) ?? '';

    const date = p.publishedAt
      ? new Date(p.publishedAt).toLocaleDateString(
          lang === 'et' ? 'et-EE' : 'en-GB'
        )
      : '';

    const image = p.mainImage
      ? urlFor(p.mainImage as SanityImageSource)
          .width(1200)
          .height(800)
          .fit('crop')
          .url()
      : '/fallback.jpg';

    const author = p.author?.name ?? '';
    const body = pickLocalized(p, 'body', lang);

    return {
      _id: p._id,
      slug,
      title,
      excerpt,
      date,
      author,
      image,
      body,
    };
  };
}
