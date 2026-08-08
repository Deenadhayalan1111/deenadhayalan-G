import React, { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { personalInfo } from '@/data/resume-data'

const navLinks = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'achievements', label: 'Achievements', href: '#achievements' },
  { id: 'github', label: 'GitHub', href: '#github' },
  { id: 'contact', label: 'Contact', href: '#contact' },
] as const

interface NavbarProps {
  visible: boolean
}

export const Navbar: React.FC<NavbarProps> = ({ visible }) => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isHidden, setIsHidden] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const lastScrollY = useRef(0)
  const hideTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  // Auto-hide on scroll down, reveal on scroll up
  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY
      const diff = currentY - lastScrollY.current

      setIsScrolled(currentY > 50)

      if (diff > 8 && currentY > 200) {
        setIsHidden(true)
        setIsMobileMenuOpen(false)
      } else if (diff < -5) {
        setIsHidden(false)
      }

      lastScrollY.current = currentY
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Active section detection via IntersectionObserver
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        })
      },
      { rootMargin: '-40% 0px -55% 0px', threshold: 0 }
    )

    navLinks.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    const id = href.replace('#', '')
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      setIsMobileMenuOpen(false)
    }
  }

  if (!visible) return null

  return (
    <>
      <motion.nav
        id="navbar"
        className="fixed top-0 left-0 right-0 z-40"
        initial={{ y: -100, opacity: 0 }}
        animate={{
          y: isHidden ? -100 : 0,
          opacity: isHidden ? 0 : 1,
        }}
        transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
        role="navigation"
        aria-label="Main navigation"
      >
        <div
          className={`mx-auto transition-all duration-500 ${
            isScrolled
              ? 'mt-3 rounded-2xl mx-4 md:mx-8 glass-strong'
              : 'glass'
          }`}
          style={{
            borderBottom: isScrolled ? 'none' : '1px solid rgba(255,255,255,0.06)',
          }}
        >
          <div className="flex items-center justify-between px-4 md:px-8 py-3 md:py-4">
            {/* Logo */}
            <motion.a
              href="#home"
              onClick={(e) => scrollToSection(e, '#home')}
              className="flex items-center gap-2 no-underline"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              aria-label="Go to top"
            >
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold font-display"
                style={{
                  background: 'linear-gradient(135deg, #4f8bff, #8b5cf6)',
                  color: 'white',
                  fontSize: '0.75rem',
                  letterSpacing: '-0.02em',
                }}
              >
                GD
              </div>
              <span
                className="hidden sm:block font-display font-semibold text-sm tracking-tight"
                style={{ color: 'var(--color-text-primary)' }}
              >
                {personalInfo.displayName}
              </span>
            </motion.a>

            {/* Desktop Nav Links */}
            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <motion.a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => scrollToSection(e, link.href)}
                  className="relative px-3 py-2 text-sm font-medium rounded-lg transition-colors"
                  style={{
                    color: activeSection === link.id
                      ? 'var(--color-text-primary)'
                      : 'var(--color-text-muted)',
                    textDecoration: 'none',
                  }}
                  whileHover={{ color: 'white' }}
                  data-cursor="magnetic"
                  aria-current={activeSection === link.id ? 'page' : undefined}
                >
                  {activeSection === link.id && (
                    <motion.div
                      layoutId="nav-active"
                      className="absolute inset-0 rounded-lg"
                      style={{ background: 'rgba(79,139,255,0.12)', border: '1px solid rgba(79,139,255,0.2)' }}
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </motion.a>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="hidden md:flex items-center gap-2">
              <motion.a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-2 text-sm rounded-lg font-medium transition-all"
                style={{
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  color: 'var(--color-text-secondary)',
                  textDecoration: 'none',
                }}
                whileHover={{ background: 'rgba(79,139,255,0.15)', borderColor: 'rgba(79,139,255,0.4)', color: 'white' }}
                whileTap={{ scale: 0.96 }}
                data-cursor="magnetic"
                aria-label="View GitHub Profile"
              >
                GitHub
              </motion.a>
              <motion.a
                href="/resume.pdf"
                download="G_DEENADHAYALAN_Resume.pdf"
                className="px-4 py-2 text-sm rounded-lg font-semibold"
                style={{
                  background: 'linear-gradient(135deg, #4f8bff, #8b5cf6)',
                  color: 'white',
                  textDecoration: 'none',
                }}
                whileHover={{ scale: 1.02, boxShadow: '0 0 20px rgba(79,139,255,0.4)' }}
                whileTap={{ scale: 0.96 }}
                data-cursor="magnetic"
                aria-label="Download Resume PDF"
              >
                Resume
              </motion.a>
            </div>

            {/* Mobile Menu Button */}
            <motion.button
              className="lg:hidden p-2 rounded-lg"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              style={{
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.1)',
                color: 'white',
              }}
              whileTap={{ scale: 0.95 }}
              aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isMobileMenuOpen}
            >
              <div className="w-5 h-4 flex flex-col justify-between">
                <motion.span
                  className="block h-0.5 rounded-full bg-current"
                  animate={{ rotate: isMobileMenuOpen ? 45 : 0, y: isMobileMenuOpen ? 7 : 0 }}
                  transition={{ duration: 0.2 }}
                />
                <motion.span
                  className="block h-0.5 rounded-full bg-current"
                  animate={{ opacity: isMobileMenuOpen ? 0 : 1, x: isMobileMenuOpen ? -10 : 0 }}
                  transition={{ duration: 0.2 }}
                />
                <motion.span
                  className="block h-0.5 rounded-full bg-current"
                  animate={{ rotate: isMobileMenuOpen ? -45 : 0, y: isMobileMenuOpen ? -7 : 0 }}
                  transition={{ duration: 0.2 }}
                />
              </div>
            </motion.button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              className="fixed inset-0 z-30 lg:hidden"
              style={{ background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)' }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
            />
            {/* Menu panel */}
            <motion.div
              className="fixed top-0 right-0 bottom-0 z-35 w-72 lg:hidden"
              style={{
                background: 'rgba(10,10,26,0.98)',
                backdropFilter: 'blur(20px)',
                borderLeft: '1px solid rgba(255,255,255,0.08)',
                zIndex: 39,
              }}
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            >
              <div className="flex flex-col h-full p-6">
                <div className="flex justify-between items-center mb-8">
                  <span className="font-display font-bold text-lg gradient-text-blue-purple">Menu</span>
                  <button
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="p-2 rounded-lg"
                    style={{ background: 'rgba(255,255,255,0.06)' }}
                    aria-label="Close menu"
                  >
                    <span style={{ color: 'white', fontSize: '1.25rem', lineHeight: 1 }}>✕</span>
                  </button>
                </div>

                <nav className="flex flex-col gap-1 flex-1">
                  {navLinks.map((link, i) => (
                    <motion.a
                      key={link.id}
                      href={link.href}
                      onClick={(e) => scrollToSection(e, link.href)}
                      className="flex items-center gap-3 px-4 py-3 rounded-xl text-base font-medium transition-all"
                      style={{
                        color: activeSection === link.id ? 'white' : 'rgba(255,255,255,0.6)',
                        background: activeSection === link.id ? 'rgba(79,139,255,0.12)' : 'transparent',
                        border: activeSection === link.id ? '1px solid rgba(79,139,255,0.2)' : '1px solid transparent',
                        textDecoration: 'none',
                      }}
                      initial={{ x: 20, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: i * 0.05 }}
                    >
                      <span
                        className="w-2 h-2 rounded-full flex-shrink-0"
                        style={{
                          background: activeSection === link.id
                            ? 'linear-gradient(135deg, #4f8bff, #8b5cf6)'
                            : 'rgba(255,255,255,0.2)',
                        }}
                      />
                      {link.label}
                    </motion.a>
                  ))}
                </nav>

                <div className="flex flex-col gap-3 pt-6 border-t border-white/10">
                  <a
                    href={personalInfo.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-center py-3 rounded-xl text-sm font-medium"
                    style={{
                      background: 'rgba(255,255,255,0.06)',
                      border: '1px solid rgba(255,255,255,0.1)',
                      color: 'rgba(255,255,255,0.8)',
                      textDecoration: 'none',
                    }}
                    aria-label="View GitHub Profile"
                  >
                    GitHub
                  </a>
                  <a
                    href="/resume.pdf"
                    download="G_DEENADHAYALAN_Resume.pdf"
                    className="text-center py-3 rounded-xl text-sm font-semibold"
                    style={{
                      background: 'linear-gradient(135deg, #4f8bff, #8b5cf6)',
                      color: 'white',
                      textDecoration: 'none',
                    }}
                    aria-label="Download Resume"
                  >
                    Download Resume
                  </a>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
