import { useEffect, useRef } from 'react'

// Plays an illustration's intro once it scrolls into view, then its loop while it stays on screen.
// The markup is complete without this, so nothing is lost without JavaScript or with reduced motion.
export function useMotion(name) {
  const ref = useRef(null)

  useEffect(() => {
    const root = ref.current
    if (!root || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    const original = root.innerHTML
    let cancelled = false
    let stop

    Promise.all([import('gsap'), import('./motion')]).then(([{ gsap }, { motions }]) => {
      if (cancelled) return
      const $ = (selector) => [...root.querySelectorAll(selector)]
      const loop = gsap.timeline({ paused: true })
      let introDone = false
      let visible = false
      const context = gsap.context(() => {
        const intro = motions[name](gsap, $, loop)
        intro.pause(0)
        intro.eventCallback('onComplete', () => {
          introDone = true
          if (visible) loop.play()
        })
        const observer = new IntersectionObserver(([entry]) => {
          visible = entry.isIntersecting
          if (!introDone) {
            if (entry.intersectionRatio >= 0.35) intro.play()
          } else if (visible) loop.play()
          else loop.pause()
        }, { threshold: [0, 0.35] })
        observer.observe(root)
        stop = () => observer.disconnect()
      })
      const disconnect = stop
      stop = () => {
        disconnect()
        loop.kill()
        context.revert()
        root.innerHTML = original
      }
    }).catch(() => {})

    return () => {
      cancelled = true
      stop?.()
    }
  }, [name])

  return ref
}
