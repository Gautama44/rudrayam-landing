import React, { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import './ScrollProgress.css'

const clamp = (value) => Math.min(1, Math.max(0, value))

const ScrollProgress = () => {
  const { pathname, hash } = useLocation()
  const [progress, setProgress] = useState(0)
  const frame = useRef(null)

  useEffect(() => {
    const update = () => {
      frame.current = null
      const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight
      const nextProgress = scrollableHeight > 0 ? clamp(window.scrollY / scrollableHeight) : 0
      setProgress(nextProgress)
    }
    const scheduleUpdate = () => {
      if (frame.current === null) frame.current = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', scheduleUpdate, { passive: true })
    window.addEventListener('resize', scheduleUpdate)

    return () => {
      window.removeEventListener('scroll', scheduleUpdate)
      window.removeEventListener('resize', scheduleUpdate)
      if (frame.current !== null) window.cancelAnimationFrame(frame.current)
    }
  }, [pathname, hash])

  return <div className="scroll-progress" aria-hidden="true"><span className="scroll-progress-fill" style={{ transform: `scaleX(${progress})` }} /></div>
}

export default ScrollProgress
