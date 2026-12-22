/**
 * Publish Anusha Web Solutions content: projects, shared sections, pages, settings.
 *
 * From studio/: npx sanity exec scripts/seed-anusha.mjs --with-user-token
 */
import {createRequire} from 'node:module'
import {readFileSync} from 'node:fs'
import {dirname, resolve} from 'node:path'
import {fileURLToPath} from 'node:url'

const require = createRequire(import.meta.url)
const {getCliClient} = require('sanity/cli')

const client = getCliClient({apiVersion: '2025-01-01'})
const root = dirname(fileURLToPath(import.meta.url))
const portfolio = JSON.parse(readFileSync(resolve(root, '../seed/portfolio.json'), 'utf8'))
const BASE = 'https://anushaweb.com/awsnew/'

const LABEL = {
  ai: 'Custom Website with AI',
  wordpress: 'WordPress',
  elementor: 'Elementor',
  ecommerce: 'E-Commerce',
  cms: 'Drupal',
  html: 'HTML & jQuery',
}

let n = 0
const key = () => `k${++n}`
const cta = (label, href) => ({_type: 'ctaButton', label, href})
const link = (label, href) => ({_type: 'navLink', _key: key(), label, href})
const lines = (items) => items
const image = (assetId, alt) => ({
  _type: 'image',
  alt,
  asset: {_type: 'reference', _ref: assetId},
})
const ref = (id) => ({_type: 'reference', _ref: id, _key: key()})
const obj = (type, fields) => ({_type: type, _key: key(), ...fields})

const cache = new Map()
async function upload(path, alt) {
  const filename = path.split('/').pop()
  if (cache.has(filename)) return cache.get(filename)
  const existing = await client.fetch(
    `*[_type == "sanity.imageAsset" && originalFilename == $filename][0]._id`,
    {filename},
  )
  if (existing) {
    cache.set(filename, existing)
    return existing
  }
  const response = await fetch(BASE + path)
  if (!response.ok) {
    console.warn('missing on the live site:', path)
    cache.set(filename, null)
    return null
  }
  const asset = await client.assets.upload('image', Buffer.from(await response.arrayBuffer()), {
    filename,
  })
  cache.set(filename, asset._id)
  console.log('uploaded', filename)
  return asset._id
}

async function save(doc) {
  await client.createOrReplace(doc)
  await client.delete(`drafts.${doc._id}`).catch(() => {})
}

const projectId = (title) =>
  `project-${title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}`

console.log('Uploading images…')
const logo = await upload('assets/img/logo-aws.png', 'Anusha Web Solutions mark')
const logoLight = await upload('assets/img/logo-aws-light.png', 'Anusha Web Solutions mark')
const aboutImage = await upload(
  'assets/img/about-img.jpg',
  'Web design: usability, layout, CMS, content and media',
)
const slides = await Promise.all(
  [1, 2, 3, 4].map((index) => upload(`assets/img/slider${index}.png`, `Slide ${index}`)),
)
const slideAlts = [
  'Responsive websites are the future of web design',
  'Web design word cloud',
  'We develop your online presence with CMS',
  'Web development word cloud',
]

const projectDocs = []
for (const item of portfolio) {
  const assetId = await upload(item.image, item.alt || item.title)
  const id = projectId(item.title)
  projectDocs.push({
    _id: id,
    _type: 'project',
    title: item.title,
    url: item.url,
    platform: item.platform,
    categories: [...new Set(item.categories.map((token) => LABEL[token]).filter(Boolean))],
    tags: item.tags,
    badge: item.badge || undefined,
    summary:
      item.title === 'unation.com'
        ? 'A custom-built events platform where people discover local events and things to do, and organisers promote events and sell tickets, with iPhone and Android apps alongside the website. Built as a custom platform combining WordPress, Laravel, custom PHP, Python, React and AI.'
        : undefined,
    featureTitle: item.title === 'unation.com' ? 'UNATION' : undefined,
    builtWith:
      item.title === 'unation.com'
        ? ['WordPress', 'Laravel', 'Custom PHP', 'Python', 'React', 'AI']
        : undefined,
    spotlight: item.title === 'unation.com',
    image: assetId ? image(assetId, item.alt || item.title) : undefined,
    sortOrder: item.sortOrder,
  })
}

const homeProjectRefs = [
  'unation.com',
  'wga.com',
  'newenglandforestry.org',
  'tributeequinenutrition.com',
  'carbonintegration.co.uk',
].map((title) => ref(projectId(title)))

const engagement = {
  _type: 'engagementBlock',
  _key: key(),
  anchor: 'engagement',
  eyebrow: 'How We Engage',
  heading: 'Flexible Ways to Work With Us',
  intro: 'Choose the model that fits your goals and budget. We will recommend the best fit after a free consultation.',
  cards: [
    obj('engageCard', {
      icon: 'file-signature',
      title: 'Fixed-Price Project',
      text: 'A clearly defined scope, timeline and budget agreed before we start.',
      points: lines(['Milestone-based delivery', 'Transparent, upfront pricing', 'Defined launch date']),
      bestFor: 'Websites, mobile apps and AI proofs of concept',
    }),
    obj('engageCard', {
      icon: 'people-group',
      title: 'Dedicated Team',
      text: 'Designers, developers and AI engineers working as an extension of your own team.',
      points: lines(['Flexible team size', 'Daily communication', 'Scale up or down as you grow']),
      bestFor: 'Larger products and long-term roadmaps',
    }),
    obj('engageCard', {
      icon: 'life-ring',
      title: 'Support & Growth Retainer',
      text: 'Ongoing care after launch so your product stays secure, fast and improving.',
      points: lines(['Monthly maintenance plans', 'Security updates and backups', 'SEO and performance reviews']),
      bestFor: 'Live websites, apps and AI assistants',
    }),
  ],
  cta: cta('Discuss Your Project', '/contact'),
}

