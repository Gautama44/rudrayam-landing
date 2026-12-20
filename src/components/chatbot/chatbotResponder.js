import inventory from '../../../docs/chatbot/KNOWLEDGE_INVENTORY.json'
import { industries, solutions } from '../../data/siteData'
import { COMPANY_RESPONSE, ERP_RESPONSE, HUMAN_REVIEW, QUALIFICATION, detectIntent, getPageContext, inventoryForIntent, isHumanReviewTopic } from '../../data/chatbotPolicy'

const flagshipIndustry = industries.find((item) => item.name === 'Packaging') || industries[0]

export const respondToMessage = (text, pathname = '/') => {
  const intent = detectIntent(text)
  if (isHumanReviewTopic(text) || intent === 'human') return { text: HUMAN_REVIEW, intent, source: null }
  if (intent === 'company') return { text: `${COMPANY_RESPONSE} ${QUALIFICATION}`, intent, source: null, contact: true }
  if (intent === 'erp') return { text: `${ERP_RESPONSE} ${QUALIFICATION}`, intent, source: inventory.find((item) => item.id === 'platform.erp-cloud') }
  if (intent === 'contact') return { text: `I can help prepare discovery context. ${QUALIFICATION}`, intent, source: inventory.find((item) => item.id === 'contact.form-pending'), contact: true }
  const matches = inventoryForIntent(inventory, intent)
  const context = getPageContext(pathname)
  const pageHint = context.type === 'industry' ? 'I can use the current industry page as context. ' : context.type === 'solution' ? 'I can use the current solution page as context. ' : ''
  if (matches.length) return { text: `${pageHint}${matches[0].safeResponse} ${QUALIFICATION}`, intent, source: matches[0] }
  return { text: `I’m not certain from the approved public inventory. I can help prepare the right discovery context, or take you to Contact for human review. ${QUALIFICATION}`, intent: 'unknown', source: null, contact: true }
}

export const sourceHref = (item, pathname = '/') => {
  if (!item) return ''
  if (item.id.startsWith('industry.')) {
    const currentIndustry = pathname.startsWith('/industries/') ? pathname.split('/')[2] : ''
    const validIndustry = industries.find((industry) => industry.slug === currentIndustry) || flagshipIndustry
    return validIndustry ? `/industries/${validIndustry.slug}` : '/#industries'
  }
  if (item.id.startsWith('platform.')) {
    const validSolution = solutions.find((solution) => solution.title === item.title) || solutions.find((solution) => item.title.includes(solution.title) || solution.title.includes(item.title))
    return validSolution ? `/solutions/${validSolution.slug}` : '/#products'
  }
  if (item.id.startsWith('capability.')) return '/#features'
  if (item.id.startsWith('delivery.') || item.id.startsWith('security.') || item.id.startsWith('company.')) return '/'
  if (item.id.startsWith('legal.')) return item.id.includes('deletion') ? '/data-deletion' : item.id.includes('terms') ? '/terms' : '/privacy'
  if (item.id.startsWith('faq.') || item.id.startsWith('contact.') || item.id.startsWith('cta.')) return '/#contact'
  return '/'
}
