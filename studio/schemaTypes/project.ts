import {defineField, defineType} from 'sanity'
import {imageWithAlt, linesField} from './fields'

/**
 * One website in the portfolio. Pages reference these, so a screenshot or
 * platform label is edited once and both the homepage and the portfolio update.
 */
export const project = defineType({
  name: 'project',
  title: 'Project',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Site name',
      type: 'string',
      description: 'Usually the domain, such as unation.com.',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'url',
      title: 'Live URL',
      type: 'url',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'platform',
      title: 'Platform label',
      type: 'string',
      description: 'Short line under the name, such as WordPress or Shopify.',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'categories',
      title: 'Filters',
      type: 'array',
      of: [{type: 'string'}],
      description: 'Which portfolio filters include this project. A project can sit in more than one.',
      options: {
        list: [
          {title: 'Custom Website with AI', value: 'Custom Website with AI'},
          {title: 'WordPress', value: 'WordPress'},
          {title: 'Elementor', value: 'Elementor'},
          {title: 'E-Commerce', value: 'E-Commerce'},
          {title: 'Drupal', value: 'Drupal'},
          {title: 'HTML & jQuery', value: 'HTML & jQuery'},
        ],
      },
    }),
    linesField('tags', 'Technology tags'),
    defineField({
      name: 'badge',
      title: 'Corner badge',
      type: 'string',
      description: 'Optional label on the thumbnail, such as AI.',
    }),
    defineField({
      name: 'featureTitle',
      title: 'Spotlight heading',
      type: 'string',
      description: 'Large name on the featured card, such as UNATION. The site name stays the domain.',
    }),
    defineField({
      name: 'summary',
      title: 'Spotlight summary',
      type: 'text',
      rows: 4,
      description: 'Shown in the large feature on the portfolio page when Spotlight is on.',
    }),
    linesField('builtWith', 'Built with'),
    defineField({
      name: 'spotlight',
      title: 'Spotlight on the portfolio page',
      type: 'boolean',
      initialValue: false,
    }),
    imageWithAlt('image', 'Screenshot'),
    defineField({
      name: 'sortOrder',
      title: 'Sort order',
      type: 'number',
      initialValue: 0,
    }),
  ],
  orderings: [
    {title: 'Sort order', name: 'sortOrder', by: [{field: 'sortOrder', direction: 'asc'}]},
  ],
  preview: {
    select: {title: 'title', subtitle: 'platform', media: 'image'},
  },
})