const process = {
  _type: 'processBlock',
  _key: key(),
  eyebrow: 'How We Work',
  heading: 'Our Simple & Proven Process',
  intro: 'A transparent four-step approach that takes your project from idea to launch without surprises.',
  steps: [
    obj('processStep', {
      icon: 'magnifying-glass-chart',
      title: 'Discover',
      text: 'We learn about your business, goals and audience so every decision is backed by purpose.',
    }),
    obj('processStep', {
      icon: 'pen-ruler',
      title: 'Design',
      text: 'Wireframes and pixel-perfect mock-ups give your brand a unique, professional identity.',
    }),
    obj('processStep', {
      icon: 'code',
      title: 'Develop',
      text: 'Clean, responsive and SEO-friendly code built with the modern technology that best fits your project.',
    }),
    obj('processStep', {
      icon: 'rocket',
      title: 'Deliver',
      text: 'Rigorous testing, launch and ongoing support so your website keeps performing.',
    }),
  ],
}

const closing = {
  _type: 'ctaBlock',
  _key: key(),
  heading: 'Ready to Start Your Project?',
  text: 'Tell us about your idea and our team will get back to you with a free consultation and a no-obligation quote.',
  primaryCta: cta('Get a Free Quote', '/contact'),
  secondaryCta: cta('+91-9051555959', 'tel:+919051555959'),
}

const servicesProcess = {
  ...process,
  _key: key(),
  eyebrow: 'Our Process',
  heading: 'How We Deliver Your Project',
  intro: 'A clear, collaborative process keeps every project on time and on budget.',
}

function banner(title, intro) {
  return obj('pageBannerBlock', {title, intro})
}

