const SECTION_TARGETS = {
  about: 'about',
  solutions: 'products',
  industries: 'industries',
  platform: 'features',
  'company-office': 'trust',
  trust: 'trust',
  contact: 'contact',
}

const resolveTarget = (targetId) => SECTION_TARGETS[targetId] || targetId

export const scrollToSection = (targetId, { updateHash = true, immediate = false } = {}) => {
  const resolvedId = resolveTarget(targetId)
  let attempts = 0

  const attemptScroll = () => {
    const target = document.getElementById(resolvedId)
    if (!target) {
      if (attempts < 12) {
        attempts += 1
        window.requestAnimationFrame(attemptScroll)
      }
      return false
    }

    const headerHeight = document.querySelector('.navbar')?.getBoundingClientRect().height ?? 72
    const top = Math.max(0, target.getBoundingClientRect().top + window.scrollY - headerHeight - 16)
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top, behavior: reducedMotion || immediate ? 'auto' : 'smooth' })
    if (updateHash) {
      window.history.pushState({}, '', `#${resolvedId}`)
      window.dispatchEvent(new PopStateEvent('popstate'))
    }
    return true
  }

  window.requestAnimationFrame(attemptScroll)
}

export { SECTION_TARGETS, resolveTarget }
