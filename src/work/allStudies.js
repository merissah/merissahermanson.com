import studies from './studies'
import upcoming from './upcoming'

// Every study the /work/ app shows. Details that must stay out of the public
// git repo (a real title, a thumbnail) can be set in src/work/private/studies.js
// (git-ignored), keyed by slug: export default { navigation: { title: '...' } }
const overrides = Object.values(import.meta.glob('./private/studies.js', { eager: true, import: 'default' }))[0] || {}

// An override can also set order (lower comes first on /work/).
export default [...studies, ...upcoming]
  .map((study, i) => ({ order: i + 1, ...study, ...overrides[study.slug] }))
  .sort((a, b) => a.order - b.order)
