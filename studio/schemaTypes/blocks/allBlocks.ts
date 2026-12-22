import {defineArrayMember, defineField, defineType} from 'sanity'
import {anchorField, iconField, imageWithAlt, linesField} from '../fields'

const cta = {type: 'ctaButton'}

export const heroBlock = defineType({
  name: 'heroBlock',
  title: 'Hero',
  type: 'object',
  fields: [
    anchorField,
    defineField({name: 'eyebrow', title: 'Eyebrow', type: 'string'}),
    iconField('eyebrowIcon', 'Eyebrow icon'),
    defineField({
      name: 'title',
      title: 'Heading',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'highlight',
      title: 'Highlighted phrase',
      type: 'string',
      description: 'Exact words from the heading that take the gradient.',
    }),
    defineField({name: 'body', title: 'Intro', type: 'text', rows: 4}),
    defineField({name: 'primaryCta', title: 'Primary button', type: 'ctaButton'}),
    defineField({name: 'secondaryCta', title: 'Secondary button', type: 'ctaButton'}),
    defineField({
      name: 'points',
      title: 'Highlights',
      type: 'array',
      of: [
        defineArrayMember({
          name: 'heroPoint',
          type: 'object',
          fields: [
            iconField(),
            defineField({name: 'label', title: 'Label', type: 'string', validation: (Rule) => Rule.required()}),
          ],
          preview: {select: {title: 'label', subtitle: 'icon'}},
        }),
      ],
    }),
    defineField({
      name: 'slides',
      title: 'Slides',
      type: 'array',
      of: [defineArrayMember({name: 'heroSlideImage', type: 'object', fields: [imageWithAlt('image', 'Image')]})],
      validation: (Rule) => Rule.max(6),
    }),
    defineField({
      name: 'chips',
      title: 'Floating chips',
      type: 'array',
      of: [
        defineArrayMember({
          name: 'heroChip',
          type: 'object',
          fields: [
            defineField({name: 'label', title: 'Label', type: 'string', validation: (Rule) => Rule.required()}),
            iconField(),
            defineField({
              name: 'tone',
              title: 'Tone',
              type: 'string',
              options: {
                list: [
                  {title: 'Cool', value: 'cool'},
                  {title: 'Warm', value: 'warm'},
                ],
              },
              initialValue: 'cool',
            }),
          ],
          preview: {select: {title: 'label'}},
        }),
      ],
      validation: (Rule) => Rule.max(2),
    }),
  ],
  preview: {select: {title: 'title'}, prepare: ({title}) => ({title: title || 'Hero', subtitle: 'Hero'})},
})

export const pageBannerBlock = defineType({
  name: 'pageBannerBlock',
  title: 'Page banner',
  type: 'object',
  fields: [
    anchorField,
    defineField({name: 'eyebrow', title: 'Eyebrow', type: 'string'}),
    defineField({name: 'title', title: 'Heading', type: 'string', validation: (Rule) => Rule.required()}),
    defineField({name: 'intro', title: 'Intro', type: 'text', rows: 3}),
  ],
  preview: {
    select: {title: 'title'},
    prepare: ({title}) => ({title: title || 'Page banner', subtitle: 'Page banner'}),
  },
})

export const serviceCardsBlock = defineType({
  name: 'serviceCardsBlock',
  title: 'Service cards',
  type: 'object',
  fields: [
    anchorField,
    defineField({name: 'eyebrow', title: 'Eyebrow', type: 'string'}),
    defineField({name: 'heading', title: 'Heading', type: 'string', validation: (Rule) => Rule.required()}),
    defineField({name: 'intro', title: 'Intro', type: 'text', rows: 3}),
    defineField({
      name: 'cards',
      title: 'Cards',
      type: 'array',
      of: [
        defineArrayMember({
          name: 'serviceCard',
          type: 'object',
          fields: [
            iconField(),
            defineField({name: 'title', title: 'Title', type: 'string', validation: (Rule) => Rule.required()}),
            defineField({name: 'text', title: 'Text', type: 'text', rows: 3}),
            defineField({name: 'link', title: 'Link', ...cta}),
          ],
          preview: {select: {title: 'title'}},
        }),
      ],
    }),
  ],
  preview: {
    select: {title: 'heading'},
    prepare: ({title}) => ({title: title || 'Service cards', subtitle: 'Service cards'}),
  },
})

