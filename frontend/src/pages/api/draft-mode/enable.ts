import type {APIRoute} from 'astro'
import {createClient} from '@sanity/client'
import {validatePreviewUrl} from '@sanity/preview-url-secret'
import {perspectiveCookieName} from '@sanity/preview-url-secret/constants'

export const prerender = false

export const GET: APIRoute = async ({request, cookies, redirect}) => {
  const token = import.meta.env.SANITY_API_READ_TOKEN
  const projectId = import.meta.env.PUBLIC_SANITY_PROJECT_ID
  const dataset = import.meta.env.PUBLIC_SANITY_DATASET || 'production'

  if (!token || !projectId) {
    return new Response('Server misconfigured: missing SANITY_API_READ_TOKEN or project id', {
      status: 500,
    })
  }

  const client = createClient({
    projectId,
    dataset,
    apiVersion: '2025-01-01',
    useCdn: false,
    token,
  })

  const {isValid, redirectTo = '/', studioPreviewPerspective} = await validatePreviewUrl(
    client,
    request.url,
  )

  if (!isValid) {
    return new Response('Invalid secret', {status: 401})
  }

  // Safari blocks third-party cookies that aren't partitioned when Studio
  // loads this route inside a cross-site iframe.
  const partitioned =
    request.headers.get('sec-fetch-dest') === 'iframe' &&
    request.headers.get('sec-fetch-site') === 'cross-site'

  cookies.set(perspectiveCookieName, studioPreviewPerspective ?? 'drafts', {
    httpOnly: false,
    sameSite: 'none',
    secure: true,
    path: '/',
    partitioned,
  })

  return redirect(redirectTo, 307)
}
