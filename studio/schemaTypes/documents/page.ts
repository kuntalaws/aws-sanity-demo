import {defineField, defineType} from 'sanity'
import {pageBlockMembers} from '../blocks/allBlocks'

/**
 * An ordinary page, built entirely out of page-builder blocks.
 *
 * There is no separate home page type: the front page is a reference on Site
 * Settings pointing at one of these, so it is built from the same blocks as
 * every other page and can be swapped without a deploy. A slug the code
 * hardcoded would do the same job right up until someone renamed it.
 */
export const page = defineType({
  name: 'page',
  title: 'Page',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {source: 'title'},
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'seoTitle',
      title: 'SEO title',
      type: 'string',
      description: 'Browser title. Falls back to the page title and site name.',
    }),
    defineField({
      name: 'seoDescription',
      title: 'SEO description',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'pageBuilder',
      title: 'Page content',
      type: 'array',
      of: pageBlockMembers,
      validation: (Rule) => Rule.required().min(1),
    }),
  ],
  preview: {
    select: {title: 'title', slug: 'slug.current', blocks: 'pageBuilder'},
    prepare: ({title, slug, blocks}) => {
      const count = Array.isArray(blocks) ? blocks.length : 0
      return {
        title: title || 'Untitled page',
        subtitle: `${slug ? `/${slug}` : 'No slug'} · ${count === 1 ? '1 block' : `${count} blocks`}`,
      }
    },
  },
})
