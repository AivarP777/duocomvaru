import { createClient, type QueryParams } from 'next-sanity'

// ✅ Create the Sanity client
export const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET!,
  apiVersion: process.env.NEXT_PUBLIC_SANITY_API_VERSION || '2025-01-01',
  useCdn: true, // true = faster but eventually consistent
  perspective: 'published',
})

// ✅ Wrapper for GROQ fetches
export async function sanityFetch<T>({
  query,
  params = {},
  revalidate = 60, // ISR-like caching (in seconds)
}: {
  query: string
  params?: QueryParams
  revalidate?: number | false
}): Promise<T> {
  try {
    const data = await client.fetch<T>(query, params, {
      next: revalidate ? { revalidate } : undefined,
      cache: revalidate ? 'force-cache' : 'no-store',
    })
    return data
  } catch (err) {
    console.error('❌ Sanity fetch error:', err)
    throw err
  }
}
