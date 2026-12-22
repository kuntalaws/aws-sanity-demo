import type {PageBuilderBlock} from '../components/blocks/types'

/**
 * Meta description from the page's own SEO field, otherwise the opening
 * hero or banner — the copy written as a summary of the page.
 */
export function pageDescription(blocks: PageBuilderBlock[] | null | undefined): string {
  const flat = (blocks ?? []).flatMap((block) =>
    block._type === 'sharedSection' ? (block.section?.blocks ?? []) : [block],
  )

  for (const block of flat) {
    if (block._type === 'heroBlock' && block.body) return block.body
    if (block._type === 'pageBannerBlock' && block.intro) return block.intro
  }

  return ''
}
