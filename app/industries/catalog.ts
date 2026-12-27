import { INDUSTRIES } from '@/lib/constants'

const workflows: Record<string, string> = {
  manufacturing: 'Plan production and track materials through each work order.',
  retail: 'Keep store and warehouse stock in sync with every sale.',
  healthcare: 'Connect patient records, pharmacy stock and billing.',
  education: 'Track enrolment, courses and fees for each student.',
  logistics: 'Schedule vehicles and invoice customers for deliveries.',
  'oil-gas': 'Track equipment, inspections and stock across sites.',
  trading: 'Follow purchases, deliveries and margins on each order.',
  construction: 'Compare labour and material costs with the project budget.',
  'financial-services': 'Reconcile accounts and prepare financial reports.',
}

// Keep the same photo and label across the directory and individual pages.
const localPhotos = new Set(['retail', 'healthcare', 'education', 'logistics', 'trading', 'construction'])
export const industries = INDUSTRIES.map(({ id, name, bgImage, coreModules, description }) => ({
  id, name: name.replace(/ ERP$/, ''),
  image: localPhotos.has(id) ? `/industries/${id}.webp` : bgImage,
  modules: coreModules.map(module => module.name),
  caption: workflows[id] ?? description,
}))
