import React, { useRef, useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

interface SectionWrapperProps {
  id: string
  children: React.ReactNode
  className?: string
  label?: string
}

export function SectionWrapper({ id, children, className = '', label }: SectionWrapperProps) {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
        }
      )
    })

    return () => ctx.revert()
  }, [])

  return (
    <section
      id={id}
      ref={ref}
      className={`relative section-padding ${className}`}
      aria-label={label || id}
      style={{ opacity: 0 }}
    >
      {/* Subtle section separator */}
      <div
        className="absolute top-0 left-0 right-0"
        style={{
          height: '1px',
          background: 'linear-gradient(90deg, transparent 0%, rgba(91,157,255,0.12) 30%, rgba(157,111,255,0.12) 70%, transparent 100%)',
        }}
        aria-hidden="true"
      />
      {children}
    </section>
  )
}

interface SectionTitleProps {
  eyebrow?: string
  title: string
  subtitle?: string
  center?: boolean
}

export function SectionTitle({ eyebrow, title, subtitle, center = false }: SectionTitleProps) {
  return (
    <div className={`mb-16 ${center ? 'text-center' : ''}`}>
      {eyebrow && (
        <div className={`flex items-center gap-3 mb-5 ${center ? 'justify-center' : ''}`}>
          <div
            className="h-px flex-1 max-w-12 rounded-full"
            style={{ background: 'linear-gradient(90deg, transparent, var(--color-electric))' }}
            aria-hidden="true"
          />
          <span className="eyebrow">{eyebrow}</span>
          <div
            className="h-px flex-1 max-w-12 rounded-full"
            style={{ background: 'linear-gradient(90deg, var(--color-electric), transparent)' }}
            aria-hidden="true"
          />
        </div>
      )}
      <h2
        className="text-display font-display"
        style={{
          color: 'var(--color-text-primary)',
          marginInline: center ? 'auto' : undefined,
        }}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className="mt-4 leading-relaxed"
          style={{
            color: 'var(--color-text-muted)',
            fontSize: 'clamp(0.9rem, 1.4vw, 1.05rem)',
            maxWidth: '560px',
            marginInline: center ? 'auto' : undefined,
          }}
        >
          {subtitle}
        </p>
      )}
    </div>
  )
}
