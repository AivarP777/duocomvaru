// app/api/debug/posts/route.ts
import { NextResponse } from 'next/server';
import { sanityFetch } from '@/sanity/lib/fetch';
import { mapPostFactory } from '@/lib/i18n';
import { normalizeLang } from '@/lib/i18n';

export async function GET() {
  const raw = await sanityFetch({
    query: `*[_type=="post"]{
      _id,
      title,
      titleEt,
      slug,
      slugEt,
      publishedAt,
      mainImage,
      author->{name}
    }[0..50]`
  });

  const en = raw.map(mapPostFactory('en'));
  const et = raw.map(mapPostFactory('et'));

  return NextResponse.json({
    raw,
    mapped_en: en,
    mapped_et: et
  });
}
