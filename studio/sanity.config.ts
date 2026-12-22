import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {presentationTool} from 'sanity/presentation'
import {visionTool} from '@sanity/vision'
import {schemaTypes} from './schemaTypes'
import {resolve} from './lib/resolve'
import {documentActions, structure} from './structure'

/**
 * Replace projectId after `npx sanity@latest init` / login.
 * Studio works locally against any project you own once configured.
 */
export default defineConfig({
  name: 'anusha-web',
  title: 'Anusha Web Solutions',
  projectId: process.env.SANITY_STUDIO_PROJECT_ID || 'mjzddt34',
  dataset: process.env.SANITY_STUDIO_DATASET || 'production',
  plugins: [
    structureTool({structure}),
    presentationTool({
      resolve,
      previewUrl: {
        initial: process.env.SANITY_STUDIO_PREVIEW_URL || 'http://localhost:4321',
        previewMode: {
          enable: '/api/draft-mode/enable',
        },
      },
    }),
    visionTool(),
  ],
  schema: {
    types: schemaTypes,
  },
  document: {
    actions: documentActions,
  },
})
