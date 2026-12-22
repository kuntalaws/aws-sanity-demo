import {page} from './documents/page'
import {section} from './documents/section'
import {siteSettings} from './siteSettings'
import {project} from './project'
import {navLink} from './navLink'
import {ctaButton} from './ctaButton'
import {sharedSection} from './objects/sharedSection'
import {pageBlockTypes} from './blocks/allBlocks'

export const schemaTypes = [
  project,
  page,
  section,
  siteSettings,
  ...pageBlockTypes,
  sharedSection,
  navLink,
  ctaButton,
]
