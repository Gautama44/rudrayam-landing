import React, { useState } from 'react'
import { useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { sourceHref } from './chatbotResponder'
import { trackChatbotAnalyticsEvent } from '../../lib/analytics'

const Icon = ({ name }) => { const path = name === 'copy' ? <><rect x="5" y="5" width="11" height="12" rx="2" /><path d="M8 5V3h10v12h-2" /></> : name === 'up' ? <><path d="m6 14 6-6 6 6" /><path d="M12 8v11" /></> : <><path d="m6 10 6 6 6-6" /><path d="M12 16V5" /></>; return <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{path}</svg> }

const ChatbotMessage = ({ message, routeContext }) => {
  if (!message?.text?.trim()) return null
  const { t } = useTranslation(); const { pathname } = useLocation(); const [copied, setCopied] = useState(false)
  const copy = async () => { try { await navigator.clipboard.writeText(message.text); setCopied(true); trackChatbotAnalyticsEvent('chatbot_copy', routeContext, { role: message.role }); window.setTimeout(() => setCopied(false), 1400) } catch { /* Clipboard access is optional and local. */ } }
  const introLines = message.text.split('\n'); const isIntro = message.role === 'assistant' && introLines.length > 1; const introHeading = introLines[0].replace(' in your manufacturing operation?', '?')
  return <article className={`chatbot-message chatbot-message--${message.role}${isIntro ? ' chatbot-message--intro' : ''}`}><div className="chatbot-message-body">{isIntro ? <><strong className="chatbot-intro-heading">{introHeading}</strong><span className="chatbot-intro-support">{introLines.slice(1).join(' ')}</span></> : message.text}</div>{message.source && <a className="chatbot-source" href={sourceHref(message.source, pathname)}>{message.source.title}</a>}<div className="chatbot-message-actions"><button type="button" className="chatbot-icon-action" onClick={copy} aria-label={copied ? t('chatbot.copied') : t('chatbot.copy')} title={copied ? t('chatbot.copied') : t('chatbot.copy')}><Icon name="copy" /></button>{message.role === 'assistant' && <><button type="button" className="chatbot-icon-action" aria-label={t('chatbot.helpful')} title={t('chatbot.helpful')}><Icon name="up" /></button><button type="button" className="chatbot-icon-action" aria-label={t('chatbot.notHelpful')} title={t('chatbot.notHelpful')}><Icon name="down" /></button></>}</div></article>
}
export default ChatbotMessage
