import {defineField, defineType} from 'sanity'
import {sectionBlockMembers} from '../blocks/allBlocks'

/**
 * A reusable run of blocks, referenced from any number of pages — the synced
 * pattern of a page builder. Edit it once and every page showing it changes.
 *
 * Deliberately holds no hero (a hero opens one page) and no other shared
 * section: nesting them would make "what is on this page" impossible to
 * follow, and the query impossible to bound.
 */
export const section = defineType({
  name: 'section',
  title: 'Shared Section',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      description: 'Names it for editors — never shown on the site.',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'blocks',
      title: 'Content',
      type: 'array',
      of: sectionBlockMembers,
      validation: (Rule) => Rule.required().min(1),
    }),
  ],
  preview: {
    select: {title: 'title', blocks: 'blocks'},
    prepare: ({title, blocks}) => {
      const count = Array.isArray(blocks) ? blocks.length : 0
      return {
        title: title || 'Untitled section',
        subtitle: count === 1 ? '1 block' : `${count} blocks`,
      }
    },
  },
})
