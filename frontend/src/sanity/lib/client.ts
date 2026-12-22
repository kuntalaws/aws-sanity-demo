import {createClient} from '@sanity/client'

export const projectId = import.meta.env.PUBLIC_SANITY_PROJECT_ID
export const dataset = import.meta.env.PUBLIC_SANITY_DATASET || 'production'
export const studioUrl = import.meta.env.PUBLIC_SANITY_STUDIO_URL || 'http://localhost:3333'

if (!projectId) {
  throw new Error(
    'PUBLIC_SANITY_PROJECT_ID is required. Copy frontend/.env.example to frontend/.env.',
  )
}

/**
 * One client for the whole frontend. Perspective, token and stega are decided
 * per request in loadQuery(), because draft mode varies by visitor.
 */
export const sanityClient = createClient({
  projectId,
  dataset,
  apiVersion: '2025-01-01',
  useCdn: true,
})
