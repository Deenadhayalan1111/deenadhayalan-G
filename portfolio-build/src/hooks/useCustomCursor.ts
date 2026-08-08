import { useEffect, useRef, useState, useCallback } from 'react'
import { isDesktopDevice } from '@/lib/utils'

type CursorVariant = 'default' | 'hover' | 'click' | 'text' | 'link'

interface CustomCursorState {
  variant: CursorVariant
  isVisible: boolean
}

/**
 * High-performance custom cursor hook.
 *
 * Architecture:
 * - Mouse coordinates are tracked in refs (zero React overhead)
 * - Cursor DOM elements are moved via direct style.transform in rAF
 *   (no React re-render per frame — bypasses the reconciler entirely)
 * - React state only updates when variant or visibility changes (rare)
 * - Inner dot tracks raw position instantly (no smoothing)
 * - Outer ring uses a light lerp (0.35) for a snappy trail
 */
export function useCustomCursor() {
  const [state, setState] = useState<CustomCursorState>({
    variant: 'default',
    isVisible: false,
  })

  // Refs for raw mouse position (updated synchronously on mousemove)
  const rawRef = useRef({ x: -200, y: -200 })
  // Refs for smoothed position (updated in rAF)
  const smoothRef = useRef({ x: -200, y: -200 })
  const hasMovedRef = useRef(false)

  // Refs to the actual DOM elements — we manipulate them directly
  const outerRef = useRef<HTMLElement | null>(null)
  const innerRef = useRef<HTMLElement | null>(null)
  const glowRef = useRef<HTMLElement | null>(null)

  const rafRef = useRef<number>(0)
  const isMouseDownRef = useRef(false)

  const setVariant = useCallback((variant: CursorVariant) => {
    setState(prev => ({ ...prev, variant }))
  }, [])

  // Expose DOM element refs so CustomCursor component can register them
  const registerOuter = useCallback((el: HTMLElement | null) => { outerRef.current = el }, [])
  const registerInner = useCallback((el: HTMLElement | null) => { innerRef.current = el }, [])
  const registerGlow = useCallback((el: HTMLElement | null) => { glowRef.current = el }, [])

  useEffect(() => {
    if (!isDesktopDevice()) return

    // Immediately enable custom cursor state & apply HTML class on fine-pointer devices
    document.documentElement.classList.add('custom-cursor-active')
    setState(prev => ({ ...prev, isVisible: true }))

    const onMouseMove = (e: MouseEvent) => {
      rawRef.current.x = e.clientX
      rawRef.current.y = e.clientY

      if (!hasMovedRef.current) {
        hasMovedRef.current = true
        smoothRef.current.x = e.clientX
        smoothRef.current.y = e.clientY
      }

      setState(prev => (prev.isVisible ? prev : { ...prev, isVisible: true }))
    }

    const onMouseDown = () => {
      isMouseDownRef.current = true
      setState(prev => ({ ...prev, variant: 'click' }))
    }

    const onMouseUp = () => {
      isMouseDownRef.current = false
      setState(prev => ({ ...prev, variant: 'default' }))
    }

    const onMouseLeave = () => setState(prev => ({ ...prev, isVisible: false }))
    const onMouseEnter = () => setState(prev => ({ ...prev, isVisible: true }))

    // Hover detection — only triggers React state changes when variant changes
    let lastVariant: CursorVariant = 'default'
    const handleElementHover = (e: MouseEvent) => {
      if (isMouseDownRef.current) return

      const target = e.target as HTMLElement
      if (!target) return

      const isMagnetic = target.closest('[data-cursor="magnetic"]')
      const isText = target.closest('[data-cursor="text"]')
      const isInteractive = target.closest('a, button, [data-cursor="hover"], input, textarea, select')

      let next: CursorVariant = 'default'
      if (isMagnetic) next = 'hover'
      else if (isText) next = 'text'
      else if (isInteractive) next = 'hover'

      if (next !== lastVariant) {
        lastVariant = next
        setState(prev => ({ ...prev, variant: next }))
      }
    }

    // RAF animation loop — only manipulates DOM directly, no setState
    const animate = () => {
      // Light lerp (0.35) for outer ring — snappy but with slight trail
      const lerpFactor = 0.35
      smoothRef.current.x += (rawRef.current.x - smoothRef.current.x) * lerpFactor
      smoothRef.current.y += (rawRef.current.y - smoothRef.current.y) * lerpFactor

      const sx = smoothRef.current.x
      const sy = smoothRef.current.y
      const rx = rawRef.current.x
      const ry = rawRef.current.y

      // Move outer ring to smoothed position
      if (outerRef.current) {
        outerRef.current.style.transform = `translate3d(${sx}px, ${sy}px, 0)`
      }
      // Move inner dot to raw position (instant — zero lag)
      if (innerRef.current) {
        innerRef.current.style.transform = `translate3d(${rx}px, ${ry}px, 0)`
      }
      // Move glow to smoothed position
      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${sx}px, ${sy}px, 0)`
      }

      rafRef.current = requestAnimationFrame(animate)
    }

    window.addEventListener('mousemove', onMouseMove, { passive: true })
    window.addEventListener('mousemove', handleElementHover, { passive: true })
    window.addEventListener('mousedown', onMouseDown, { passive: true })
    window.addEventListener('mouseup', onMouseUp, { passive: true })
    document.addEventListener('mouseleave', onMouseLeave)
    document.addEventListener('mouseenter', onMouseEnter)

    rafRef.current = requestAnimationFrame(animate)

    return () => {
      document.documentElement.classList.remove('custom-cursor-active')
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('mousemove', handleElementHover)
      window.removeEventListener('mousedown', onMouseDown)
      window.removeEventListener('mouseup', onMouseUp)
      document.removeEventListener('mouseleave', onMouseLeave)
      document.removeEventListener('mouseenter', onMouseEnter)
      cancelAnimationFrame(rafRef.current)
    }
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  return { state, setVariant, registerOuter, registerInner, registerGlow }
}

/** Magnetic hover effect hook */
export function useMagneticHover(strength: number = 0.4) {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el || !isDesktopDevice()) return

    const onMouseMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect()
      const cx = rect.left + rect.width / 2
      const cy = rect.top + rect.height / 2
      const dx = e.clientX - cx
      const dy = e.clientY - cy

      el.style.transform = `translate(${dx * strength}px, ${dy * strength}px)`
    }

    const onMouseLeave = () => {
      el.style.transform = 'translate(0px, 0px)'
      el.style.transition = 'transform 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
    }

    const onMouseEnter = () => {
      el.style.transition = 'transform 0.1s linear'
    }

    el.addEventListener('mousemove', onMouseMove)
    el.addEventListener('mouseleave', onMouseLeave)
    el.addEventListener('mouseenter', onMouseEnter)

    return () => {
      el.removeEventListener('mousemove', onMouseMove)
      el.removeEventListener('mouseleave', onMouseLeave)
      el.removeEventListener('mouseenter', onMouseEnter)
    }
  }, [strength])

  return ref
}