const home = {
  _id: 'page-home',
  _type: 'page',
  title: 'Home',
  slug: {_type: 'slug', current: 'home'},
  seoTitle: 'Anusha Web Solutions | Website Design Company & Web Developers in India',
  seoDescription:
    'Professional web programming, custom website design, mobile apps, SEO and AI solutions built on LLMs and RAG.',
  pageBuilder: [
    obj('heroBlock', {
      eyebrow: 'Web, Mobile & AI Development Company',
      eyebrowIcon: 'bolt',
      title: 'We Build Websites That Grow Your Business',
      highlight: 'Grow Your',
      body: 'Welcome to a whole new world at Anusha Web Solutions. From professional web programming and custom website design to mobile apps, SEO and AI-powered solutions built on LLMs and RAG, we deliver high-quality digital products that combine performance with quality.',
      primaryCta: cta('Start Your Project', '/contact'),
      secondaryCta: cta('View Our Work', '/portfolio'),
      points: [
        obj('heroPoint', {icon: 'device', label: 'Responsive Design'}),
        obj('heroPoint', {icon: 'gauge', label: 'Fast Performance'}),
        obj('heroPoint', {icon: 'robot', label: 'AI & LLM Solutions'}),
      ],
      slides: slides.map((id, index) =>
        obj('heroSlideImage', {image: image(id, slideAlts[index])}),
      ),
      chips: [
        obj('heroChip', {label: '100% Responsive', icon: 'check', tone: 'cool'}),
        obj('heroChip', {label: 'AI Powered', icon: 'brain', tone: 'warm'}),
      ],
    }),
    obj('serviceCardsBlock', {
      eyebrow: 'Our Services',
      heading: 'Everything You Need to Succeed Online',
      intro:
        'We furnish you with advanced services such as professional web programming, website designing and SEO services, among others.',
      cards: [
        obj('serviceCard', {
          icon: 'bezier-curve',
          title: 'UI/UX Professional Design',
          text: 'Research-led interfaces and smooth user journeys that look beautiful and are a joy to use.',
          link: cta('Learn more', '/services#uiux'),
        }),
        obj('serviceCard', {
          icon: 'pen-ruler',
          title: 'Web Design',
          text: 'Professional, distinctive layouts, logos and templates that reflect your brand and convert visitors.',
          link: cta('Learn more', '/services#logos'),
        }),
        obj('serviceCard', {
          icon: 'code',
          title: 'Web Development',
          text: 'Dynamic, scalable websites and web applications built with the right modern technology for your goals.',
          link: cta('Learn more', '/services#web'),
        }),
        obj('serviceCard', {
          icon: 'mobile-screen-button',
          title: 'Mobile App Development',
          text: "Fast, user-friendly Android and iOS apps that take your business into your customers' pockets.",
          link: cta('Learn more', '/services#mobile'),
        }),
        obj('serviceCard', {
          icon: 'magnifying-glass-chart',
          title: 'SEO Services',
          text: 'On-page optimization, technical SEO and content strategy that bring the right visitors to your website.',
          link: cta('Learn more', '/services#seo'),
        }),
        obj('serviceCard', {
          icon: 'infinity',
          title: 'DevOps',
          text: 'CI/CD pipelines, cloud hosting and automated monitoring for faster, safer and more reliable releases.',
          link: cta('Learn more', '/services#devops'),
        }),
      ],
    }),
    obj('aiBlock', {
      anchor: 'ai',
      eyebrow: 'AI & LLM Solutions',
      heading: 'Build Smarter Products with AI, LLMs & RAG',
      body: 'From intelligent chatbots to enterprise knowledge assistants, we design, build and deploy production-ready AI that is grounded in your own data, secure and measurable.',
      points: lines([
        'Chat assistants trained on your documents, website and databases',
        'Retrieval-Augmented Generation (RAG) for accurate, cited answers',
        'AI agents that automate support, sales and back-office work',
        'Private, secure deployment with human-in-the-loop controls',
      ]),
      primaryCta: cta('Discuss Your AI Project', '/contact'),
      secondaryCta: cta('Explore AI Services', '/services#ai'),
      flowTitle: 'How a RAG assistant works',
      steps: [
        obj('aiStep', {title: 'Your data', detail: 'PDFs, web pages, databases, tickets'}),
        obj('aiStep', {title: 'Chunk and embed', detail: 'Split content and create embeddings'}),
        obj('aiStep', {title: 'Vector database', detail: 'Find the most relevant passages'}),
        obj('aiStep', {title: 'LLM + context', detail: 'Generate a grounded response'}),
        obj('aiStep', {title: 'Accurate answer', detail: 'With sources and guardrails'}),
      ],
      capabilities: [
        obj('aiCapability', {
          icon: 'comments',
          title: 'LLM Apps & Chatbots',
          text: 'Conversational assistants for support, sales and internal teams, available 24/7 on web, mobile and messaging apps.',
        }),
        obj('aiCapability', {
          icon: 'book-open',
          title: 'RAG Knowledge Assistants',
          text: 'Retrieval-Augmented Generation that answers from your own documents, websites and databases, with sources.',
        }),
        obj('aiCapability', {
          icon: 'robot',
          title: 'AI Agents & Automation',
          text: 'Agents that call your tools and APIs to qualify leads, process documents and automate repetitive workflows.',
        }),
        obj('aiCapability', {
          icon: 'vector-square',
          title: 'Vector Search & Embeddings',
          text: 'Semantic search and recommendations powered by embeddings and vector databases, tuned for relevance.',
        }),
        obj('aiCapability', {
          icon: 'sliders',
          title: 'Prompt Engineering & Evaluation',
          text: 'Prompt design, guardrails, fine-tuning options and test suites that keep answers accurate and on-brand.',
        }),
        obj('aiCapability', {
          icon: 'puzzle-piece',
          title: 'AI Integration',
          text: 'Connect OpenAI, Anthropic, Gemini or open-source Llama models to your existing website, CRM and apps.',
        }),
      ],
    }),
    obj('storyBlock', {
      eyebrow: 'About Us',
      heading: 'The Complete Web Solution for You and Your Business',
      body: 'Our objective is to assist businesses with a “global” standard to help you “go local” as it were. Our team of professionals is well-trained and skilled to take on the most challenging tasks and deliver optimum solutions, with performance harmonized with quality.',
      points: lines([
        'Custom website design that generates traffic and sales',
        'Cost-effective with a proven strategy and faster results',
        'Corporate consultancy, outsourcing and content management',
      ]),
      image: image(aboutImage, 'The Anusha Web team at work on design and development'),
      badgeText: 'Serving clients\nworldwide',
      primaryCta: cta('More About Us', '/about'),
      mediaFirst: true,
    }),
    {_type: 'sharedSection', _key: key(), section: {_type: 'reference', _ref: 'section-engagement'}},
    {_type: 'sharedSection', _key: key(), section: {_type: 'reference', _ref: 'section-process'}},
    obj('portfolioBlock', {
      eyebrow: 'Recent Works',
      heading: 'Websites We Are Proud Of',
      intro: 'A selection of recent projects for clients in the UK, Europe and Australia.',
      layout: 'showcase',
      includeAll: false,
      showSpotlight: false,
      projects: homeProjectRefs,
      moreTitle: 'See all our work',
      moreText: 'Browse 40 websites we have designed and developed for clients worldwide.',
      moreLabel: 'View Portfolio',
      moreHref: '/portfolio',
    }),
    obj('skillsBlock', {
      eyebrow: 'Technology',
      heading: 'Skills & Technologies We Use',
      intro:
        'We pick the right modern stack for every project, from AI and backend to frontend, mobile, cloud and QA, so your product is fast, secure and easy to maintain.',
      groups: [
        obj('skillGroup', {
          icon: 'brain',
          title: 'AI, LLM and RAG',
          wide: true,
          items: lines([
            'LLM applications and chatbots',
            'RAG pipelines',
            'AI agents',
            'Embeddings and vector search',
            'Vector databases',
            'Prompt engineering and evaluation',
            'OpenAI, Anthropic, Gemini and Llama APIs',
            'LangChain / LlamaIndex',
            'Private and secure deployment',
          ]),
        }),
        obj('skillGroup', {
          icon: 'server',
          title: 'Backend',
          items: lines(['Python (Django, FastAPI)', 'Java (Spring Boot)', 'Node.js / TypeScript', 'REST and GraphQL APIs']),
        }),
        obj('skillGroup', {
          icon: 'display',
          title: 'Frontend',
          items: lines(['JavaScript / TypeScript', 'React', 'Next.js', 'Vue', 'Tailwind CSS', 'Responsive design']),
        }),
        obj('skillGroup', {
          icon: 'mobile-screen-button',
          title: 'Mobile',
          items: lines(['Flutter', 'React Native', 'Kotlin', 'Swift', 'Android and iOS']),
        }),
        obj('skillGroup', {
          icon: 'bezier-curve',
          title: 'UI/UX Design',
          items: lines(['Figma', 'Wireframing', 'Prototyping', 'Design systems']),
        }),
        obj('skillGroup', {
          icon: 'database',
          title: 'Database and Search',
          items: lines(['MySQL', 'Query optimisation', 'Replication', 'Algolia', 'Typesense', 'Elasticsearch']),
        }),
        obj('skillGroup', {
          icon: 'cloud',
          title: 'Cloud, DevOps and QA',
          items: lines(['AWS (EC2, RDS, S3)', 'Docker', 'CI/CD', 'Git-based workflows', 'Manual and automated QA']),
        }),
      ],
    }),
    obj('testimonialsBlock', {
      eyebrow: 'Testimonials',
      heading: 'What Our Clients Say',
      intro: 'We have won the confidence of a clientele that has helped us expand our base to a wider niche.',
      quotes: [
        obj('testimonialQuote', {
          quote: 'Anusha Web turned our idea into a fast, beautiful online store. Communication was clear and they delivered on time.',
          name: 'Retail client',
          role: 'E-commerce, United Kingdom',
          initials: 'RK',
          stars: 5,
        }),
        obj('testimonialQuote', {
          quote: 'A professional team that understood our needs and built a CMS we can update ourselves. Highly recommended.',
          name: 'School administrator',
          role: 'Education, United Kingdom',
          initials: 'SM',
          stars: 5,
        }),
        obj('testimonialQuote', {
          quote: 'Great design, responsive layouts and excellent support after launch. Our enquiries have noticeably increased.',
          name: 'Business owner',
          role: 'Services, Australia',
          initials: 'JD',
          stars: 5,
        }),
        obj('testimonialQuote', {
          quote: 'They handled a complex brief with ease and delivered a site that looks fantastic on every device.',
          name: 'Marketing manager',
          role: 'Sports and leisure, France',
          initials: 'MP',
          stars: 5,
        }),
      ],
    }),
    {_type: 'sharedSection', _key: key(), section: {_type: 'reference', _ref: 'section-cta'}},
  ],
}

