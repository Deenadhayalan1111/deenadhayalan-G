import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

interface ScrollAnimationOptions {
  start?: string
  end?: string
  scrub?: boolean | number
  once?: boolean
  onEnter?: () => void
}

export function useScrollAnimation(options: ScrollAnimationOptions = {}) {
  const ref = useRef<HTMLElement>(null)
  const { start = 'top 85%', end = 'bottom 20%', once = true, onEnter } = options

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: el,
        start,
        end,
        once,
        onEnter: () => {
          onEnter?.()
          gsap.to(el, {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'power3.out',
          })
        },
      })

      // Initial hidden state
      gsap.set(el, { opacity: 0, y: 40 })
    })

    return () => ctx.revert()
  }, [start, end, once, onEnter])

  return ref
}

export function useStaggerReveal(selector: string, options: ScrollAnimationOptions = {}) {
  const containerRef = useRef<HTMLElement>(null)
  const { start = 'top 85%', once = true } = options

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const ctx = gsap.context(() => {
      const items = container.querySelectorAll(selector)
      gsap.set(items, { opacity: 0, y: 50 })

      ScrollTrigger.create({
        trigger: container,
        start,
        once,
        onEnter: () => {
          gsap.to(items, {
            opacity: 1,
            y: 0,
            duration: 0.7,
            stagger: 0.12,
            ease: 'power3.out',
          })
        },
      })
    }, container)

    return () => ctx.revert()
  }, [selector, start, once])

  return containerRef
}

export function useParallax(speed: number = 0.5) {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const ctx = gsap.context(() => {
      gsap.to(el, {
        yPercent: -100 * speed,
        ease: 'none',
        scrollTrigger: {
          trigger: el,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      })
    })

    return () => ctx.revert()
  }, [speed])

  return ref
}

export function useCounterAnimation(end: number, duration: number = 2) {
  const ref = useRef<HTMLElement>(null)
  const [count, setCount] = useState(0)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: el,
        start: 'top 85%',
        once: true,
        onEnter: () => {
          gsap.to({ value: 0 }, {
            value: end,
            duration,
            ease: 'power2.out',
            onUpdate: function () {
              setCount(Math.round(this.targets()[0].value))
            },
          })
        },
      })
    })

    return () => ctx.revert()
  }, [end, duration])

  return { ref, count }
}
