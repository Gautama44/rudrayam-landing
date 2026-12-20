import React from 'react'
import { useTranslation } from 'react-i18next'

const starters = [['context', 'chatbot.starter.context', 'chatbot.starter.contextDesc'], ['readiness', 'chatbot.starter.readiness', 'chatbot.starter.readinessDesc'], ['specialist', 'chatbot.starter.specialist', 'chatbot.starter.specialistDesc']]
const chips = [['planning', 'chatbot.workspace.planning'], ['quality', 'chatbot.workspace.quality'], ['erp', 'chatbot.workspace.erp'], ['discovery', 'chatbot.workspace.discovery']]
const followup = [['packaging', 'chatbot.quick.packaging'], ['production', 'chatbot.quick.production'], ['erp', 'chatbot.quick.erp']]
const ArrowIcon = () => <svg aria-hidden="true" viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="m6 3 5 5-5 5" /></svg>
const IntentIcon = ({ name }) => { const paths = { planning: <><rect x="3" y="4" width="10" height="9" rx="1" /><path d="M5 2v3M11 2v3M5 8h2M9 8h2M5 11h2" /></>, quality: <><path d="m8 2 5 2v4c0 3-2 5-5 6-3-1-5-3-5-6V4l5-2Z" /><path d="m5.5 8 1.6 1.6L10.8 6" /></>, erp: <><path d="m8 2 5 2-5 2-5-2 5-2Z" /><path d="m3 7 5 2 5-2M3 10l5 2 5-2M3 4v7" /></>, discovery: <><circle cx="8" cy="8" r="5" /><circle cx="8" cy="8" r="1.5" /><path d="M8 1v3M8 12v3M1 8h3M12 8h3" /></> }; return <svg aria-hidden="true" className="chatbot-intent-icon" viewBox="0 0 16 16" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">{paths[name] || paths.discovery}</svg> }

const ChatbotQuickActions = ({ compact = false, onSelect }) => {
  const { t } = useTranslation()
  if (compact) return <div className="chatbot-context-chips" aria-label={t('chatbot.quickActions')}>{followup.map(([id, key]) => <button type="button" key={id} onClick={() => onSelect(id)}>{t(key)}<span aria-hidden="true"><ArrowIcon /></span></button>)}</div>
  return <div className="chatbot-workspace-chips" aria-label={t('chatbot.quickActions')}>{chips.map(([id, key]) => <button type="button" key={id} onClick={() => onSelect(id)}><span className="chatbot-intent-label"><IntentIcon name={id} />{t(key)}</span><span className="chatbot-intent-chevron" aria-hidden="true"><ArrowIcon /></span></button>)}</div>
}
export default ChatbotQuickActions