const about = {
  _id: 'page-about',
  _type: 'page',
  title: 'About Us',
  slug: {_type: 'slug', current: 'about'},
  seoTitle: 'About Us | Anusha Web Solutions',
  seoDescription: 'The complete web solution for you and your business.',
  pageBuilder: [
    banner('About Us', 'The complete web solution for you and your business.'),
    obj('storyBlock', {
      eyebrow: 'Who We Are',
      heading: 'Hi! Welcome to “ANUSHA WEB”',
      body: 'The Complete Web Solution for You and Your Business. Anushaweb.com is your one-stop website development halt, which you can check out for any kind of online service. Our services are custom-made to outfit a broad spectrum of clientele, whether they are looking for something as advanced as AI, LLM and RAG solutions, or as essential as website design, mobile app development and search engine optimization services.\n\nRedefining the spheres of corporate consultancy, outsourcing and content management, we have won the confidence of our esteemed clientele, who have helped us expand our base to incorporate a wider niche.',
      points: lines([
        'AI, LLM & RAG solutions',
        'AI chatbots & agents',
        'Custom website & app design',
        'SEO services',
      ]),
      image: image(aboutImage, 'Web design concepts: layout, usability, CMS and CSS'),
      badgeText: 'Serving clients\nworldwide',
      primaryCta: cta('Work With Us', '/contact'),
      mediaFirst: true,
    }),
    obj('featureGridBlock', {
      eyebrow: 'What Drives Us',
      heading: 'Mission, Vision & Values',
      layout: 'stacked',
      items: [
        obj('featureItem', {
          icon: 'megaphone',
          title: 'Our Mission',
          text: 'To help businesses of every size reach a global standard online, with websites that are beautiful, fast and built to sell.',
        }),
        obj('featureItem', {
          icon: 'globe',
          title: 'Our Vision',
          text: 'To be the most trusted web and AI partner for brands looking to go local and think global.',
        }),
        obj('featureItem', {
          icon: 'shield',
          title: 'Quality First',
          text: 'We harmonize performance with quality in every pixel, every line of code and every deadline.',
        }),
        obj('featureItem', {
          icon: 'users',
          title: 'Client Partnership',
          text: 'Clear communication and honest advice, from the first call to long after launch.',
        }),
      ],
    }),
    {_type: 'sharedSection', _key: key(), section: {_type: 'reference', _ref: 'section-engagement'}},
    obj('expertiseBlock', {
      eyebrow: 'Our Expertise',
      heading: 'Expertise You Can Rely On',
      intro:
        'One team across the full stack, from AI and back-end to mobile, design, cloud and quality assurance, so every project is both beautiful and built to last.',
      tabs: [
        obj('expertiseTab', {
          icon: 'brain',
          title: 'AI, LLM & RAG',
          summary:
            'We design and ship production-grade AI: assistants, agents and knowledge search that are grounded in your own data, measurable and secure.',
          deliverables: lines([
            'Chatbots and copilots trained on your documents and data',
            'RAG pipelines that return accurate, cited answers',
            'AI agents that automate support, sales and back-office work',
          ]),
          technologies: lines([
            'LLM applications and chatbots',
            'RAG pipelines',
            'AI agents',
            'Embeddings and vector search',
            'Vector databases',
            'Prompt engineering and evaluation',
            'OpenAI, Anthropic, Gemini and Llama APIs',
            'LangChain / LlamaIndex',
            'Private and secure deployment',
          ]),
        }),
        obj('expertiseTab', {
          icon: 'server',
          title: 'Backend & APIs',
          summary:
            'Secure, scalable back-ends and APIs that power your web and mobile products, built in the language that best fits your team and roadmap.',
          deliverables: lines([
            'Clean, versioned REST and GraphQL APIs',
            'Microservices and monoliths designed for growth',
            'Authentication, payments and third-party integrations',
          ]),
          technologies: lines(['Python (Django, FastAPI)', 'Java (Spring Boot)', 'Node.js / TypeScript', 'REST and GraphQL APIs']),
        }),
        obj('expertiseTab', {
          icon: 'display',
          title: 'Frontend',
          summary: 'Fast, accessible and responsive interfaces that look sharp on every device and rank well in search.',
          deliverables: lines([
            'Component-driven apps with React, Next.js and Vue',
            'Pixel-perfect, responsive layouts with Tailwind CSS',
            'Performance, accessibility and SEO built in',
          ]),
          technologies: lines(['JavaScript / TypeScript', 'React', 'Next.js', 'Vue', 'Tailwind CSS', 'Responsive design']),
        }),
        obj('expertiseTab', {
          icon: 'mobile-screen-button',
          title: 'Mobile',
          summary: 'Native and cross-platform apps that feel natural on Android and iOS and connect seamlessly to your back-end.',
          deliverables: lines([
            'Cross-platform apps with Flutter and React Native',
            'Native Android (Kotlin) and iOS (Swift) development',
            'Store publishing, updates and analytics',
          ]),
          technologies: lines(['Flutter', 'React Native', 'Kotlin', 'Swift', 'Android and iOS']),
        }),
        obj('expertiseTab', {
          icon: 'bezier-curve',
          title: 'UI/UX Design',
          summary: 'Research-led design that turns complex products into simple, delightful experiences.',
          deliverables: lines([
            'User flows, wireframes and interactive prototypes',
            'Scalable design systems in Figma',
            'Usability testing and iteration',
          ]),
          technologies: lines(['Figma', 'Wireframing', 'Prototyping', 'Design systems']),
        }),
        obj('expertiseTab', {
          icon: 'database',
          title: 'Database & Search',
          summary: 'Reliable data layers and fast search so your applications stay quick as your data grows.',
          deliverables: lines([
            'Schema design, MySQL tuning and query optimisation',
            'Replication for availability and scale',
            'Full-text and semantic search with Algolia, Typesense and Elasticsearch',
          ]),
          technologies: lines(['MySQL', 'Query optimisation', 'Replication', 'Algolia', 'Typesense', 'Elasticsearch']),
        }),
        obj('expertiseTab', {
          icon: 'cloud',
          title: 'Cloud, DevOps & QA',
          summary: 'Automated delivery pipelines and quality gates that let you release faster with confidence.',
          deliverables: lines([
            'AWS infrastructure on EC2, RDS and S3',
            'Docker, CI/CD and Git-based workflows',
            'Manual and automated QA before every release',
          ]),
          technologies: lines(['AWS (EC2, RDS, S3)', 'Docker', 'CI/CD', 'Git-based workflows', 'Manual and automated QA']),
        }),
      ],
    }),
    obj('featureGridBlock', {
      eyebrow: 'Why Choose Us',
      heading: 'Why Businesses Trust Anusha Web',
      intro: 'We guarantee proven expertise and a perfect aptitude in custom website design.',
      layout: 'inline',
      items: [
        obj('featureItem', {icon: 'box', title: 'Affordable Pricing', text: 'Interactive web services at an affordable rate with no hidden costs.'}),
        obj('featureItem', {icon: 'users', title: 'Skilled Professionals', text: 'A well-trained team of designers and developers for the toughest tasks.'}),
        obj('featureItem', {icon: 'clock', title: 'On-time Delivery', text: 'A proven strategy that guarantees faster results and predictable timelines.'}),
        obj('featureItem', {icon: 'device', title: 'Responsive Everywhere', text: 'Websites that look and work perfectly on phones, tablets and desktops.'}),
        obj('featureItem', {icon: 'search', title: 'Built to Grow', text: 'SEO-friendly foundations that bring traffic and fair sales figures.'}),
        obj('featureItem', {icon: 'headset', title: 'Friendly Support', text: 'Our friendly team answers every question and supports you after launch.'}),
      ],
    }),
    {_type: 'sharedSection', _key: key(), section: {_type: 'reference', _ref: 'section-cta'}},
  ],
}