export const aiBlock = defineType({
  name: 'aiBlock',
  title: 'AI spotlight',
  type: 'object',
  fields: [
    anchorField,
    defineField({name: 'eyebrow', title: 'Eyebrow', type: 'string'}),
    defineField({name: 'heading', title: 'Heading', type: 'string', validation: (Rule) => Rule.required()}),
    defineField({name: 'body', title: 'Intro', type: 'text', rows: 4}),
    linesField('points', 'Checklist'),
    defineField({name: 'primaryCta', title: 'Primary button', type: 'ctaButton'}),
    defineField({name: 'secondaryCta', title: 'Secondary button', type: 'ctaButton'}),
    defineField({name: 'flowTitle', title: 'Flow title', type: 'string'}),
    defineField({
      name: 'steps',
      title: 'Flow steps',
      type: 'array',
      of: [
        defineArrayMember({
          name: 'aiStep',
          type: 'object',
          fields: [
            defineField({name: 'title', title: 'Title', type: 'string', validation: (Rule) => Rule.required()}),
            defineField({name: 'detail', title: 'Detail', type: 'string'}),
          ],
          preview: {select: {title: 'title', subtitle: 'detail'}},
        }),
      ],
    }),
    defineField({
      name: 'capabilities',
      title: 'Capabilities',
      type: 'array',
      of: [
        defineArrayMember({
          name: 'aiCapability',
          type: 'object',
          fields: [
            iconField(),
            defineField({name: 'title', title: 'Title', type: 'string', validation: (Rule) => Rule.required()}),
            defineField({name: 'text', title: 'Text', type: 'text', rows: 3}),
          ],
          preview: {select: {title: 'title'}},
        }),
      ],
    }),
  ],
  preview: {
    select: {title: 'heading'},
    prepare: ({title}) => ({title: title || 'AI spotlight', subtitle: 'AI spotlight'}),
  },
})

export const storyBlock = defineType({
  name: 'storyBlock',
  title: 'Story split',
  type: 'object',
  fields: [
    anchorField,
    defineField({name: 'eyebrow', title: 'Eyebrow', type: 'string'}),
    defineField({name: 'heading', title: 'Heading', type: 'string', validation: (Rule) => Rule.required()}),
    defineField({name: 'body', title: 'Body', type: 'text', rows: 5}),
    linesField('points', 'Checklist'),
    imageWithAlt('image', 'Image'),
    defineField({
      name: 'badgeText',
      title: 'Badge text',
      type: 'string',
      description: 'Short label on the image, such as Serving clients worldwide.',
    }),
    defineField({name: 'primaryCta', title: 'Primary button', type: 'ctaButton'}),
    defineField({name: 'secondaryCta', title: 'Secondary button', type: 'ctaButton'}),
    defineField({
      name: 'mediaFirst',
      title: 'Image on the left',
      type: 'boolean',
      initialValue: true,
    }),
  ],
  preview: {
    select: {title: 'heading', media: 'image'},
    prepare: ({title, media}) => ({title: title || 'Story', subtitle: 'Story split', media}),
  },
})

