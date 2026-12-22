// @ts-check
import {defineConfig} from 'astro/config'
import node from '@astrojs/node'
import react from '@astrojs/react'

// Draft preview needs per-request cookies → SSR (static builds cannot).
// https://astro.build/config
export default defineConfig({
  output: 'server',
  adapter: node({mode: 'standalone'}),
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
