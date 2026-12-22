import {defineField} from 'sanity'

/** Icon names the frontend knows how to draw. Editors pick one; the site renders its own SVG. */
export const ICON_OPTIONS = [
  {title: 'Spark', value: 'spark'},
  {title: 'Bolt', value: 'bolt'},
  {title: 'Device', value: 'device'},
  {title: 'Gauge', value: 'gauge'},
  {title: 'Robot', value: 'robot'},
  {title: 'Check', value: 'check'},
  {title: 'Phone', value: 'phone'},
  {title: 'Mail', value: 'mail'},
  {title: 'Pin', value: 'pin'},
  {title: 'Arrow', value: 'arrow'},
  {title: 'Chat', value: 'chat'},
  {title: 'Database', value: 'database'},
  {title: 'Layers', value: 'layers'},
  {title: 'Search', value: 'search'},
  {title: 'Code', value: 'code'},
  {title: 'Pen', value: 'pen'},
  {title: 'Mobile', value: 'mobile'},
  {title: 'Cloud', value: 'cloud'},
  {title: 'Palette', value: 'palette'},
  {title: 'Server', value: 'server'},
  {title: 'Cart', value: 'cart'},
  {title: 'Image', value: 'image'},
  {title: 'Users', value: 'users'},
  {title: 'Clock', value: 'clock'},
  {title: 'Shield', value: 'shield'},
  {title: 'Wand', value: 'wand'},
  {title: 'Globe', value: 'globe'},
  {title: 'Headset', value: 'headset'},
  {title: 'Megaphone', value: 'megaphone'},
  {title: 'Html', value: 'html'},
  {title: 'Quote', value: 'quote'},
  {title: 'Box', value: 'box'},
  {title: 'Bezier curve', value: 'bezier-curve'},
  {title: 'Pen ruler', value: 'pen-ruler'},
  {title: 'Brain', value: 'brain'},
  {title: 'Infinity', value: 'infinity'},
  {title: 'Book', value: 'book-open'},
  {title: 'Comments', value: 'comments'},
  {title: 'Rocket', value: 'rocket'},
  {title: 'Display', value: 'display'},
  {title: 'Film', value: 'film'},
]

export const anchorField = defineField({
  name: 'anchor',
  title: 'Anchor ID',
  type: 'string',
  description: 'Optional id for in-page links, such as ai. Lowercase letters, numbers and hyphens.',
  validation: (Rule) =>
    Rule.custom((value) => {
      if (!value) return true
      return /^[a-z0-9-]+$/.test(value) || 'Use lowercase letters, numbers and hyphens.'
    }),
})

export function iconField(name = 'icon', title = 'Icon') {
  return defineField({
    name,
    title,
    type: 'string',
    options: {list: ICON_OPTIONS},
    initialValue: 'spark',
  })
}

export function imageWithAlt(name: string, title: string, group?: string) {
  return defineField({
    name,
    title,
    group,
    type: 'image',
    options: {hotspot: true},
    fields: [
      defineField({
        name: 'alt',
        title: 'Alt text',
        type: 'string',
        validation: (Rule) => Rule.required(),
      }),
    ],
  })
}

export function linesField(name: string, title: string) {
  return defineField({
    name,
    title,
    type: 'array',
    of: [{type: 'string'}],
  })
}
