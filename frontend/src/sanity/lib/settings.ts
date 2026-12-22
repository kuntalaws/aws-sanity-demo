import {loadQuery} from './load-query'
import {SETTINGS_QUERY} from './queries'
import type {SETTINGS_QUERYResult} from '../sanity.types'

/**
 * Site Settings as every route receives it. Narrowed to the branch where the
 * document exists: typegen models a missing singleton as every field null, and
 * `siteName` is required in the schema, so it is the discriminant.
 */
export type SiteSettings = Extract<NonNullable<SETTINGS_QUERYResult>, {siteName: string}>

/**
 * The chrome every route renders. Throws rather than substituting defaults: an
 * unpublished Site Settings would otherwise show a site with no menus and no
 * phone number, and look like a CSS bug rather than missing content.
 */
export async function loadSettings(options: {
  perspectiveCookie?: string | undefined
}): Promise<SiteSettings> {
  const {data} = await loadQuery<SETTINGS_QUERYResult>({
    query: SETTINGS_QUERY,
    ...options,
  })

  if (!data?.siteName) {
    throw new Error(
      'Site Settings is missing or unpublished. Open Studio → Site Settings and publish it.',
    )
  }

  return data
}