function row(fields) {
  return obj('serviceRow', {cta: cta('Request a Quote', '/contact'), ...fields})
}

const services = {
  _id: 'page-services',
  _type: 'page',
  title: 'Services',
  slug: {_type: 'slug', current: 'services'},
  seoTitle: 'Services | Anusha Web Solutions',
  seoDescription: 'From web and mobile to AI, LLM and RAG solutions, get interactive services at an affordable rate.',
  pageBuilder: [
    banner(
      'Our Services at a Glance',
      'From web and mobile to AI, LLM and RAG solutions, get interactive services at an affordable rate.',
    ),
    obj('serviceRowsBlock', {
      eyebrow: 'What We Do',
      heading: 'Get Interactive Web Services at an Affordable Rate',
      intro:
        'Anushaweb.com is your one-stop website development halt, which you can check out for any kind of online service. Our services are custom-made to outfit a broad spectrum of clientele.',
      rows: [
        row({
          anchor: 'ai',
          icon: 'brain',
          tags: lines(['LLM', 'RAG', 'AI Agents', 'Vector DB']),
          eyebrow: 'Practical AI for your business',
          title: 'AI, LLM & RAG Solutions',
          body: 'We help businesses turn AI from a buzzword into measurable results. Our team builds LLM-powered applications, chatbots and copilots that understand your business and talk to your customers in natural language.\n\nUsing Retrieval-Augmented Generation (RAG), we connect large language models to your documents, websites and databases, so answers are accurate, up to date and traceable to a source, while your private data stays protected.',
          outcomes: lines([
            'LLM chatbots and copilots',
            'RAG over your own documents and data',
            'AI agents and workflow automation',
            'Prompt engineering and evaluation',
            'Vector search and embeddings',
            'Secure, private deployment',
          ]),
        }),
        row({
          anchor: 'uiux',
          icon: 'bezier-curve',
          tags: lines(['UI Design', 'UX Research', 'Prototyping']),
          eyebrow: 'Design people love to use',
          title: 'UI/UX Professional Design',
          body: 'Our UI/UX designers combine user research, clean visual design and thoughtful interaction to create interfaces that are beautiful and easy to use.\n\nWe design for every screen with consistent design systems, interactive prototypes and usability testing that turn visitors into customers.',
          outcomes: lines(['User research and personas', 'Wireframes and prototypes', 'Visual design systems', 'Usability testing']),
        }),
        row({
          anchor: 'logos',
          icon: 'palette',
          tags: lines(['Logos', 'Templates', 'Branding']),
          eyebrow: 'Brand identity that stands out',
          title: 'Designing Logos and Templates',
          body: 'Through logo designing, we help an organization stand out from the rest by ensuring its individuality and unique identity. Our team combines your necessities, concepts and visualization to creatively emblematize the soul of your organization.\n\nTalking of template designing, we leave no stone unturned to cater you with commendable templates. Great design, drop your text in it and be done with it.',
          outcomes: lines(['Logo and brand identity', 'Website and HTML templates', 'Print-ready artwork', 'Unlimited revisions on concepts']),
        }),
        row({
          anchor: 'web',
          icon: 'laptop-code',
          tags: lines(['Custom Web Apps', 'CMS', 'APIs', 'Maintenance']),
          eyebrow: 'Custom, dynamic websites',
          title: 'Dynamic Website Design and Development',
          body: 'We design and build dynamic, data-driven websites and web applications using the technology that best fits your project, whether that is a modern JavaScript framework, a CMS or a custom back-end with APIs and a database.\n\nOur designers and developers handle everything from brochure sites to multi-functional web portals, ensuring dependable performance and simple, easy-to-use interfaces that grow with your business.',
          outcomes: lines([
            'Right technology for your goals',
            'Fast, secure and scalable builds',
            'Responsive, SEO-friendly pages',
            'Ongoing maintenance and support',
          ]),
        }),
        row({
          anchor: 'mobile',
          icon: 'mobile-screen-button',
          tags: lines(['Android', 'iOS', 'Cross-platform']),
          eyebrow: 'Apps for Android and iOS',
          title: 'Mobile App Development',
          body: 'Take your business into your customers’ pockets with a fast, secure and intuitive mobile app. We design and build apps that connect to your website and back-end systems.\n\nFrom idea and prototype to store launch and updates, our team supports the complete app lifecycle.',
          outcomes: lines(['Android and iOS apps', 'Cross-platform development', 'API and back-end integration', 'App store publishing']),
        }),
        row({
          anchor: 'seo',
          icon: 'chart-line',
          tags: lines(['SEO', 'Analytics', 'Content']),
          eyebrow: 'Be found by the right customers',
          title: 'SEO Services',
          body: 'A beautiful website needs visitors. Our search engine optimization services help your site rank higher, generate traffic and bring in fair sales figures.\n\nWe combine on-page optimization, clean code and quality content to build a long-term foundation for your online growth.',
          outcomes: lines(['On-page SEO and keyword research', 'Speed and technical optimization', 'Content strategy', 'Reporting and analytics']),
        }),
        row({
          anchor: 'devops',
          icon: 'infinity',
          tags: lines(['CI/CD', 'Cloud', 'Docker', 'Monitoring']),
          eyebrow: 'Ship faster, run reliably',
          title: 'DevOps',
          body: 'Our DevOps services bridge development and operations so your releases are quick, repeatable and safe. We automate the build, test and deployment process and keep your infrastructure healthy.\n\nFrom cloud hosting and containers to monitoring, backups and security hardening, we make sure your website or app stays fast and available.',
          outcomes: lines(['CI/CD pipelines', 'Cloud hosting and servers', 'Monitoring and backups', 'Security and performance tuning']),
        }),
        row({
          anchor: 'graphics',
          icon: 'film',
          tags: lines(['Animation', 'Graphics', 'Photoshop']),
          eyebrow: 'Visuals that tell your story',
          title: 'Flash Designing and Graphics',
          body: 'With the web development industry at an all-time high, the consumer-centric nature of graphics has become a powerful way to present a brand. Redefining presentation templates, we enrich your concepts through sound and graphics.\n\nInteractive usage of colors and animated logos helps trigger people’s imagination. Convey your message via visuals and reflect your unique identity.',
          outcomes: lines(['Animated logos and banners', 'Presentation templates', 'Interactive graphics', 'Cutting-edge visual results']),
        }),
        row({
          anchor: 'html',
          icon: 'wand-magic-sparkles',
          tags: lines(['HTML5', 'CSS3', 'jQuery', 'Responsive']),
          eyebrow: 'Modern, interactive front-ends',
          title: 'jQuery & HTML5 Development',
          body: 'Bring your website to life with jQuery sliders, galleries, form validation and smooth animations, backed by clean, semantic HTML5 and CSS3.\n\nWe build fully responsive layouts that load fast and look great on phones, tablets and desktops, converting designs into pixel-perfect websites.',
          outcomes: lines(['Design to HTML5 conversion', 'Responsive and mobile-first', 'Cross-browser compatible', 'jQuery plugins and effects']),
        }),
        row({
          anchor: 'wordpress',
          icon: 'cart-shopping',
          tags: lines(['WordPress', 'CMS', 'eCommerce']),
          eyebrow: 'Sites you can manage yourself',
          title: 'WordPress, CMS & E-Commerce',
          body: 'From WordPress blogs to full e-commerce stores, we build content-managed websites that you can update yourself, with secure checkout and product management.\n\nOur portfolio includes online shops, school and corporate websites, and custom CMS solutions for clients around the world.',
          outcomes: lines(['WordPress themes and plugins', 'Online stores and payments', 'Custom CMS solutions', 'Training and support']),
        }),
      ],
    }),
    servicesProcess,
    obj('faqBlock', {
      eyebrow: 'FAQ',
      heading: 'Frequently Asked Questions',
      intro: 'Quick answers to the questions we hear most often.',
      items: [
        obj('faqItem', {
          question: 'How long does it take to build a website?',
          answer:
            'A typical brochure website takes 2-4 weeks, while custom portals and e-commerce stores take longer depending on features. We share a clear timeline before we start.',
        }),
        obj('faqItem', {
          question: 'Will my website work on mobile phones and tablets?',
          answer: 'Yes. Every website we build is fully responsive and tested on a wide range of devices and browsers.',
        }),
        obj('faqItem', {
          question: 'Can I update the website content myself?',
          answer:
            'Absolutely. We build with WordPress and custom CMS solutions so you can edit text, images and products without any technical knowledge.',
        }),
        obj('faqItem', {
          question: 'Do you provide SEO and maintenance after launch?',
          answer:
            'Yes. We offer SEO services as well as ongoing maintenance and support packages to keep your website secure, fast and up to date.',
        }),
        obj('faqItem', {
          question: 'How much does a website cost?',
          answer:
            'Our services are offered at an affordable rate and priced by scope. Contact us with your requirements and we will send a free, no-obligation quote.',
        }),
      ],
    }),
    {_type: 'sharedSection', _key: key(), section: {_type: 'reference', _ref: 'section-cta'}},
  ],
}