export const engagementBlock = defineType({
  name: 'engagementBlock',
  title: 'Engagement models',
  type: 'object',
  fields: [
    anchorField,
    defineField({name: 'eyebrow', title: 'Eyebrow', type: 'string'}),
    defineField({name: 'heading', title: 'Heading', type: 'string', validation: (Rule) => Rule.required()}),
    defineField({name: 'intro', title: 'Intro', type: 'text', rows: 3}),
    defineField({
      name: 'cards',
      title: 'Models',
      type: 'array',
      of: [
        defineArrayMember({
          name: 'engageCard',
          type: 'object',
          fields: [
            iconField(),
            defineField({name: 'title', title: 'Title', type: 'string', validation: (Rule) => Rule.required()}),
            defineField({name: 'text', title: 'Text', type: 'text', rows: 3}),
            linesField('points', 'Points'),
            defineField({name: 'bestFor', title: 'Best for', type: 'string'}),
          ],
          preview: {select: {title: 'title', subtitle: 'bestFor'}},
        }),
      ],
    }),
    defineField({name: 'cta', title: 'Button', type: 'ctaButton'}),
  ],
  preview: {
    select: {title: 'heading'},
    prepare: ({title}) => ({title: title || 'Engagement', subtitle: 'Engagement models'}),
  },
})

export const processBlock = defineType({
  name: 'processBlock',
  title: 'Process',
  type: 'object',
  fields: [
    anchorField,
    defineField({name: 'eyebrow', title: 'Eyebrow', type: 'string'}),
    defineField({name: 'heading', title: 'Heading', type: 'string', validation: (Rule) => Rule.required()}),
    defineField({name: 'intro', title: 'Intro', type: 'text', rows: 3}),
    defineField({
      name: 'steps',
      title: 'Steps',
      type: 'array',
      of: [
        defineArrayMember({
          name: 'processStep',
          type: 'object',
          fields: [
            iconField(),
            defineField({name: 'title', title: 'Title', type: 'string', validation: (Rule) => Rule.required()}),
            defineField({name: 'text', title: 'Text', type: 'text', rows: 3}),
          ],
          preview: {select: {title: 'title'}},
        }),
      ],
    }),
  ],
  preview: {
    select: {title: 'heading'},
    prepare: ({title}) => ({title: title || 'Process', subtitle: 'Process'}),
  },
})

export const portfolioBlock = defineType({
  name: 'portfolioBlock',
  title: 'Portfolio',
  type: 'object',
  fields: [
    anchorField,
    defineField({name: 'eyebrow', title: 'Eyebrow', type: 'string'}),
    defineField({name: 'heading', title: 'Heading', type: 'string', validation: (Rule) => Rule.required()}),
    defineField({name: 'intro', title: 'Intro', type: 'text', rows: 3}),
    defineField({
      name: 'layout',
      title: 'Layout',
      type: 'string',
      options: {
        list: [
          {title: 'Selected cards', value: 'showcase'},
          {title: 'Filterable archive', value: 'archive'},
        ],
      },
      initialValue: 'showcase',
    }),
    defineField({
      name: 'includeAll',
      title: 'Show every project',
      type: 'boolean',
      description: 'Ignores the list below and shows every Project document, in sort order.',
      initialValue: false,
    }),
    defineField({
      name: 'showSpotlight',
      title: 'Show the spotlight feature',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'projects',
      title: 'Projects',
      type: 'array',
      of: [defineArrayMember({type: 'reference', to: [{type: 'project'}]})],
    }),
    defineField({name: 'moreTitle', title: 'Closing card title', type: 'string'}),
    defineField({name: 'moreText', title: 'Closing card text', type: 'text', rows: 2}),
    defineField({name: 'moreLabel', title: 'Closing card button', type: 'string'}),
    defineField({name: 'moreHref', title: 'Closing card link', type: 'string'}),
  ],
  preview: {
    select: {title: 'heading', layout: 'layout'},
    prepare: ({title, layout}) => ({title: title || 'Portfolio', subtitle: layout || 'Portfolio'}),
  },
})

