import createImageUrlBuilder from '@sanity/image-url'
import type { SanityImageSource } from '@sanity/image-url/lib/types/types'
import { client } from './fetch'

const builder = createImageUrlBuilder(client)

/**
 * Generates a full Sanity image URL with chainable helpers:
 * 
 * Example:
 *   urlFor(image).width(800).height(600).fit('crop').url()
 */
export const urlFor = (source: SanityImageSource | null | undefined) => {
  if (!source) {
    // Prevent errors if source is missing
    return {
      width: () => ({
        height: () => ({
          fit: () => ({
            url: () => '/fallback.jpg',
          }),
        }),
      }),
    }
  }
  return builder.image(source)
}

/**
 * Optional helper for simple usage without chaining.
 */
export const imageUrl = (
  source?: SanityImageSource | null,
  width = 1200,
  height = 800
): string => {
  if (!source) return '/fallback.jpg'
  try {
    return builder.image(source).width(width).height(height).fit('crop').url()
  } catch {
    return '/fallback.jpg'
  }
}
