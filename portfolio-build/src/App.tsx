import React, { useState, useEffect, useRef, lazy, Suspense, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { IntroVideo } from '@/components/intro/IntroVideo'
import { Navbar } from '@/components/layout/Navbar'
import { AuroraBackground } from '@/components/background/AuroraBackground'
import { CustomCursor } from '@/components/cursor/CustomCursor'
import { ErrorBoundary } from '@/components/common/ErrorBoundary'
import { useCustomCursor } from '@/hooks/useCustomCursor'
import { useSmoothScroll } from '@/hooks/useSmoothScroll'

// Lazy-load all heavy sections
const HeroSection = lazy(() => import('@/components/hero/HeroSection').then(m => ({ default: m.HeroSection })))
const AboutSection = lazy(() => import('@/components/about/AboutSection').then(m => ({ default: m.AboutSection })))
const SkillsSection = lazy(() => import('@/components/skills/SkillsSection').then(m => ({ default: m.SkillsSection })))
const ExperienceSection = lazy(() => import('@/components/experience/ExperienceSection').then(m => ({ default: m.ExperienceSection })))
const ProjectsSection = lazy(() => import('@/components/projects/ProjectsSection').then(m => ({ default: m.ProjectsSection })))
const AchievementsSection = lazy(() => import('@/components/achievements/AchievementsSection').then(m => ({ default: m.AchievementsSection })))
const CertificationsSection = lazy(() => import('@/components/certifications/CertificationsSection').then(m => ({ default: m.CertificationsSection })))
const GitHubSection = lazy(() => import('@/components/github/GitHubSection').then(m => ({ default: m.GitHubSection })))
const ResumeSection = lazy(() => import('@/components/resume/ResumeSection').then(m => ({ default: m.ResumeSection })))
const ContactSection = lazy(() => import('@/components/contact/ContactSection').then(m => ({ default: m.ContactSection })))
const Footer = lazy(() => import('@/components/layout/Footer').then(m => ({ default: m.Footer })))

function SectionLoader() {
  return (
    <div className="flex items-center justify-center py-32">
      <div
        className="w-8 h-8 rounded-full border-2 border-transparent animate-spin"
        style={{
          borderTopColor: 'var(--color-electric)',
          borderRightColor: 'var(--color-purple)',
        }}
      />
    </div>
  )
}

export default function App() {
  // Session check to skip intro on reload or subsequent navigation
  const [introComplete, setIntroComplete] = useState(() => {
    return sessionStorage.getItem('portfolio-intro-complete') === 'true'
  })
  const [contentVisible, setContentVisible] = useState(() => {
    return sessionStorage.getItem('portfolio-intro-complete') === 'true'
  })

  // Global mute control for background looping video (default to true)
  const [isMuted, setIsMuted] = useState(() => {
    const saved = sessionStorage.getItem('portfolio-sound-muted')
    return saved === null ? true : saved === 'true'
  })

  // Custom cursor — new high-perf API: position driven by direct DOM refs in rAF
  const cursor = useCustomCursor()

  // Smooth scroll — enable only after intro is complete
  useSmoothScroll(introComplete)

  const handleIntroComplete = useCallback(() => {
    setIntroComplete(true)
    sessionStorage.setItem('portfolio-intro-complete', 'true')
    // Small delay for content to fade in after intro
    setTimeout(() => setContentVisible(true), 200)
  }, [])

  const handleMuteToggle = useCallback(() => {
    setIsMuted(prev => {
      const next = !prev
      sessionStorage.setItem('portfolio-sound-muted', String(next))
      return next
    })
  }, [])

  return (
    <ErrorBoundary>
      {/* Custom cursor (desktop only) */}
      <CustomCursor
        variant={cursor.state.variant}
        isVisible={cursor.state.isVisible}
        registerOuter={cursor.registerOuter}
        registerInner={cursor.registerInner}
        registerGlow={cursor.registerGlow}
      />

      {/* Intro video overlay / Persistent background video */}
      <IntroVideo
        isComplete={introComplete}
        isMuted={isMuted}
        onComplete={handleIntroComplete}
      />

      {/* Main portfolio — fades in after intro completes */}
      <AnimatePresence>
        {contentVisible && (
          <motion.div
            key="portfolio"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.0, ease: 'easeOut' }}
          >
            {/* Living background */}
            <AuroraBackground />

            {/* Navigation */}
            <Navbar visible={contentVisible} />

            {/* Main content */}
            <main id="main-content" style={{ position: 'relative', zIndex: 1 }}>
              <Suspense fallback={<SectionLoader />}>
                <HeroSection isMuted={isMuted} onMuteToggle={handleMuteToggle} />
              </Suspense>
              <Suspense fallback={<SectionLoader />}>
                <AboutSection />
              </Suspense>
              <Suspense fallback={<SectionLoader />}>
                <SkillsSection />
              </Suspense>
              <Suspense fallback={<SectionLoader />}>
                <ExperienceSection />
              </Suspense>
              <Suspense fallback={<SectionLoader />}>
                <ProjectsSection />
              </Suspense>
              <Suspense fallback={<SectionLoader />}>
                <AchievementsSection />
              </Suspense>
              <Suspense fallback={<SectionLoader />}>
                <CertificationsSection />
              </Suspense>
              <Suspense fallback={<SectionLoader />}>
                <GitHubSection />
              </Suspense>
              <Suspense fallback={<SectionLoader />}>
                <ResumeSection />
              </Suspense>
              <Suspense fallback={<SectionLoader />}>
                <ContactSection />
              </Suspense>
              <Suspense fallback={null}>
                <Footer />
              </Suspense>
            </main>
          </motion.div>
        )}
      </AnimatePresence>
    </ErrorBoundary>
  )
}