export const skillsBlock = defineType({
  name: 'skillsBlock',
  title: 'Skill groups',
  type: 'object',
  fields: [
    anchorField,
    defineField({name: 'eyebrow', title: 'Eyebrow', type: 'string'}),
    defineField({name: 'heading', title: 'Heading', type: 'string', validation: (Rule) => Rule.required()}),
    defineField({name: 'intro', title: 'Intro', type: 'text', rows: 3}),
    defineField({
      name: 'groups',
      title: 'Groups',
      type: 'array',
      of: [
        defineArrayMember({
          name: 'skillGroup',
          type: 'object',
          fields: [
            iconField(),
            defineField({name: 'title', title: 'Title', type: 'string', validation: (Rule) => Rule.required()}),
            defineField({name: 'wide', title: 'Full width', type: 'boolean', initialValue: false}),
            linesField('items', 'Items'),
          ],
          preview: {select: {title: 'title'}},
        }),
      ],
    }),
  ],
  preview: {
    select: {title: 'heading'},
    prepare: ({title}) => ({title: title || 'Skills', subtitle: 'Skill groups'}),
  },
})

export const testimonialsBlock = defineType({
  name: 'testimonialsBlock',
  title: 'Testimonials',
  type: 'object',
  fields: [
    anchorField,
    defineField({name: 'eyebrow', title: 'Eyebrow', type: 'string'}),
    defineField({name: 'heading', title: 'Heading', type: 'string', validation: (Rule) => Rule.required()}),
    defineField({name: 'intro', title: 'Intro', type: 'text', rows: 3}),
    defineField({
      name: 'quotes',
      title: 'Quotes',
      type: 'array',
      of: [
        defineArrayMember({
          name: 'testimonialQuote',
          type: 'object',
          fields: [
            defineField({name: 'quote', title: 'Quote', type: 'text', rows: 4, validation: (Rule) => Rule.required()}),
            defineField({name: 'name', title: 'Name', type: 'string', validation: (Rule) => Rule.required()}),
            defineField({name: 'role', title: 'Role', type: 'string'}),
            defineField({name: 'initials', title: 'Initials', type: 'string'}),
            defineField({
              name: 'stars',
              title: 'Stars',
              type: 'number',
              initialValue: 5,
              validation: (Rule) => Rule.min(1).max(5),
            }),
          ],
          preview: {select: {title: 'name', subtitle: 'role'}},
        }),
      ],
    }),
  ],
  preview: {
    select: {title: 'heading'},
    prepare: ({title}) => ({title: title || 'Testimonials', subtitle: 'Testimonials'}),
  },
})

export const ctaBlock = defineType({
  name: 'ctaBlock',
  title: 'Call to action',
  type: 'object',
  fields: [
    anchorField,
    defineField({name: 'heading', title: 'Heading', type: 'string', validation: (Rule) => Rule.required()}),
    defineField({name: 'text', title: 'Text', type: 'text', rows: 3}),
    defineField({name: 'primaryCta', title: 'Primary button', type: 'ctaButton'}),
    defineField({name: 'secondaryCta', title: 'Secondary button', type: 'ctaButton'}),
  ],
  preview: {
    select: {title: 'heading'},
    prepare: ({title}) => ({title: title || 'Call to action', subtitle: 'Call to action'}),
  },
})

export const featureGridBlock = defineType({
  name: 'featureGridBlock',
  title: 'Feature grid',
  type: 'object',
  fields: [
    anchorField,
    defineField({name: 'eyebrow', title: 'Eyebrow', type: 'string'}),
    defineField({name: 'heading', title: 'Heading', type: 'string', validation: (Rule) => Rule.required()}),
    defineField({name: 'intro', title: 'Intro', type: 'text', rows: 3}),
    defineField({
      name: 'layout',
      title: 'Layout',
      type: 'string',
      options: {
        list: [
          {title: 'Stacked cards', value: 'stacked'},
          {title: 'Icon beside text', value: 'inline'},
        ],
      },
      initialValue: 'stacked',
    }),
    defineField({
      name: 'items',
      title: 'Items',
      type: 'array',
      of: [
        defineArrayMember({
          name: 'featureItem',
          type: 'object',
          fields: [
            iconField(),
            defineField({name: 'title', title: 'Title', type: 'string', validation: (Rule) => Rule.required()}),
            defineField({name: 'text', title: 'Text', type: 'text', rows: 3}),
          ],
          preview: {select: {title: 'title'}},
        }),
      ],
    }),
  ],
  preview: {
    select: {title: 'heading'},
    prepare: ({title}) => ({title: title || 'Features', subtitle: 'Feature grid'}),
  },
})

