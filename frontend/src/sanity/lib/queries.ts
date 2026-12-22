import {defineQuery} from 'groq'

/**
 * Every query is wrapped in `defineQuery` so Sanity TypeGen can read it.
 * Rename a field in a projection and the components reading it stop compiling.
 *
 * Regenerate after editing this file: `npm run typegen`.
 */

const PROJECT_CARD = `{
	_id,
	title,
	url,
	platform,
	categories,
	tags,
	badge,
	featureTitle,
	summary,
	builtWith,
	spotlight,
	"image": image.asset->url,
	"alt": image.alt
}`

/**
 * Plain text rides along on `...`. These conditionals replace image and
 * reference fields with the URLs and documents the components render.
 */
const BLOCK_PROJECTION = `
	...,
	_type == "heroBlock" => {
		slides[]{
			_key,
			"image": image.asset->url,
			"alt": image.alt
		}
	},
	_type == "storyBlock" => {
		"image": image.asset->url,
		"imageAlt": image.alt
	},
	_type == "portfolioBlock" => {
		"projects": select(
			includeAll == true => *[_type == "project"] | order(sortOrder asc) ${PROJECT_CARD},
			projects[]->${PROJECT_CARD}
		)
	}
`

const PAGE_BUILDER_PROJECTION = `pageBuilder[]{
		${BLOCK_PROJECTION},
		_type == "sharedSection" => {
			...,
			section->{
				_id,
				title,
				blocks[]{
					${BLOCK_PROJECTION}
				}
			}
		}
	}`

const HOME_ID = `*[_id == "siteSettings"][0].homePage._ref`

const PAGE_BODY = `
	_id,
	title,
	seoTitle,
	seoDescription,
	${PAGE_BUILDER_PROJECTION}
`

export const PAGE_QUERY = defineQuery(`*[_type == "page" && slug.current == $slug][0]{
	${PAGE_BODY},
	"isHome": _id == ${HOME_ID}
}`)

export const HOME_QUERY = defineQuery(`*[_id == ${HOME_ID}][0]{
	${PAGE_BODY}
}`)

export const SETTINGS_QUERY = defineQuery(`*[_id == "siteSettings"][0]{
	siteName,
	"logo": logo.asset->url,
	"logoLight": logoLight.asset->url,
	logoLine,
	logoAccent,
	phones[]{label, href},
	email,
	address,
	navLinks[]{label, href},
	quoteLabel,
	quoteHref,
	footerBlurb,
	footerCompanyTitle,
	footerCompany[]{label, href},
	footerServicesTitle,
	footerServices[]{label, href},
	footerContactTitle,
	newsletterPlaceholder,
	copyright,
	credit
}`)

export const PAGE_SLUGS_QUERY = defineQuery(
  `*[_type == "page" && defined(slug.current)].slug.current`,
)
