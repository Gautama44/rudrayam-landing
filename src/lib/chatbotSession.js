export const CHATBOT_SESSION_KEY = 'rudrayamx-chatbot-session-v1'
const MAX_MESSAGES = 80
const MAX_TEXT_LENGTH = 4000

const storageOrNull = (storage) => {
  try {
    return storage || (typeof window !== 'undefined' ? window.sessionStorage : null)
  } catch {
    return null
  }
}

const safeMessage = (message) => {
  if (!message || !['user', 'assistant'].includes(message.role)) return null
  const text = String(message.text || '').normalize('NFKC').slice(0, MAX_TEXT_LENGTH)
  if (!text.trim()) return null
  const source = message.source && typeof message.source === 'object'
    ? { id: String(message.source.id || '').slice(0, 160), title: String(message.source.title || '').slice(0, 240) }
    : null
  return { id: String(message.id || `${Date.now()}-${Math.random()}`).slice(0, 160), role: message.role, text, source }
}

const safeDraft = (draft) => {
  if (!draft || typeof draft !== 'object' || Array.isArray(draft)) return {}
  return Object.fromEntries(Object.entries(draft).slice(0, 32).map(([key, value]) => [
    String(key).slice(0, 64),
    Array.isArray(value) ? value.slice(0, 20).map((item) => String(item).slice(0, 240)) : String(value ?? '').slice(0, 1000),
  ]))
}

export function readChatbotSession(storage) {
  const target = storageOrNull(storage)
  if (!target) return null
  try {
    const parsed = JSON.parse(target.getItem(CHATBOT_SESSION_KEY) || 'null')
    if (!parsed || parsed.version !== 1) return null
    const messages = Array.isArray(parsed.messages) ? parsed.messages.map(safeMessage).filter(Boolean).slice(-MAX_MESSAGES) : []
    return {
      messages,
      discoveryDraft: safeDraft(parsed.discoveryDraft),
      flowIndex: Number.isInteger(parsed.flowIndex) && parsed.flowIndex >= -1 ? parsed.flowIndex : -1,
      summaryVisible: parsed.summaryVisible === true,
      starterChosen: parsed.starterChosen === true,
    }
  } catch {
    return null
  }
}

export function writeChatbotSession(value, storage) {
  const target = storageOrNull(storage)
  if (!target) return false
  try {
    target.setItem(CHATBOT_SESSION_KEY, JSON.stringify({
      version: 1,
      messages: (value.messages || []).map(safeMessage).filter(Boolean).slice(-MAX_MESSAGES),
      discoveryDraft: safeDraft(value.discoveryDraft),
      flowIndex: Number.isInteger(value.flowIndex) ? value.flowIndex : -1,
      summaryVisible: value.summaryVisible === true,
      starterChosen: value.starterChosen === true,
    }))
    return true
  } catch {
    return false
  }
}

export function clearChatbotSession(storage) {
  const target = storageOrNull(storage)
  if (!target) return false
  try {
    target.removeItem(CHATBOT_SESSION_KEY)
    return true
  } catch {
    return false
  }
}