export const expertiseBlock = defineType({
  name: 'expertiseBlock',
  title: 'Expertise tabs',
  type: 'object',
  fields: [
    anchorField,
    defineField({name: 'eyebrow', title: 'Eyebrow', type: 'string'}),
    defineField({name: 'heading', title: 'Heading', type: 'string', validation: (Rule) => Rule.required()}),
    defineField({name: 'intro', title: 'Intro', type: 'text', rows: 3}),
    defineField({
      name: 'tabs',
      title: 'Tabs',
      type: 'array',
      of: [
        defineArrayMember({
          name: 'expertiseTab',
          type: 'object',
          fields: [
            iconField(),
            defineField({name: 'title', title: 'Title', type: 'string', validation: (Rule) => Rule.required()}),
            defineField({name: 'summary', title: 'Summary', type: 'text', rows: 3}),
            linesField('deliverables', 'What we deliver'),
            linesField('technologies', 'Technologies'),
          ],
          preview: {select: {title: 'title'}},
        }),
      ],
    }),
  ],
  preview: {
    select: {title: 'heading'},
    prepare: ({title}) => ({title: title || 'Expertise', subtitle: 'Expertise tabs'}),
  },
})

export const serviceRowsBlock = defineType({
  name: 'serviceRowsBlock',
  title: 'Service details',
  type: 'object',
  fields: [
    anchorField,
    defineField({name: 'eyebrow', title: 'Eyebrow', type: 'string'}),
    defineField({name: 'heading', title: 'Heading', type: 'string'}),
    defineField({name: 'intro', title: 'Intro', type: 'text', rows: 3}),
    defineField({
      name: 'rows',
      title: 'Services',
      type: 'array',
      of: [
        defineArrayMember({
          name: 'serviceRow',
          type: 'object',
          fields: [
            defineField({name: 'anchor', title: 'Anchor ID', type: 'string'}),
            iconField(),
            linesField('tags', 'Visual tags'),
            defineField({name: 'eyebrow', title: 'Eyebrow', type: 'string'}),
            defineField({name: 'title', title: 'Title', type: 'string', validation: (Rule) => Rule.required()}),
            defineField({name: 'body', title: 'Body', type: 'text', rows: 5}),
            linesField('outcomes', 'What you get'),
            defineField({name: 'cta', title: 'Button', type: 'ctaButton'}),
          ],
          preview: {select: {title: 'title', subtitle: 'eyebrow'}},
        }),
      ],
    }),
  ],
  preview: {
    select: {title: 'heading'},
    prepare: ({title}) => ({title: title || 'Service details', subtitle: 'Service details'}),
  },
})

export const faqBlock = defineType({
  name: 'faqBlock',
  title: 'FAQ',
  type: 'object',
  fields: [
    anchorField,
    defineField({name: 'eyebrow', title: 'Eyebrow', type: 'string'}),
    defineField({name: 'heading', title: 'Heading', type: 'string', validation: (Rule) => Rule.required()}),
    defineField({name: 'intro', title: 'Intro', type: 'text', rows: 2}),
    defineField({
      name: 'items',
      title: 'Questions',
      type: 'array',
      of: [
        defineArrayMember({
          name: 'faqItem',
          type: 'object',
          fields: [
            defineField({name: 'question', title: 'Question', type: 'string', validation: (Rule) => Rule.required()}),
            defineField({name: 'answer', title: 'Answer', type: 'text', rows: 4, validation: (Rule) => Rule.required()}),
          ],
          preview: {select: {title: 'question'}},
        }),
      ],
    }),
  ],
  preview: {
    select: {title: 'heading'},
    prepare: ({title}) => ({title: title || 'FAQ', subtitle: 'FAQ'}),
  },
})

