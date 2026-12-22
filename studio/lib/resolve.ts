import {defineDocuments, defineLocations} from 'sanity/presentation'
import type {PresentationPluginOptions} from 'sanity/presentation'

export const resolve: PresentationPluginOptions['resolve'] = {
  mainDocuments: defineDocuments([
    {
      route: '/',
      filter: `_type == "page" && _id == *[_type == "siteSettings"][0].homePage._ref`,
    },
    {
      route: '/:slug',
      filter: `_type == "page" && slug.current == $slug`,
    },
  ]),

  locations: {
    page: defineLocations({
      select: {
        title: 'title',
        slug: 'slug.current',
      },
      resolve: (doc) => ({
        locations: [
          {
            title: doc?.title || 'Page',
            href: doc?.slug ? `/${doc.slug}` : '/',
          },
        ],
      }),
    }),

    project: defineLocations({
      select: {title: 'title'},
      resolve: () => ({
        locations: [{title: 'Portfolio', href: '/portfolio'}],
      }),
    }),

    siteSettings: defineLocations({
      message: 'This document is used across the site',
      tone: 'caution',
    }),
  },
}