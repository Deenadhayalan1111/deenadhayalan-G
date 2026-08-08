import React, { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { gsap } from 'gsap'
import { personalInfo, professionalSummary } from '@/data/resume-data'

function GlowButton({
  children, href, onClick, variant = 'primary', download, target, rel, ariaLabel
}: {
  children: React.ReactNode
  href?: string
  onClick?: () => void
  variant?: 'primary' | 'secondary' | 'ghost'
  download?: string
  target?: string
  rel?: string
  ariaLabel?: string
}) {
  const primaryStyle: React.CSSProperties = {
    background: 'linear-gradient(135deg, var(--color-electric), var(--color-purple))',
    color: 'white',
    border: 'none',
    boxShadow: '0 0 30px var(--color-electric-glow)',
  }
  const secondaryStyle: React.CSSProperties = {
    background: 'rgba(255, 51, 34, 0.08)',
    color: 'white',
    border: '1px solid rgba(255, 51, 34, 0.25)',
  }
  const ghostStyle: React.CSSProperties = {
    background: 'rgba(255,255,255,0.05)',
    color: 'rgba(255,255,255,0.75)',
    border: '1px solid rgba(255,255,255,0.1)',
  }

  const style = variant === 'primary' ? primaryStyle : variant === 'secondary' ? secondaryStyle : ghostStyle
  const hoverShadow = variant === 'primary'
    ? '0 12px 40px var(--color-electric-glow-strong), 0 0 60px var(--color-purple-glow)'
    : '0 8px 25px rgba(0,0,0,0.3)'

  const baseClass = "inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm transition-all no-underline"

  if (href) {
    return (
      <motion.a
        href={href}
        download={download}
        target={target}
        rel={rel}
        className={baseClass}
        style={style}
        whileHover={{ scale: 1.04, y: -3, boxShadow: hoverShadow }}
        whileTap={{ scale: 0.97 }}
        data-cursor="hover"
        aria-label={ariaLabel}
      >
        {children}
      </motion.a>
    )
  }

  return (
    <motion.button
      onClick={onClick}
      className={baseClass}
      style={style}
      whileHover={{ scale: 1.04, y: -3, boxShadow: hoverShadow }}
      whileTap={{ scale: 0.97 }}
      data-cursor="hover"
      aria-label={ariaLabel}
    >
      {children}
    </motion.button>
  )
}

// Stable random particle data — computed once, not on every render
const PARTICLE_COUNT = 12
const PARTICLE_DATA = Array.from({ length: PARTICLE_COUNT }, (_, i) => ({
  id: i,
  width: Math.random() * 3 + 1,
  height: Math.random() * 3 + 1,
  left: `${Math.random() * 100}%`,
  top: `${Math.random() * 100}%`,
  yEnd: -30 - Math.random() * 40,
  duration: 4 + Math.random() * 4,
  delay: Math.random() * 5,
  isEven: i % 2 === 0,
}))

// Floating particles in the hero background
function HeroParticles() {
  return (
    <div className="absolute inset-0 pointer-none overflow-hidden" aria-hidden="true">
      {PARTICLE_DATA.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full"
          style={{
            width: p.width,
            height: p.height,
            left: p.left,
            top: p.top,
            background: p.isEven ? 'rgba(255, 51, 34, 0.7)' : 'rgba(255, 102, 51, 0.7)',
          }}
          animate={{
            y: [0, p.yEnd, 0],
            opacity: [0, 1, 0],
            scale: [0, 1, 0],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  )
}

export function HeroSection({
  isMuted,
  onMuteToggle,
}: {
  isMuted: boolean
  onMuteToggle: () => void
}) {
  const heroRef = useRef<HTMLDivElement>(null)
  const badgeRef = useRef<HTMLDivElement>(null)
  const nameRef = useRef<HTMLDivElement>(null)
  const subtitleRef = useRef<HTMLDivElement>(null)
  const summaryRef = useRef<HTMLParagraphElement>(null)
  const buttonsRef = useRef<HTMLDivElement>(null)
  const statsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' }, delay: 0.3 })

      tl.fromTo(badgeRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7 }
      )
      .fromTo(nameRef.current,
        { y: 100, opacity: 0, filter: 'blur(16px)' },
        { y: 0, opacity: 1, filter: 'blur(0px)', duration: 1.3 }, '-=0.3'
      )
      .fromTo(subtitleRef.current,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9 }, '-=0.7'
      )
      .fromTo(summaryRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8 }, '-=0.5'
      )
      .fromTo(buttonsRef.current,
        { y: 25, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7 }, '-=0.4'
      )
      .fromTo(statsRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6 }, '-=0.3'
      )
    }, heroRef)

    return () => ctx.revert()
  }, [])

  // Parallax on mouse move
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 30
      const y = (e.clientY / window.innerHeight - 0.5) * 15
      gsap.to(nameRef.current, { x: x * 0.4, y: y * 0.25, duration: 1.5, ease: 'power1.out' })
    }
    window.addEventListener('mousemove', onMove, { passive: true })
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  const quickStats = [
    { value: '3+', label: 'Projects' },
    { value: '12+', label: 'Technologies' },
    { value: '2+', label: 'Months Exp' },
  ]

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative min-h-screen flex items-center section-padding overflow-hidden"
      aria-label="Hero section"
    >
      {/* Floating particles */}
      <HeroParticles />

      {/* Hero spotlight glow */}
      <div
        className="absolute pointer-none"
        style={{
          top: '-20%',
          left: '-10%',
          width: '70vw',
          height: '70vh',
          background: 'radial-gradient(ellipse, rgba(255, 51, 34, 0.08) 0%, transparent 65%)',
          filter: 'blur(40px)',
        }}
        aria-hidden="true"
      />
      <div
        className="absolute pointer-none"
        style={{
          bottom: '-10%',
          right: '-5%',
          width: '50vw',
          height: '50vh',
          background: 'radial-gradient(ellipse, rgba(255, 102, 51, 0.06) 0%, transparent 65%)',
          filter: 'blur(40px)',
        }}
        aria-hidden="true"
      />

      <div className="container-wide relative z-10">
        <div className="max-w-5xl">

          {/* Availability badge */}
          <div ref={badgeRef} style={{ opacity: 0 }} className="mb-8">
            <motion.div
              className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full"
              style={{
                background: 'rgba(255, 51, 34, 0.08)',
                border: '1px solid rgba(255, 51, 34, 0.25)',
                backdropFilter: 'blur(10px)',
              }}
              whileHover={{ scale: 1.03, borderColor: 'rgba(255, 51, 34, 0.5)' }}
            >
              <span
                className="w-2 h-2 rounded-full animate-pulse-glow"
                style={{ background: '#4ade80', boxShadow: '0 0 8px #4ade80' }}
                aria-hidden="true"
              />
              <span className="text-sm font-medium" style={{ color: 'var(--color-text-secondary)' }}>
                Available for opportunities
              </span>
              <span
                className="px-2 py-0.5 rounded-full text-xs font-mono"
                style={{ background: 'rgba(255, 51, 34, 0.15)', color: 'var(--color-electric)' }}
              >
                2026
              </span>
            </motion.div>
          </div>

          {/* Name */}
          <div ref={nameRef} style={{ opacity: 0 }} className="mb-6">
            <p
              style={{
                fontSize: 'clamp(0.85rem, 1.5vw, 1.1rem)',
                color: 'var(--color-text-muted)',
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                fontFamily: "'Space Mono', monospace",
                marginBottom: '0.5rem',
              }}
            >
              Hi, I'm
            </p>
            <h1 className="font-display" aria-label="G Deenadhayalan" style={{ lineHeight: 0.88 }}>
              <span
                className="block"
                style={{
                  fontSize: 'clamp(3.5rem, 11vw, 9.5rem)',
                  fontWeight: 900,
                  letterSpacing: '-0.035em',
                  background: 'linear-gradient(135deg, #f0f4ff 0%, #c8d8ff 45%, #a78bff 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                G DEENA
              </span>
              <span
                className="block"
                style={{
                  fontSize: 'clamp(3.5rem, 11vw, 9.5rem)',
                  fontWeight: 900,
                  letterSpacing: '-0.035em',
                  background: 'var(--gradient-hero)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                DHAYALAN
              </span>
            </h1>
          </div>

          {/* Subtitle row */}
          <div ref={subtitleRef} style={{ opacity: 0 }} className="mb-8">
            <div className="flex flex-wrap items-center gap-3 mb-3">
              <span
                className="font-display font-semibold"
                style={{
                  fontSize: 'clamp(1.2rem, 2.5vw, 1.8rem)',
                  color: 'var(--color-text-secondary)',
                }}
              >
                {personalInfo.title}
              </span>
              <div className="h-5 w-px hidden sm:block" style={{ background: 'rgba(255,255,255,0.15)' }} aria-hidden="true" />
              <div className="flex flex-wrap gap-2">
                {['Java', 'JavaScript', 'REST APIs', 'Supabase'].map((tag) => (
                  <span key={tag} className="tech-tag">{tag}</span>
                ))}
              </div>
            </div>
            <p
              className="font-mono text-sm"
              style={{ color: 'var(--color-text-muted)', letterSpacing: '0.05em' }}
            >
              📍 {personalInfo.location}
            </p>
          </div>

          {/* Summary */}
          <p
            ref={summaryRef}
            style={{
              opacity: 0,
              color: 'var(--color-text-secondary)',
              fontSize: 'clamp(0.9rem, 1.4vw, 1.05rem)',
              lineHeight: 1.85,
              maxWidth: '620px',
              marginBottom: '2.5rem',
            }}
            data-cursor="text"
          >
            {professionalSummary.slice(0, 240)}...
          </p>

          {/* CTA Buttons */}
          <div
            ref={buttonsRef}
            className="flex flex-wrap gap-3 mb-12"
            style={{ opacity: 0 }}
          >
            <GlowButton
              variant="primary"
              onClick={() => scrollToSection('projects')}
              ariaLabel="View my projects"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
              View Projects
            </GlowButton>

            <GlowButton
              variant="secondary"
              href="/resume.pdf"
              download="G_DEENADHAYALAN_Resume.pdf"
              ariaLabel="Download resume PDF"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              Resume
            </GlowButton>

            <GlowButton
              variant="ghost"
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              ariaLabel="View GitHub profile"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
              </svg>
              GitHub
            </GlowButton>

            <GlowButton
              variant="ghost"
              onClick={() => scrollToSection('contact')}
              ariaLabel="Go to contact section"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              Contact
            </GlowButton>

            <GlowButton
              variant="ghost"
              onClick={onMuteToggle}
              ariaLabel={isMuted ? "Unmute background audio" : "Mute background audio"}
            >
              {isMuted ? (
                <>
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true" style={{ color: 'var(--color-electric)' }}>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2" />
                  </svg>
                  Sound Off
                </>
              ) : (
                <>
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true" style={{ color: 'var(--color-purple)' }}>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                  </svg>
                  Sound On
                </>
              )}
            </GlowButton>
          </div>

          {/* Quick stats bar */}
          <div
            ref={statsRef}
            className="flex flex-wrap items-center gap-6"
            style={{ opacity: 0 }}
          >
            {quickStats.map((stat, i) => (
              <React.Fragment key={stat.label}>
                <div className="text-center sm:text-left">
                  <div
                    className="font-display font-bold gradient-text-blue-purple"
                    style={{ fontSize: 'clamp(1.4rem, 3vw, 2rem)' }}
                  >
                    {stat.value}
                  </div>
                  <div className="text-xs font-mono" style={{ color: 'var(--color-text-muted)' }}>
                    {stat.label}
                  </div>
                </div>
                {i < quickStats.length - 1 && (
                  <div
                    className="hidden sm:block w-px h-8"
                    style={{ background: 'rgba(255,255,255,0.1)' }}
                    aria-hidden="true"
                  />
                )}
              </React.Fragment>
            ))}
            <div
              className="hidden sm:block w-px h-8"
              style={{ background: 'rgba(255,255,255,0.1)' }}
              aria-hidden="true"
            />
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-mono flex items-center gap-1.5"
              style={{ color: 'var(--color-text-muted)', textDecoration: 'none' }}
              aria-label="LinkedIn profile"
            >
              <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
              LinkedIn
            </a>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2"
        style={{ transform: 'translateX(-50%)' }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5, duration: 1 }}
        aria-hidden="true"
      >
        <motion.div
          className="flex flex-col items-center gap-2"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2.5, ease: 'easeInOut' }}
        >
          <span className="text-xs font-mono tracking-[0.2em] uppercase" style={{ color: 'var(--color-text-ghost)' }}>
            Scroll
          </span>
          <div
            className="w-px h-14 rounded-full"
            style={{
              background: 'linear-gradient(to bottom, var(--color-electric), transparent)',
              boxShadow: '0 0 8px var(--color-electric-glow)',
            }}
          />
        </motion.div>
      </motion.div>
    </section>
  )
}
