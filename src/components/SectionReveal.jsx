import React, { useLayoutEffect } from 'react'
import { useLocation } from 'react-router-dom'
import './SectionReveal.css'

const SECTION_SELECTORS = ['#about', '#products', '#industries', '#features', '.delivery-section', '#trust', '#contact']

const SectionReveal = () => {
  const { pathname } = useLocation()

  useLayoutEffect(() => {
    if (pathname !== '/') return undefined

    const targets = [...new Set(SECTION_SELECTORS.flatMap((selector) => [...document.querySelectorAll(selector)]))]
    if (!targets.length) return undefined

    targets.forEach((target) => target.classList.add('homepage-section-reveal'))
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reducedMotion || !('IntersectionObserver' in window)) {
      targets.forEach((target) => target.classList.add('is-revealed'))
      return () => targets.forEach((target) => target.classList.remove('homepage-section-reveal', 'is-revealed'))
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        entry.target.classList.add('is-revealed')
        observer.unobserve(entry.target)
      })
    }, { threshold: 0.14 })

    targets.forEach((target) => observer.observe(target))
    return () => {
      observer.disconnect()
      targets.forEach((target) => target.classList.remove('homepage-section-reveal', 'is-revealed'))
    }
  }, [pathname])

  return null
}

export default SectionReveal
