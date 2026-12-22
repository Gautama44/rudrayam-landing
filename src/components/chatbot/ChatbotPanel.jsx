import React, { useEffect, useMemo, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { buildPrefill, discoveryQuestions } from '../../data/chatbotPolicy'
import { buildChatbotRouteContext } from '../../lib/chatbotContext'
import { createGyanCorrelationId, submitGyanDiscoveryHandoff } from '../../lib/gyanInboundClient'
import { clearChatbotSession, readChatbotSession, writeChatbotSession } from '../../lib/chatbotSession'
import { PRICING_VERSION } from '../../lib/marketRegistry'
import { trackChatbotAnalyticsEvent } from '../../lib/analytics'
import { scrollToSection } from '../../utils/scrollToSection'
import { respondToMessage } from './chatbotResponder'
import { industries, solutions } from '../../data/siteData'
import ChatbotMessage from './ChatbotMessage'
import ChatbotQuickActions from './ChatbotQuickActions'
import DiscoverySummary from './DiscoverySummary'

const makeMessage = (role, text, source = null) => ({ id: `${Date.now()}-${Math.random()}`, role, text, source })
const ChatThemeIcon = ({ dark }) => <svg aria-hidden="true" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{dark ? <><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" /></> : <><path d="M20.5 14.7A8 8 0 0 1 9.3 3.5 8.5 8.5 0 1 0 20.5 14.7Z" /></>}</svg>
const MoveHandleIcon = () => <svg aria-hidden="true" viewBox="0 0 18 18" width="16" height="16" fill="currentColor"><circle cx="5" cy="4" r="1.3" /><circle cx="13" cy="4" r="1.3" /><circle cx="5" cy="9" r="1.3" /><circle cx="13" cy="9" r="1.3" /><circle cx="5" cy="14" r="1.3" /><circle cx="13" cy="14" r="1.3" /></svg>

const ChatbotPanel = ({ variant = 'workspace', onClose, launcherRef, isClosing = false, popupStyle, onDragStart, onResetPosition, chatTheme, onToggleChatTheme, isPositioned = false }) => {
  const { t, i18n } = useTranslation()
  const { pathname } = useLocation()
  const panelRef = useRef(null)
  const inputRef = useRef(null)
  const storedSession = useRef(readChatbotSession()).current
  const openingMessage = t('chatbot.workspaceWelcome')
  const routeContext = useMemo(() => buildChatbotRouteContext({ pathname, locale: i18n.resolvedLanguage || i18n.language }), [pathname, i18n.language, i18n.resolvedLanguage])
  const [messages, setMessages] = useState(() => storedSession?.messages?.length ? storedSession.messages : [makeMessage('assistant', openingMessage)])
  const [input, setInput] = useState('')
  const [flowIndex, setFlowIndex] = useState(() => Math.min(storedSession?.flowIndex ?? -1, discoveryQuestions.length - 1))
  const [answers, setAnswers] = useState(() => storedSession?.discoveryDraft || {})
  const [summaryVisible, setSummaryVisible] = useState(() => storedSession?.summaryVisible === true)
  const [starterChosen, setStarterChosen] = useState(() => storedSession?.starterChosen === true)
  const [menuOpen, setMenuOpen] = useState(false)
  const currentQuestion = flowIndex >= 0 ? discoveryQuestions[flowIndex] : null
  const unanswered = useMemo(() => discoveryQuestions.filter((question) => !answers[question.field]).map((question) => t(question.prompt)), [answers, t])
  const phase = summaryVisible ? 2 : starterChosen ? 1 : 0
  const viewingContext = useMemo(() => { if (pathname.startsWith('/solutions/')) return solutions.find((item) => item.slug === pathname.split('/')[2])?.shortTitle || solutions.find((item) => item.slug === pathname.split('/')[2])?.title; if (pathname.startsWith('/industries/')) return industries.find((item) => item.slug === pathname.split('/')[2])?.name; return '' }, [pathname])

  useEffect(() => { writeChatbotSession({ messages, discoveryDraft: answers, flowIndex, summaryVisible, starterChosen }) }, [messages, answers, flowIndex, summaryVisible, starterChosen])
  useEffect(() => { inputRef.current?.focus() }, [])
  useEffect(() => { const key = (event) => { if (event.key === 'Escape') return onClose(); if (event.key !== 'Tab' || !panelRef.current) return; const list = [...panelRef.current.querySelectorAll('button,input,textarea,a[href]')].filter((item) => !item.disabled); if (!list.length) return; if (event.shiftKey && document.activeElement === list[0]) { event.preventDefault(); list[list.length - 1].focus() } else if (!event.shiftKey && document.activeElement === list[list.length - 1]) { event.preventDefault(); list[0].focus() } }; document.addEventListener('keydown', key); return () => document.removeEventListener('keydown', key) }, [onClose])
  useEffect(() => () => launcherRef.current?.focus(), [launcherRef])

  const appendMessages = (nextMessages) => setMessages((current) => [...current, ...nextMessages].filter((message) => message?.text?.trim()).slice(-80))
  const addAssistant = (result) => { appendMessages([makeMessage('assistant', result.text, result.source)]); trackChatbotAnalyticsEvent('chatbot_message', routeContext, { role: 'assistant', intent: result.intent || 'unknown' }) }
  const sendFreeform = (text, intentText = text) => { const clean = text.trim(); if (!clean) return; setStarterChosen(true); appendMessages([makeMessage('user', clean)]); trackChatbotAnalyticsEvent('chatbot_message', routeContext, { role: 'user', intent: intentText.slice(0, 80) }); const result = respondToMessage(intentText, routeContext); window.setTimeout(() => addAssistant(result), 0) }
  const startDiscovery = (starter = 'context') => { setStarterChosen(true); setAnswers({}); setSummaryVisible(false); setFlowIndex(0); trackChatbotAnalyticsEvent('chatbot_discovery_started', routeContext, { starter }); const reflection = starter === 'readiness' ? t('chatbot.reflection.readiness') : t('chatbot.reflection.context'); appendMessages([makeMessage('user', t(`chatbot.starter.${starter}`)), makeMessage('assistant', `${reflection} ${t(discoveryQuestions[0].prompt)}`)]) }
  const topicQuestion = (id) => { const questions = { planning: 'chatbot.topicQuestion.planning', quality: 'chatbot.topicQuestion.quality', erp: 'chatbot.topicQuestion.erp' }; setStarterChosen(true); appendMessages([makeMessage('user', t(`chatbot.workspace.${id}`)), makeMessage('assistant', t(questions[id]))]) }
  const resizeInput = (element) => { element.style.height = 'auto'; const maxHeight = 96; element.style.height = `${Math.min(element.scrollHeight, maxHeight)}px`; element.style.overflowY = element.scrollHeight > maxHeight ? 'auto' : 'hidden' }
  const submitInput = (event) => {
    event.preventDefault()
    const clean = input.trim()
    if (!clean) return
    setInput('')
    if (inputRef.current) { inputRef.current.style.height = '44px'; inputRef.current.style.overflowY = 'hidden' }
    if (currentQuestion) {
      const nextAnswers = { ...answers, [currentQuestion.field]: currentQuestion.key === 'modules' ? clean.split(',').map((value) => value.trim()).filter(Boolean) : clean }
      setAnswers(nextAnswers)
      trackChatbotAnalyticsEvent('chatbot_draft_updated', routeContext, { field: currentQuestion.field })
      if (flowIndex === discoveryQuestions.length - 1) { setFlowIndex(-1); setSummaryVisible(true); appendMessages([makeMessage('user', clean), makeMessage('assistant', t('chatbot.summaryReady'))]) } else { const next = discoveryQuestions[flowIndex + 1]; setFlowIndex(flowIndex + 1); appendMessages([makeMessage('user', clean), makeMessage('assistant', t(next.prompt))]) }
      return
    }
    sendFreeform(clean)
  }
  const handleInputKeyDown = (event) => { if (event.key === 'Enter' && !event.shiftKey) { event.preventDefault(); submitInput(event) } }
  const quickAction = (id) => { if (id === 'context' || id === 'readiness' || id === 'discovery') return startDiscovery(id === 'discovery' ? 'readiness' : id); if (id === 'specialist') return handleSpecialist(); if (id === 'planning' || id === 'quality' || id === 'erp') return topicQuestion(id); const prompts = { packaging: 'Packaging MES', production: 'production and traceability' }; sendFreeform(t(`chatbot.quick.${id}`), prompts[id] || id) }
  const clear = () => { clearChatbotSession(); setAnswers({}); setFlowIndex(-1); setSummaryVisible(false); setStarterChosen(false); setMessages([makeMessage('assistant', openingMessage)]); setInput(''); setMenuOpen(false); trackChatbotAnalyticsEvent('chatbot_cleared', routeContext); inputRef.current?.focus() }
  const closeThen = (callback) => { onClose(); window.setTimeout(callback, 80) }
  const handleSpecialist = () => closeThen(() => scrollToSection('contact', { updateHash: true }))
  const prefill = () => { window.dispatchEvent(new CustomEvent('rudrayamx:chatbot-prefill', { detail: buildPrefill(answers) })); closeThen(() => scrollToSection('contact', { updateHash: true })) }
  const handoff = async (handoffInput) => {
    trackChatbotAnalyticsEvent('chatbot_gyan_handoff_started', routeContext)
    const draft = buildPrefill(answers)
    const result = await submitGyanDiscoveryHandoff({
      ...handoffInput,
      ...draft,
      companySizeBand: handoffInput.companySizeBand || 'UNKNOWN_REVIEW_REQUIRED',
      plantCount: Number(draft.plantCount) || 1,
      marketCellId: `${handoffInput.countryCode}:${handoffInput.industryCode}`,
      pricingVersion: routeContext.pricingVersion || PRICING_VERSION,
      correlationId: handoffInput.correlationId || createGyanCorrelationId(),
      message: `Public GYAN discovery draft for human review: ${JSON.stringify({ routeContext, draft }).slice(0, 900)}`,
      requestedAtEpoch: 0,
      privacyAcknowledged: handoffInput.privacyAcknowledged === true,
      consentToRespond: handoffInput.consentToRespond === true,
      marketingConsent: false,
      website: '',
    })
    trackChatbotAnalyticsEvent(result.ok ? 'chatbot_gyan_handoff_succeeded' : 'chatbot_gyan_handoff_failed', routeContext, { reason: result.ok ? 'accepted_for_review' : result.code })
    return result
  }
  const theme = chatTheme || (document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light')
  return <section ref={panelRef} style={popupStyle} className={`chatbot-panel chatbot--${variant}${isClosing ? ' is-closing' : ''}${starterChosen || summaryVisible ? ' is-expanded' : ' is-initial'}${isPositioned ? ' is-positioned' : ''}${chatTheme ? ` chatbot-theme-${chatTheme}` : ''}`} role="dialog" aria-modal="true" aria-labelledby="chatbot-title"><header className="chatbot-header" onPointerDown={onDragStart}><div className="chatbot-drag-zone"><div className="chatbot-header-identity"><span className="chatbot-header-mark" aria-hidden="true">✦</span><div><span className="chatbot-header-eyebrow" aria-hidden="true">RUDRAYAMX ASSISTANT</span><h2 id="chatbot-title">{t('chatbot.subtitle').split(' · ')[0]}</h2></div></div><button type="button" className="chatbot-drag-handle" data-drag-ignore onPointerDown={(event) => event.stopPropagation()} aria-label="Move assistant" title="Move assistant"><MoveHandleIcon /></button></div><div className="chatbot-header-actions"><button type="button" className="chatbot-theme-toggle" data-drag-ignore onPointerDown={(event) => event.stopPropagation()} onClick={onToggleChatTheme} aria-pressed={theme === 'dark'} aria-label={theme === 'dark' ? 'Use light assistant theme' : 'Use dark assistant theme'} title={theme === 'dark' ? 'Use light assistant theme' : 'Use dark assistant theme'}><ChatThemeIcon dark={theme === 'dark'} /></button><div className="chatbot-menu-wrap"><button type="button" className="chatbot-menu-toggle" data-drag-ignore onPointerDown={(event) => event.stopPropagation()} aria-haspopup="menu" aria-expanded={menuOpen} aria-controls="chatbot-overflow-menu" onClick={() => setMenuOpen((current) => !current)} aria-label="Assistant options" title="Assistant options">•••</button>{menuOpen && <div id="chatbot-overflow-menu" className="chatbot-overflow-menu" role="menu"><button type="button" role="menuitem" data-drag-ignore onPointerDown={(event) => event.stopPropagation()} onClick={() => { onResetPosition(); setMenuOpen(false) }} aria-label="Reset assistant position">Reset assistant position</button><button type="button" role="menuitem" data-drag-ignore onPointerDown={(event) => event.stopPropagation()} onClick={clear} aria-label="Clear chat">{t('chatbot.clearConversation')}</button></div>}</div><button type="button" data-drag-ignore onPointerDown={(event) => event.stopPropagation()} onClick={onClose} aria-label={t('chatbot.close')} title={t('chatbot.close')}>×</button></div></header><div className="chatbot-body">{viewingContext && <div className="chatbot-context-label">{viewingContext} · {routeContext.locale}</div>}{(starterChosen || summaryVisible) && <div className="chatbot-progress" aria-label={t('chatbot.progressLabel')}>{[['understand', 0], ['map', 1], ['nextStep', 2]].map(([key, index]) => <span className={phase >= index ? 'is-active' : ''} key={key}><i>{index + 1}</i>{t(`chatbot.progress.${key}`)}</span>)}</div>}<div className="chatbot-messages" role="log" aria-live="polite" aria-relevant="additions text" aria-label={t('chatbot.title')}>{messages.map((message) => <ChatbotMessage key={message.id} message={message} routeContext={routeContext} />)}</div>{summaryVisible && <DiscoverySummary answers={answers} unanswered={unanswered} routeContext={routeContext} onEdit={() => startDiscovery('context')} onClear={clear} onPrefill={prefill} onSpecialist={handleSpecialist} onHandoff={handoff} />}{!summaryVisible && <ChatbotQuickActions compact={starterChosen} onSelect={quickAction} />}</div><form className="chatbot-composer" onSubmit={submitInput}><div className="chatbot-composer-box"><span className="chatbot-composer-mark" aria-hidden="true">✦</span><textarea id="chatbot-input" ref={inputRef} value={input} rows="1" onChange={(event) => { setInput(event.target.value); resizeInput(event.currentTarget) }} onKeyDown={handleInputKeyDown} placeholder="Ask about production, quality, traceability, ERP, or implementation…" aria-label={t('chatbot.inputLabel')} autoComplete="off" /><button type="submit" aria-label={t('chatbot.send')} disabled={!input.trim()}><svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 19V5M6 11l6-6 6 6" /></svg></button></div></form></section>
}

export default ChatbotPanel
