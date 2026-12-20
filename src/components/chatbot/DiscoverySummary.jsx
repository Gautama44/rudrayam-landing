import React from 'react'
import { useTranslation } from 'react-i18next'

const DiscoverySummary = ({ answers, unanswered, onEdit, onClear, onPrefill, onSpecialist }) => {
  const { t } = useTranslation()
  const rows = [['vertical', 'chatbot.summaryIndustry'], ['country', 'chatbot.summaryCountry'], ['role', 'chatbot.summaryRole'], ['plantCount', 'chatbot.summaryPlantCount'], ['primaryChallenge', 'chatbot.summaryChallenge'], ['currentSystems', 'chatbot.summarySystems'], ['modules', 'chatbot.summaryModules'], ['timeline', 'chatbot.summaryTimeline']]
  const value = (key) => Array.isArray(answers[key]) ? answers[key].join(', ') : answers[key] || t('chatbot.notProvided')
  return <section className="chatbot-summary" aria-labelledby="chatbot-summary-title"><h3 id="chatbot-summary-title">{t('chatbot.discoveryBrief')}</h3><p className="chatbot-summary-unanswered">{t('chatbot.summaryReady')}</p>{rows.map(([key, label]) => <div className="chatbot-summary-row" key={key}><span>{t(label)}</span><strong>{value(key)}</strong></div>)}{unanswered.length > 0 && <p className="chatbot-summary-unanswered">{t('chatbot.summaryUnanswered')}: {unanswered.join(', ')}</p>}<div className="chatbot-summary-actions"><button type="button" onClick={onEdit}>{t('chatbot.editAnswers')}</button><button type="button" onClick={onClear}>{t('chatbot.clearConversation')}</button><button type="button" onClick={onPrefill}>{t('chatbot.prefillContact')}</button><button type="button" className="chatbot-primary-action" onClick={onSpecialist}>{t('chatbot.talkToSpecialist')}</button></div></section>
}
export default DiscoverySummary
