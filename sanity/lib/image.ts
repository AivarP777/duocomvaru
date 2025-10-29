import createImageUrlBuilder from '@sanity/image-url'
import type { Image } from 'sanity'
import { client } from './fetch'

// Initialize the builder with the same client
const builder = createImageUrlBuilder(client)

/**
 * Generates a full Sanity image URL with chainable helpers:
 * 
 * Example:
 *   urlFor(image).width(800).height(600).fit('crop').url()
 */
export const urlFor = (source: Image) => builder.image(source)

/**
 * Optional: a helper to safely handle missing images.
 * It returns either a formatted Sanity URL or a fallback path.
 */
export const imageUrl = (source?: Image | null, width = 1200, height = 800): string => {
  if (!source) return '/fallback.jpg'
  try {
    return builder.image(source).width(width).height(height).fit('crop').url()
  } catch {
    return '/fallback.jpg'
  }
}
