import React, { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { COUNTRIES, VERTICALS } from '../../lib/marketRegistry'

const findCode = (value, items) => {
  const clean = String(value || '').trim().toLowerCase()
  return items.find((item) => [item.code, item.id, item.slug, item.name].some((candidate) => String(candidate || '').toLowerCase() === clean))?.code || items.find((item) => [item.id, item.slug, item.name].some((candidate) => String(candidate || '').toLowerCase() === clean))?.id || ''
}

const DiscoverySummary = ({ answers, unanswered, routeContext, onEdit, onClear, onPrefill, onSpecialist, onHandoff }) => {
  const { t } = useTranslation()
  const rows = [['vertical', 'chatbot.summaryIndustry'], ['country', 'chatbot.summaryCountry'], ['role', 'chatbot.summaryRole'], ['plantCount', 'chatbot.summaryPlantCount'], ['primaryChallenge', 'chatbot.summaryChallenge'], ['currentSystems', 'chatbot.summarySystems'], ['modules', 'chatbot.summaryModules'], ['timeline', 'chatbot.summaryTimeline']]
  const value = (key) => Array.isArray(answers[key]) ? answers[key].join(', ') : answers[key] || t('chatbot.notProvided')
  const routeParts = String(routeContext?.marketCellId || '').split(':')
  const [fields, setFields] = useState(() => ({
    firstName: '',
    lastName: '',
    companyName: '',
    businessEmail: '',
    role: answers.role || 'Operations review',
    countryCode: routeParts[0] || findCode(answers.country, COUNTRIES),
    industryCode: routeParts[1] || findCode(answers.vertical, VERTICALS),
    privacyAcknowledged: false,
    consentToRespond: false,
  }))
  const [handoffStatus, setHandoffStatus] = useState(null)
  const [submitting, setSubmitting] = useState(false)
  const update = (event) => setFields((current) => ({ ...current, [event.target.name]: event.target.type === 'checkbox' ? event.target.checked : event.target.value }))
  const submitHandoff = async (event) => {
    event.preventDefault()
    if (submitting || typeof onHandoff !== 'function') return
    setSubmitting(true)
    setHandoffStatus(null)
    const result = await onHandoff(fields)
    setHandoffStatus(result)
    setSubmitting(false)
  }
  const statusText = handoffStatus?.ok
    ? 'Discovery brief accepted for human review. No account, contract, deal lock, or authoritative GYAN mutation was created.'
    : handoffStatus?.code === 'DUPLICATE_SUBMISSION_IN_FLIGHT'
      ? 'A discovery brief is already being submitted. Please wait.'
      : handoffStatus?.code === 'NETWORK_ERROR' || handoffStatus?.code === 'NETWORK_UNAVAILABLE'
        ? 'The handoff outcome could not be confirmed. Please use the Contact form before trying again.'
        : handoffStatus
          ? 'The discovery brief was not submitted. Review the required fields and consent, then try again.'
          : ''
  return <section className="chatbot-summary" aria-labelledby="chatbot-summary-title"><h3 id="chatbot-summary-title">{t('chatbot.discoveryBrief')}</h3><p className="chatbot-summary-unanswered">{t('chatbot.summaryReady')}</p>{rows.map(([key, label]) => <div className="chatbot-summary-row" key={key}><span>{t(label)}</span><strong>{value(key)}</strong></div>)}{unanswered.length > 0 && <p className="chatbot-summary-unanswered">{t('chatbot.summaryUnanswered')}: {unanswered.join(', ')}</p>}<div className="chatbot-summary-actions"><button type="button" onClick={onEdit}>{t('chatbot.editAnswers')}</button><button type="button" onClick={onClear}>{t('chatbot.clearConversation')}</button><button type="button" onClick={onPrefill}>{t('chatbot.prefillContact')}</button><button type="button" className="chatbot-primary-action" onClick={onSpecialist}>{t('chatbot.talkToSpecialist')}</button></div><form className="chatbot-handoff" onSubmit={submitHandoff}><h4>Send this discovery brief for human review</h4><p className="chatbot-summary-unanswered">Required identity and consent are collected only for this reviewed inquiry. The public widget cannot lock a deal, sign a contract, or mutate authoritative GYAN records.</p><div className="chatbot-handoff-grid"><label>First name<input name="firstName" value={fields.firstName} onChange={update} autoComplete="given-name" required maxLength="80" /></label><label>Last name<input name="lastName" value={fields.lastName} onChange={update} autoComplete="family-name" required maxLength="80" /></label><label>Company<input name="companyName" value={fields.companyName} onChange={update} autoComplete="organization" required maxLength="160" /></label><label>Business email<input name="businessEmail" type="email" value={fields.businessEmail} onChange={update} autoComplete="email" required maxLength="254" /></label><label>Country<select name="countryCode" value={fields.countryCode} onChange={update} required><option value="">Select country</option>{COUNTRIES.map((country) => <option key={country.code} value={country.code}>{country.name}</option>)}</select></label><label>Industry<select name="industryCode" value={fields.industryCode} onChange={update} required><option value="">Select industry</option>{VERTICALS.map((vertical) => <option key={vertical.id} value={vertical.id}>{vertical.name}</option>)}</select></label></div><label>Role<input name="role" value={fields.role} onChange={update} required maxLength="80" /></label><label className="chatbot-handoff-check"><input type="checkbox" name="privacyAcknowledged" checked={fields.privacyAcknowledged} onChange={update} required /> I acknowledge the privacy notice.</label><label className="chatbot-handoff-check"><input type="checkbox" name="consentToRespond" checked={fields.consentToRespond} onChange={update} required /> I consent to RudrayamX responding to this inquiry.</label><button type="submit" className="chatbot-primary-action" disabled={submitting}>{submitting ? 'Submitting for review…' : 'Send discovery brief for human review'}</button>{statusText && <p className="chatbot-handoff-status" role="status" aria-live="polite">{statusText}</p>}</form></section>
}

export default DiscoverySummary
