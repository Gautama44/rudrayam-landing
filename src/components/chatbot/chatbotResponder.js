import inventory from '../../../docs/chatbot/KNOWLEDGE_INVENTORY.json'
import { industries, solutions } from '../../data/siteData'
import { COMPANY_RESPONSE, ERP_RESPONSE, HUMAN_REVIEW, PROHIBITED_MUTATION_RESPONSE, PUBLIC_GYAN_BOUNDARY, QUALIFICATION, UNVERIFIED_PUBLIC_LABEL, detectIntent, getPageContext, inventoryForIntent, isHumanReviewTopic, isProhibitedPublicMutation } from '../../data/chatbotPolicy'
import { buildChatbotRouteContext } from '../../lib/chatbotContext'

const flagshipIndustry = industries.find((item) => item.name === 'Packaging') || industries[0]

export const buildResponderPrompt = (text, routeContext = {}) => ({
  text: String(text || '').trim().slice(0, 2000),
  routeContext: buildChatbotRouteContext(routeContext),
})

const resultWithContext = (result, routeContext) => ({ ...result, routeContext, publicBoundary: PUBLIC_GYAN_BOUNDARY })

export const respondToMessage = (text, routeContext = {}) => {
  const prompt = buildResponderPrompt(text, typeof routeContext === 'string' ? { pathname: routeContext } : routeContext)
  const intent = detectIntent(prompt.text)
  if (isProhibitedPublicMutation(prompt.text)) return resultWithContext({ text: PROHIBITED_MUTATION_RESPONSE, intent: 'human', source: null }, prompt.routeContext)
  if (isHumanReviewTopic(prompt.text) || intent === 'human') return resultWithContext({ text: `${HUMAN_REVIEW} ${PUBLIC_GYAN_BOUNDARY}`, intent, source: null }, prompt.routeContext)
  if (intent === 'company') return resultWithContext({ text: `${COMPANY_RESPONSE} ${QUALIFICATION} ${PUBLIC_GYAN_BOUNDARY}`, intent, source: null, contact: true }, prompt.routeContext)
  if (intent === 'erp') return resultWithContext({ text: `${ERP_RESPONSE} ${QUALIFICATION} ${PUBLIC_GYAN_BOUNDARY}`, intent, source: inventory.find((item) => item.id === 'platform.erp-cloud') }, prompt.routeContext)
  if (intent === 'contact') return resultWithContext({ text: `I can help prepare discovery context. ${QUALIFICATION} ${PUBLIC_GYAN_BOUNDARY}`, intent, source: inventory.find((item) => item.id === 'contact.form-pending'), contact: true }, prompt.routeContext)
  const matches = inventoryForIntent(inventory, intent)
  const context = getPageContext(prompt.routeContext.pathname)
  const pageHint = context.type === 'industry' ? 'I can use the current industry page as context. ' : context.type === 'solution' ? 'I can use the current solution page as context. ' : ''
  if (matches.length) return resultWithContext({ text: `${UNVERIFIED_PUBLIC_LABEL} ${pageHint}${matches[0].safeResponse} ${QUALIFICATION} ${PUBLIC_GYAN_BOUNDARY}`, intent, source: matches[0] }, prompt.routeContext)
  return resultWithContext({ text: `I’m not certain from the approved public inventory. I can help prepare the right discovery context, or take you to Contact for human review. ${QUALIFICATION} ${PUBLIC_GYAN_BOUNDARY}`, intent: 'unknown', source: null, contact: true }, prompt.routeContext)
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
