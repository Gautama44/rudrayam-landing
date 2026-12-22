export const ASSISTANT_NAME = 'RudrayamX Discovery Assistant'
export const QUALIFICATION = 'Public information only; exact scope is reviewed during discovery.'
export const HUMAN_REVIEW = 'I can help prepare the right discovery context. A RudrayamX specialist should review the exact scope, integration, commercial, legal, privacy, or security requirement before any commitment.'
export const COMPANY_RESPONSE = 'A RudrayamX specialist can provide the appropriate company overview for your requirements.'
export const ERP_RESPONSE = 'The exact connector, data flow and implementation scope are reviewed with the technical team during discovery.'
export const PUBLIC_GYAN_BOUNDARY = 'This public assistant cannot lock a live deal, sign a contract, or mutate authoritative GYAN records. Any handoff remains a draft for human review.'
export const UNVERIFIED_PUBLIC_LABEL = 'Unverified public inventory:'
export const PROHIBITED_MUTATION_RESPONSE = `I cannot perform or represent a live deal lock, signed contract, or authoritative GYAN mutation from this public widget. ${HUMAN_REVIEW} ${PUBLIC_GYAN_BOUNDARY}`

export const quickActionIds = [
  'industry',
  'packaging',
  'production',
  'erp',
  'discovery',
  'specialist',
]

export const discoveryQuestions = [
  { key: 'industry', field: 'vertical', prompt: 'chatbot.questionIndustry' },
  { key: 'country', field: 'country', prompt: 'chatbot.questionCountry' },
  { key: 'role', field: 'role', prompt: 'chatbot.questionRole' },
  { key: 'plantCount', field: 'plantCount', prompt: 'chatbot.questionPlantCount' },
  { key: 'systems', field: 'currentSystems', prompt: 'chatbot.questionSystems' },
  { key: 'challenge', field: 'primaryChallenge', prompt: 'chatbot.questionChallenge' },
  { key: 'modules', field: 'modules', prompt: 'chatbot.questionModules' },
  { key: 'timeline', field: 'timeline', prompt: 'chatbot.questionTimeline' },
]

const highRiskPattern = /\b(price|pricing|quote|discount|invoice|payment|contract|signed contract|roi|saving|savings|yield|guarantee|guaranteed|certif|compliance|audit|security|incident|privacy|delete|deletion|legal|crm|lead|ticket|email|whatsapp|live customer|deal lock|lock a deal|deployment|sap|oracle|tally|dynamics|connector|api)\b/i
const prohibitedMutationPattern = /\b(live deal lock|lock (?:the )?deal|signed contract|sign (?:the )?contract|authoritative gyan|mutate (?:gyan|records?)|write to gyan|create a deal|close the deal)\b/i

export const detectIntent = (text = '') => {
  const value = text.toLowerCase()
  if (/company|overview|about rudrayam|who are you|what is rudrayam/.test(value)) return 'company'
  if (/packaging|mes/.test(value)) return 'packaging'
  if (/industrial intelligence|research|evidence|opportunit/.test(value)) return 'intelligence'
  if (/erp|oracle|sap|tally|dynamics|integration|connector|system/.test(value)) return 'erp'
  if (/quality|trace|batch|qr/.test(value)) return 'traceability'
  if (/inventory|warehouse|stock|dispatch/.test(value)) return 'inventory'
  if (/production|plant|manufactur|execution|schedule|planning/.test(value)) return 'production'
  if (/industry|fmcg|automotive|pharma|medical|food|chemical|steel|textile|electronics|plastic|paper|rubber|semiconductor|aerospace/.test(value)) return 'industry'
  if (/price|pricing|quote|discount|invoice|payment|commercial|contract|roi|saving|yield|timeline|guarantee/.test(value)) return 'human'
  if (/security|compliance|certif|privacy|delete|legal|incident/.test(value)) return 'human'
  if (/support|help|contact|sales|demo|specialist|discovery/.test(value)) return 'contact'
  return 'unknown'
}

export const isHumanReviewTopic = (text = '') => highRiskPattern.test(text)
export const isProhibitedPublicMutation = (text = '') => prohibitedMutationPattern.test(text)

export const getPageContext = (pathname = '/') => {
  if (pathname.startsWith('/industries/')) return { type: 'industry', slug: pathname.split('/')[2] }
  if (pathname.startsWith('/solutions/')) return { type: 'solution', slug: pathname.split('/')[2] }
  if (pathname === '/manufacturing-os') return { type: 'platform', slug: 'manufacturing-os' }
  if (pathname === '/privacy' || pathname === '/terms' || pathname === '/data-deletion') return { type: 'legal', slug: pathname.slice(1) }
  if (pathname === '/404') return { type: 'not-found', slug: '' }
  return { type: 'home', slug: '' }
}

export const safeContactAction = () => {
  window.dispatchEvent(new CustomEvent('rudrayamx:chatbot-contact-intent'))
}

export const buildPrefill = (answers = {}) => ({
  country: answers.country || '',
  region: answers.region || '',
  vertical: answers.vertical || '',
  role: answers.role || '',
  plantCount: answers.plantCount || '',
  timeline: answers.timeline || '',
  currentSystems: answers.currentSystems || '',
  primaryChallenge: answers.primaryChallenge || '',
  modules: Array.isArray(answers.modules) ? answers.modules : [],
  requestContext: answers.requestContext || '',
})

export const inventoryForIntent = (inventory, intent) => {
  const terms = {
    packaging: ['packaging', 'mes'],
    intelligence: ['intelligence', 'evidence', 'research'],
    erp: ['erp', 'cloud', 'integration'],
    traceability: ['trace', 'quality', 'qr', 'batch'],
    inventory: ['inventory', 'warehouse', 'dispatch'],
    production: ['production', 'manufacturing', 'planning'],
    industry: ['industry'],
    contact: ['contact', 'discovery'],
  }[intent] || []
  return inventory.filter((item) => terms.some((term) => `${item.id} ${item.title} ${item.exactSourceText}`.toLowerCase().includes(term))).slice(0, 3)
}