const portfolioPage = {
  _id: 'page-portfolio',
  _type: 'page',
  title: 'Portfolio',
  slug: {_type: 'slug', current: 'portfolio'},
  seoTitle: 'Portfolio | Anusha Web Solutions',
  seoDescription: 'Websites designed and developed for clients in the UK, Europe and Australia.',
  pageBuilder: [
    banner('Websites We Are Proud Of', 'A selection of projects for clients in the UK, Europe and Australia.'),
    obj('portfolioBlock', {
      eyebrow: 'Our Work',
      heading: 'Projects That Speak For Themselves',
      intro: 'Filter by platform or type, and click any project to visit the live website.',
      layout: 'archive',
      includeAll: true,
      showSpotlight: true,
      projects: [],
    }),
  ],
}

const contact = {
  _id: 'page-contact',
  _type: 'page',
  title: 'Contact Us',
  slug: {_type: 'slug', current: 'contact'},
  seoTitle: 'Contact Us | Anusha Web Solutions',
  seoDescription: 'Reach the Anusha Web Solutions team in Kolkata for a free consultation.',
  pageBuilder: [
    banner(
      'Get In Touch',
      'If you have questions or comments, reach us in whichever way is most convenient for you. Our friendly team will answer every question.',
    ),
    obj('contactBlock', {
      eyebrow: 'Contact Info',
      heading: 'Let’s Talk About Your Project',
      intro: 'Ask anything. We usually reply within one business day.',
      channels: [
        obj('contactChannel', {
          icon: 'phone',
          label: 'Phone',
          entries: [
            obj('contactEntry', {text: '033-4005-2193', href: 'tel:+913340052193'}),
            obj('contactEntry', {text: '+91-9051555959', href: 'tel:+919051555959'}),
          ],
        }),
        obj('contactChannel', {
          icon: 'pin',
          label: 'Address',
          entries: [
            obj('contactEntry', {text: '71, Ganesh Ch. Avenue,'}),
            obj('contactEntry', {text: 'Ground Floor, Kolkata - 700013, India'}),
          ],
        }),
        obj('contactChannel', {
          icon: 'mail',
          label: 'Email',
          entries: [obj('contactEntry', {text: 'info@anushaweb.com', href: 'mailto:info@anushaweb.com'})],
        }),
      ],
      hoursTitle: 'Working Hours',
      hours: [
        obj('contactHour', {label: 'Monday - Friday', value: '10:00 AM - 7:00 PM'}),
        obj('contactHour', {label: 'Saturday', value: '10:00 AM - 2:00 PM'}),
        obj('contactHour', {label: 'Sunday', value: 'Closed'}),
      ],
      recipient: 'info@anushaweb.com',
      formTitle: 'Send Us a Message',
      formIntro: 'Fill in the form and we will get back to you shortly.',
      subjects: lines([
        'Website Design & Development',
        'Logo & Template Design',
        'jQuery / HTML5',
        'WordPress / E-Commerce',
        'SEO Services',
        'AI, LLM & RAG',
        'Other',
      ]),
      submitLabel: 'Send Message',
      successMessage: 'Thank you! Your message is ready — we will get back to you shortly.',
      privacyNote: 'Your details are kept private and never shared.',
      mapTitle: 'Visit Our Office in Kolkata',
      mapIntro: 'Drop by for a coffee and a chat about your next project.',
      mapUrl:
        'https://maps.google.com/maps?q=71%20Ganesh%20Chandra%20Avenue%20Kolkata&z=16&output=embed',
    }),
  ],
}

