// @ts-check
import {defineConfig} from 'astro/config'
import cloudflare from '@astrojs/cloudflare'
import node from '@astrojs/node'
import react from '@astrojs/react'

// Draft preview needs per-request cookies → SSR (static builds cannot).
// Cloudflare Workers Builds sets WORKERS_CI=1. Local `astro dev` stays on the
// Node adapter: the Cloudflare Vite plugin currently crashes this React app.
const onCloudflare = Boolean(process.env.WORKERS_CI || process.env.CF_PAGES)

export default defineConfig({
  output: 'server',
  adapter: onCloudflare
    ? cloudflare({
        imageService: 'passthrough',
      })
    : node({mode: 'standalone'}),
  ...(onCloudflare ? {session: false} : {}),
  integrations: [react()],
  vite: {
    optimizeDeps: {
      include: [
        'react/compiler-runtime',
        'lodash/isObject.js',
        'lodash/groupBy.js',
        'lodash/keyBy.js',
        'lodash/partition.js',
        'lodash/sortedIndex.js',
      ],
    },
  },
})
