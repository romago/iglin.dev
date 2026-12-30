import { useEffect } from 'react'

// Long screenshots scroll inside their frame on hover (Work.css). A touch screen has no hover,
// so there each one scrolls by itself while it is on screen.
export function useTouchScroll(key) {
  useEffect(() => {
    if (!window.matchMedia('(hover: none)').matches) return undefined
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(({ target, intersectionRatio }) => target.classList.toggle('is-live', intersectionRatio >= 0.7))
    }, { threshold: [0, 0.7] })
    document.querySelectorAll('.wk-scroll').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [key])
}