const settings = {
  _id: 'siteSettings',
  _type: 'siteSettings',
  homePage: {_type: 'reference', _ref: 'page-home'},
  siteName: 'Anusha Web Solutions',
  logo: image(logo, 'Anusha Web Solutions'),
  logoLight: image(logoLight, 'Anusha Web Solutions'),
  logoLine: 'ANUSHA WEB SOLUTIONS',
  logoAccent: 'WEB',
  phones: [
    obj('phoneLink', {label: '033-4005-2193', href: 'tel:+913340052193'}),
    obj('phoneLink', {label: '+91-9051555959', href: 'tel:+919051555959'}),
  ],
  email: 'info@anushaweb.com',
  address: '71, Ganesh Ch. Avenue, Ground Floor, Kolkata - 700013, India',
  navLinks: [
    link('Home', '/'),
    link('About Us', '/about'),
    link('Services', '/services'),
    link('Portfolio', '/portfolio'),
    link('Contact Us', '/contact'),
  ],
  quoteLabel: 'Get a Quote',
  quoteHref: '/contact',
  footerBlurb:
    'The complete web solution for you and your business. Professional web programming, website design and SEO services from Kolkata, delivered to clients across the globe.',
  footerCompanyTitle: 'Quick Links',
  footerCompany: [
    link('Home', '/'),
    link('About Us', '/about'),
    link('Services', '/services'),
    link('Portfolio', '/portfolio'),
    link('Contact Us', '/contact'),
  ],
  footerServicesTitle: 'Our Services',
  footerServices: [
    link('AI, LLM & RAG', '/services#ai'),
    link('UI/UX Design', '/services#uiux'),
    link('Web Design', '/services#logos'),
    link('Web Development', '/services#web'),
    link('Mobile App Development', '/services#mobile'),
    link('SEO Services', '/services#seo'),
    link('DevOps', '/services#devops'),
  ],
  footerContactTitle: 'Contact Us',
  newsletterPlaceholder: 'Your email address',
  copyright: 'Copyright © {year} Anusha Web Solutions. All rights reserved.',
  credit: 'Designed & developed in Kolkata, India',
}

console.log('Writing documents…')
for (const doc of projectDocs) await save(doc)
await save({_id: 'section-engagement', _type: 'section', title: 'Engagement models', blocks: [engagement]})
await save({_id: 'section-process', _type: 'section', title: 'Process', blocks: [process]})
await save({_id: 'section-cta', _type: 'section', title: 'Closing call to action', blocks: [closing]})
for (const doc of [home, about, services, portfolioPage, contact, settings]) await save(doc)
console.log('Published Anusha Web Solutions content.')
