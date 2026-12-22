import {defineArrayMember, defineField, defineType} from 'sanity'
import {imageWithAlt} from './fields'

/**
 * Global chrome — top bar, header, footer. One document, pinned in the desk.
 */
export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Site Settings',
  type: 'document',
  groups: [
    {name: 'brand', title: 'Brand & contact', default: true},
    {name: 'header', title: 'Header'},
    {name: 'footer', title: 'Footer'},
  ],
  fields: [
    defineField({
      name: 'homePage',
      title: 'Front page',
      type: 'reference',
      to: [{type: 'page'}],
      group: 'brand',
      description: 'The page shown at the site root. Its own slug redirects there.',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'siteName',
      title: 'Site name',
      type: 'string',
      group: 'brand',
      validation: (Rule) => Rule.required(),
    }),
    imageWithAlt('logo', 'Logo mark', 'brand'),
    imageWithAlt('logoLight', 'Footer logo mark', 'brand'),
    defineField({
      name: 'logoLine',
      title: 'Logo words',
      type: 'string',
      group: 'brand',
      description: 'The words beside the mark, such as ANUSHA WEB SOLUTIONS.',
    }),
    defineField({
      name: 'logoAccent',
      title: 'Logo accent word',
      type: 'string',
      group: 'brand',
      description: 'The word inside the logo line drawn in blue.',
    }),
    defineField({
      name: 'phones',
      title: 'Phone numbers',
      type: 'array',
      group: 'brand',
      of: [
        defineArrayMember({
          name: 'phoneLink',
          type: 'object',
          fields: [
            defineField({name: 'label', title: 'Label', type: 'string', validation: (Rule) => Rule.required()}),
            defineField({name: 'href', title: 'Tel link', type: 'string', validation: (Rule) => Rule.required()}),
          ],
          preview: {select: {title: 'label', subtitle: 'href'}},
        }),
      ],
    }),
    defineField({name: 'email', title: 'Email', type: 'string', group: 'brand'}),
    defineField({name: 'address', title: 'Address', type: 'text', rows: 3, group: 'brand'}),
    defineField({
      name: 'navLinks',
      title: 'Header navigation',
      type: 'array',
      of: [{type: 'navLink'}],
      group: 'header',
      validation: (Rule) => Rule.min(1),
    }),
    defineField({name: 'quoteLabel', title: 'Quote button label', type: 'string', group: 'header'}),
    defineField({name: 'quoteHref', title: 'Quote button URL', type: 'string', group: 'header'}),
    defineField({name: 'footerBlurb', title: 'Footer introduction', type: 'text', rows: 4, group: 'footer'}),
    defineField({
      name: 'footerCompanyTitle',
      title: 'Quick links title',
      type: 'string',
      group: 'footer',
      initialValue: 'Quick Links',
    }),
    defineField({
      name: 'footerCompany',
      title: 'Quick links',
      type: 'array',
      of: [{type: 'navLink'}],
      group: 'footer',
    }),
    defineField({
      name: 'footerServicesTitle',
      title: 'Services column title',
      type: 'string',
      group: 'footer',
      initialValue: 'Our Services',
    }),
    defineField({
      name: 'footerServices',
      title: 'Service links',
      type: 'array',
      of: [{type: 'navLink'}],
      group: 'footer',
    }),
    defineField({
      name: 'footerContactTitle',
      title: 'Contact column title',
      type: 'string',
      group: 'footer',
      initialValue: 'Contact Us',
    }),
    defineField({
      name: 'newsletterPlaceholder',
      title: 'Newsletter placeholder',
      type: 'string',
      group: 'footer',
      initialValue: 'Your email address',
    }),
    defineField({
      name: 'copyright',
      title: 'Copyright',
      type: 'string',
      description: 'Use {year} for the current year.',
      group: 'footer',
    }),
    defineField({name: 'credit', title: 'Credit line', type: 'string', group: 'footer'}),
  ],
  preview: {
    select: {title: 'siteName', home: 'homePage.title'},
    prepare: ({title, home}) => ({
      title: title || 'Site Settings',
      subtitle: home ? `Front page: ${home}` : 'No front page set',
    }),
  },
})
