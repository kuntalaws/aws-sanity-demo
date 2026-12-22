import type {ClientPerspective, QueryParams} from '@sanity/client'
import {sanityClient, studioUrl} from './client'

/**
 * Read at request time rather than module scope: import.meta.env is inlined at
 * build time, so a build made without the token would otherwise fail even when
 * the runtime environment provides one.
 */
function getToken(): string | undefined {
  return process.env.SANITY_API_READ_TOKEN ?? import.meta.env.SANITY_API_READ_TOKEN
}

function parsePerspective(raw: string | undefined): ClientPerspective | undefined {
  if (!raw) return undefined
  const decoded = decodeURIComponent(raw)
  if (decoded.startsWith('[')) {
    try {
      return JSON.parse(decoded) as ClientPerspective
    } catch {
      return undefined
    }
  }
  return decoded as ClientPerspective
}

/**
 * Fetches one query, published or draft depending on the Presentation cookie.
 *
 * Returns exactly what Sanity holds — there is no seed fallback, so a route
 * with no content answers 404 rather than rendering something nobody entered.
 * Content that looks wrong on the page is content that is wrong in the CMS.
 */
export async function loadQuery<QueryResponse>({
  query,
  params,
  perspectiveCookie,
}: {
  query: string
  params?: QueryParams
  perspectiveCookie?: string | undefined
}): Promise<{data: QueryResponse; perspective: ClientPerspective}> {
  const draftMode = Boolean(perspectiveCookie)
  const token = getToken()

  if (draftMode && !token) {
    throw new Error(
      'SANITY_API_READ_TOKEN is required for draft preview. Create a Viewer token in sanity.io/manage → API → Tokens.',
    )
  }

  const perspective: ClientPerspective = draftMode
    ? (parsePerspective(perspectiveCookie) ?? 'drafts')
    : 'published'

  const data = await sanityClient.fetch<QueryResponse>(query, params ?? {}, {
    perspective,
    // The CDN only serves published content, so drafts must bypass it.
    useCdn: !draftMode,
    stega: draftMode ? {enabled: true, studioUrl} : false,
    ...(draftMode ? {token} : {}),
  })

  return {data, perspective}
}
