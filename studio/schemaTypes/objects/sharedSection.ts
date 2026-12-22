import {defineField, defineType} from 'sanity'

/**
 * Places a shared section on a page. A reference, not a copy: the content
 * lives in the one section document, so editing it updates every page at once.
 *
 * A wrapper object rather than a bare reference member, so the page builder
 * has a stable `_type` to switch on and there is room for per-placement
 * options later if they turn out to be needed.
 */
export const sharedSection = defineType({
  name: 'sharedSection',
  title: 'Shared section',
  type: 'object',
  fields: [
    defineField({
      name: 'section',
      title: 'Section',
      type: 'reference',
      to: [{type: 'section'}],
      validation: (Rule) => Rule.required(),
    }),
  ],
  preview: {
    select: {title: 'section.title', blocks: 'section.blocks'},
    prepare: ({title, blocks}) => {
      const count = Array.isArray(blocks) ? blocks.length : 0
      return {
        title: title || 'No section chosen',
        subtitle: count ? `Shared section · ${count} blocks` : 'Shared section',
      }
    },
  },
})
