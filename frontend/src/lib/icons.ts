const BRANDS = new Set([
  'whatsapp',
  'python',
  'java',
  'node-js',
  'js',
  'react',
  'vuejs',
  'swift',
  'android',
  'figma',
  'aws',
  'docker',
  'git-alt',
  'wordpress',
  'laravel',
  'php',
])

const REGULAR = new Set(['envelope'])

/** Names stored in Sanity that are not Font Awesome ids. */
const ALIAS: Record<string, string> = {
  spark: 'wand-magic-sparkles',
  device: 'mobile-screen',
  gauge: 'gauge-high',
  mail: 'envelope',
  pin: 'location-dot',
  arrow: 'arrow-right',
  chat: 'comments',
  search: 'magnifying-glass',
  pen: 'pen-ruler',
  mobile: 'mobile-screen-button',
  wand: 'wand-magic-sparkles',
  globe: 'earth-asia',
  megaphone: 'bullhorn',
  quote: 'quote-right',
  layers: 'layer-group',
  html: 'code',
  headset: 'headset',
}

export function faClass(name?: string | null): string {
  const id = ALIAS[name || ''] || name || 'circle'
  const family = BRANDS.has(id) ? 'fa-brands' : REGULAR.has(id) ? 'fa-regular' : 'fa-solid'
  return `${family} fa-${id}`
}

export const CHIP_ICONS: Record<string, string> = {
  'LLM applications and chatbots': 'comments',
  'RAG pipelines': 'book-open',
  'AI agents': 'robot',
  'Embeddings and vector search': 'vector-square',
  'Vector databases': 'database',
  'Prompt engineering and evaluation': 'sliders',
  'OpenAI, Anthropic, Gemini and Llama APIs': 'wand-magic-sparkles',
  'LangChain / LlamaIndex': 'python',
  'Private and secure deployment': 'lock',
  'Python (Django, FastAPI)': 'python',
  'Java (Spring Boot)': 'java',
  'Node.js / TypeScript': 'node-js',
  'REST and GraphQL APIs': 'plug',
  'JavaScript / TypeScript': 'js',
  React: 'react',
  'Next.js': 'bolt',
  Vue: 'vuejs',
  'Tailwind CSS': 'wind',
  'Responsive design': 'mobile-screen',
  Flutter: 'dove',
  'React Native': 'react',
  Kotlin: 'k',
  Swift: 'swift',
  'Android and iOS': 'android',
  Figma: 'figma',
  Wireframing: 'table-columns',
  Prototyping: 'hand-pointer',
  'Design systems': 'swatchbook',
  MySQL: 'database',
  'Query optimisation': 'gauge-high',
  Replication: 'copy',
  Algolia: 'magnifying-glass',
  Typesense: 'magnifying-glass-location',
  Elasticsearch: 'magnifying-glass-chart',
  'AWS (EC2, RDS, S3)': 'aws',
  Docker: 'docker',
  'CI/CD': 'infinity',
  'Git-based workflows': 'git-alt',
  'Manual and automated QA': 'bug-slash',
  WordPress: 'wordpress',
  Laravel: 'laravel',
  'Custom PHP': 'php',
  AI: 'wand-magic-sparkles',
}

export const FLOW_ICONS: Record<string, string> = {
  'Your data': 'folder-open',
  'Chunk and embed': 'cubes',
  'Vector database': 'database',
  'LLM + context': 'brain',
  'Accurate answer': 'comments',
}
