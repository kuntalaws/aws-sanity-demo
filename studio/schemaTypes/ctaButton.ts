import {defineField, defineType} from 'sanity'

/**
 * Reusable button / CTA — label + link.
 * Use on product detail pages, future sections, etc.
 */
export const ctaButton = defineType({
  name: 'ctaButton',
  title: 'Button',
  type: 'object',
  fields: [
    defineField({
      name: 'label',
      title: 'Button text',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'href',
      title: 'Button link',
      type: 'string',
      description: 'Path (/#contact), hash, or full URL.',
      validation: (Rule) => Rule.required(),
    }),
  ],
  preview: {
    select: {title: 'label', subtitle: 'href'},
  },
})