export const contactBlock = defineType({
  name: 'contactBlock',
  title: 'Contact',
  type: 'object',
  fields: [
    anchorField,
    defineField({name: 'eyebrow', title: 'Eyebrow', type: 'string'}),
    defineField({name: 'heading', title: 'Heading', type: 'string', validation: (Rule) => Rule.required()}),
    defineField({name: 'intro', title: 'Intro', type: 'text', rows: 3}),
    defineField({
      name: 'channels',
      title: 'Contact cards',
      type: 'array',
      of: [
        defineArrayMember({
          name: 'contactChannel',
          type: 'object',
          fields: [
            iconField(),
            defineField({name: 'label', title: 'Label', type: 'string', validation: (Rule) => Rule.required()}),
            defineField({
              name: 'entries',
              title: 'Lines',
              type: 'array',
              of: [
                defineArrayMember({
                  name: 'contactEntry',
                  type: 'object',
                  fields: [
                    defineField({name: 'text', title: 'Text', type: 'string', validation: (Rule) => Rule.required()}),
                    defineField({name: 'href', title: 'Link', type: 'string'}),
                  ],
                  preview: {select: {title: 'text'}},
                }),
              ],
            }),
          ],
          preview: {select: {title: 'label'}},
        }),
      ],
    }),
    defineField({name: 'hoursTitle', title: 'Hours title', type: 'string'}),
    defineField({
      name: 'hours',
      title: 'Hours',
      type: 'array',
      of: [
        defineArrayMember({
          name: 'contactHour',
          type: 'object',
          fields: [
            defineField({name: 'label', title: 'Day', type: 'string', validation: (Rule) => Rule.required()}),
            defineField({name: 'value', title: 'Hours', type: 'string', validation: (Rule) => Rule.required()}),
          ],
          preview: {select: {title: 'label', subtitle: 'value'}},
        }),
      ],
    }),
    defineField({
      name: 'recipient',
      title: 'Form recipient email',
      type: 'string',
      description: 'The address a visitor’s message is sent to.',
    }),
    defineField({name: 'formTitle', title: 'Form title', type: 'string'}),
    defineField({name: 'formIntro', title: 'Form intro', type: 'text', rows: 2}),
    linesField('subjects', 'Subject options'),
    defineField({name: 'submitLabel', title: 'Submit label', type: 'string', initialValue: 'Send Message'}),
    defineField({name: 'successMessage', title: 'Success message', type: 'string'}),
    defineField({name: 'privacyNote', title: 'Privacy note', type: 'string'}),
    defineField({name: 'mapTitle', title: 'Map heading', type: 'string'}),
    defineField({name: 'mapIntro', title: 'Map intro', type: 'text', rows: 2}),
    defineField({name: 'mapUrl', title: 'Map embed URL', type: 'url'}),
  ],
  preview: {
    select: {title: 'heading'},
    prepare: ({title}) => ({title: title || 'Contact', subtitle: 'Contact'}),
  },
})

export const pageBlockTypes = [
  heroBlock,
  pageBannerBlock,
  serviceCardsBlock,
  aiBlock,
  storyBlock,
  engagementBlock,
  processBlock,
  portfolioBlock,
  skillsBlock,
  testimonialsBlock,
  ctaBlock,
  featureGridBlock,
  expertiseBlock,
  serviceRowsBlock,
  faqBlock,
  contactBlock,
]

/** Blocks a shared section may hold. A hero or banner opens one page, so they stay off the shared list. */
export const sectionBlockMembers = pageBlockTypes
  .filter((block) => block.name !== 'heroBlock' && block.name !== 'pageBannerBlock')
  .map((block) => defineArrayMember({type: block.name}))

export const pageBlockMembers = [
  ...pageBlockTypes.map((block) => defineArrayMember({type: block.name})),
  defineArrayMember({type: 'sharedSection'}),
]
