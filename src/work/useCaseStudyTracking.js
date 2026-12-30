import { useEffect } from 'react'
import { track } from '../lib/analytics'

// Which case studies a visitor actually scrolled to, once per page view. `selector` finds the cases; each has its id.
export function useCaseStudyTracking(selector) {
  useEffect(() => {
    const seen = new Set()
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(({ isIntersecting, target }) => {
        if (!isIntersecting || seen.has(target.id)) return
        seen.add(target.id)
        track('view_case_study', { case_study: target.id })
      })
    }, { threshold: 0.4 })
    document.querySelectorAll(selector).forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [selector])
}
