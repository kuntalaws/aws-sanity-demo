import type {StructureResolver} from 'sanity/structure'
import type {DocumentActionsResolver} from 'sanity'

const SITE_SETTINGS_ID = 'siteSettings'

/** Documents there is exactly one of, each pinned to a fixed id. */
const SINGLETON_TYPES = new Set([SITE_SETTINGS_ID])

/** Matches the frontend — see frontend/src/sanity/lib/queries.ts. */
const HOME_ID_QUERY = `*[_id == "${SITE_SETTINGS_ID}"][0].homePage._ref`

/**
 * Desk: a shortcut to the front page, then Pages, Projects, Shared Sections,
 * and Site Settings as a singleton.
 */
export const structure: StructureResolver = (S, context) =>
  S.list()
    .title('Content')
    .items([
      /**
       * Straight to the front page — the one page opened daily, and otherwise
       * buried in the Pages list.
       *
       * Resolved when opened rather than pinned to an id, so it follows
       * whatever Site Settings points at. With none set it opens Site
       * Settings, which is where the choice is made.
       */
      S.listItem()
        .title('Homepage')
        .id('homePage')
        .child(async () => {
          const id = await context
            .getClient({apiVersion: '2025-01-01'})
            .fetch<string | null>(HOME_ID_QUERY)

          return id
            ? S.document().schemaType('page').documentId(id).title('Homepage')
            : S.document()
                .schemaType('siteSettings')
                .documentId(SITE_SETTINGS_ID)
                .title('Pick a front page')
        }),
      S.divider(),
      S.listItem()
        .title('Pages')
        .schemaType('page')
        .child(S.documentTypeList('page').title('Pages')),
      S.listItem()
        .title('Projects')
        .schemaType('project')
        .child(
          S.documentTypeList('project')
            .title('Projects')
            .defaultOrdering([{field: 'sortOrder', direction: 'asc'}]),
        ),
      // Reusable runs of blocks, referenced from pages — edit once, updates everywhere.
      S.listItem()
        .title('Shared Sections')
        .schemaType('section')
        .child(S.documentTypeList('section').title('Shared Sections')),
      S.divider(),
      S.listItem()
        .title('Site Settings')
        .id(SITE_SETTINGS_ID)
        .child(
          S.document()
            .schemaType('siteSettings')
            .documentId(SITE_SETTINGS_ID)
            .title('Site Settings'),
        ),
    ])

/**
 * A singleton can be edited but not created, duplicated or deleted — any of
 * those would leave every route querying a document that no longer exists.
 */
export const documentActions: DocumentActionsResolver = (previous, context) =>
  SINGLETON_TYPES.has(context.schemaType)
    ? previous.filter(
        (action) =>
          !['duplicate', 'delete', 'unpublish', 'restore'].includes(action.action ?? ''),
      )
    : previous
