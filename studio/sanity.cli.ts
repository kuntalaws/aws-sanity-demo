import {defineCliConfig} from 'sanity/cli'

export default defineCliConfig({
  api: {
    projectId: process.env.SANITY_STUDIO_PROJECT_ID || 'mjzddt34',
    dataset: process.env.SANITY_STUDIO_DATASET || 'production',
  },
  // TypeGen config lives in sanity-typegen.json: Studio v3's defineCliConfig
  // has no `typegen` key yet (that arrived with v4). See `npm run typegen`.
})
