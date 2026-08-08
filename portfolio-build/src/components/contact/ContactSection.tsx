import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { SectionWrapper, SectionTitle } from '@/components/layout/SectionWrapper'
import { personalInfo } from '@/data/resume-data'

interface FormState {
  name: string
  email: string
  message: string
}

const contactItems = [
  {
    icon: '📧',
    label: 'Email',
    value: personalInfo.email,
    href: `mailto:${personalInfo.email}`,
    color: '#5b9dff',
  },
  {
    icon: '📱',
    label: 'Phone',
    value: `+91 ${personalInfo.phone}`,
    href: `tel:+91${personalInfo.phone}`,
    color: '#10b981',
  },
  {
    icon: '💼',
    label: 'LinkedIn',
    value: 'deena-dhayalan-g-313729307',
    href: personalInfo.linkedin,
    color: '#0a66c2',
  },
  {
    icon: '🐙',
    label: 'GitHub',
    value: 'Deenadhayalan1111',
    href: personalInfo.github,
    color: '#9d6fff',
  },
]

export function ContactSection() {
  const [form, setForm] = useState<FormState>({ name: '', email: '', message: '' })
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle')
  const [focused, setFocused] = useState<string | null>(null)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.name || !form.email || !form.message) return
    setStatus('sending')

    const subject = encodeURIComponent(`Portfolio Contact from ${form.name}`)
    const body = encodeURIComponent(`Hi Deena,\n\n${form.message}\n\nBest regards,\n${form.name}\n${form.email}`)
    window.location.href = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`

    setTimeout(() => {
      setStatus('sent')
      setForm({ name: '', email: '', message: '' })
    }, 800)
  }

  const inputStyle = (field: string): React.CSSProperties => ({
    width: '100%',
    padding: '0.875rem 1rem',
    borderRadius: '0.75rem',
    background: 'rgba(255,255,255,0.04)',
    border: `1px solid ${focused === field ? 'rgba(91,157,255,0.55)' : 'rgba(255,255,255,0.08)'}`,
    boxShadow: focused === field ? '0 0 0 3px rgba(91,157,255,0.12)' : 'none',
    color: 'white',
    fontSize: '0.9rem',
    outline: 'none',
    transition: 'border-color 0.25s, box-shadow 0.25s',
    caretColor: '#5b9dff',
    fontFamily: "'Inter', sans-serif",
  })

  return (
    <SectionWrapper id="contact" label="Contact section">
      <div className="container-wide">
        <SectionTitle
          eyebrow="Let's Connect"
          title="Get In Touch"
          subtitle="Open to new opportunities, collaborations, and interesting conversations."
          center
        />

        <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto items-start">

          {/* Left — Contact info */}
          <div>
            {/* Main CTA */}
            <motion.div
              className="rounded-2xl p-8 mb-6"
              style={{
                background: 'linear-gradient(135deg, rgba(91,157,255,0.08), rgba(157,111,255,0.08))',
                border: '1px solid rgba(91,157,255,0.2)',
              }}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h3 className="font-display font-bold text-xl mb-3" style={{ color: 'var(--color-text-primary)' }}>
                Let's build something{' '}
                <span className="gradient-text-blue-purple">remarkable</span>
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--color-text-muted)' }}>
                I'm currently open to Full Stack Engineering roles, internships, and exciting freelance projects.
                If you have an opportunity that matches my skills, I'd love to hear from you.
              </p>
            </motion.div>

            {/* Contact methods */}
            <div className="space-y-3">
              {contactItems.map((item, i) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith('http') ? '_blank' : undefined}
                  rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="flex items-center gap-4 p-4 rounded-xl no-underline"
                  style={{
                    background: 'rgba(255,255,255,0.03)',
                    border: '1px solid rgba(255,255,255,0.07)',
                    textDecoration: 'none',
                  }}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.08 }}
                  viewport={{ once: true }}
                  whileHover={{
                    x: 6,
                    background: `${item.color}0d`,
                    borderColor: `${item.color}30`,
                  }}
                  data-cursor="hover"
                  aria-label={`${item.label}: ${item.value}`}
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
                    style={{
                      background: `${item.color}12`,
                      border: `1px solid ${item.color}25`,
                    }}
                    aria-hidden="true"
                  >
                    {item.icon}
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-mono uppercase tracking-widest mb-0.5" style={{ color: item.color }}>
                      {item.label}
                    </div>
                    <div className="text-sm font-medium truncate" style={{ color: 'var(--color-text-secondary)' }}>
                      {item.value}
                    </div>
                  </div>
                  <svg className="w-4 h-4 ml-auto flex-shrink-0 opacity-30" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </motion.a>
              ))}
            </div>

            {/* Location */}
            <motion.div
              className="mt-4 px-4 py-3 rounded-xl text-sm flex items-center gap-3"
              style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)', color: 'var(--color-text-muted)' }}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              viewport={{ once: true }}
            >
              <span aria-hidden="true">📍</span>
              <span>{personalInfo.location}</span>
            </motion.div>
          </div>

          {/* Right — Form */}
          <motion.div
            className="rounded-2xl p-8 relative"
            style={{
              background: 'rgba(255,255,255,0.03)',
              border: '1px solid rgba(255,255,255,0.08)',
            }}
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            {/* Top glow line */}
            <div
              className="absolute top-0 left-0 right-0 h-px rounded-t-2xl"
              style={{ background: 'linear-gradient(90deg, transparent, rgba(91,157,255,0.4), rgba(157,111,255,0.4), transparent)' }}
              aria-hidden="true"
            />

            <h3 className="font-display font-bold text-lg mb-6" style={{ color: 'var(--color-text-primary)' }}>
              Send a Message
            </h3>

            <AnimatePresence mode="wait">
              {status === 'sent' ? (
                <motion.div
                  key="success"
                  className="text-center py-12"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <div className="text-5xl mb-4" aria-hidden="true">✅</div>
                  <h4 className="font-display font-semibold mb-2" style={{ color: 'var(--color-text-primary)' }}>
                    Message Sent!
                  </h4>
                  <p className="text-sm mb-6" style={{ color: 'var(--color-text-muted)' }}>
                    Your email client should have opened. I'll get back to you soon!
                  </p>
                  <button
                    onClick={() => setStatus('idle')}
                    className="px-5 py-2 rounded-xl text-sm font-medium"
                    style={{ background: 'rgba(91,157,255,0.12)', border: '1px solid rgba(91,157,255,0.25)', color: 'var(--color-electric)' }}
                    aria-label="Send another message"
                  >
                    Send another →
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  noValidate
                  className="space-y-5"
                  aria-label="Contact form"
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-mono uppercase tracking-widest mb-2" style={{ color: 'var(--color-electric)' }}>
                      Name *
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      value={form.name}
                      onChange={handleChange}
                      onFocus={() => setFocused('name')}
                      onBlur={() => setFocused(null)}
                      placeholder="Your full name"
                      required
                      style={inputStyle('name')}
                      aria-required="true"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-mono uppercase tracking-widest mb-2" style={{ color: 'var(--color-electric)' }}>
                      Email *
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      onFocus={() => setFocused('email')}
                      onBlur={() => setFocused(null)}
                      placeholder="your@email.com"
                      required
                      style={inputStyle('email')}
                      aria-required="true"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-xs font-mono uppercase tracking-widest mb-2" style={{ color: 'var(--color-electric)' }}>
                      Message *
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      onFocus={() => setFocused('message')}
                      onBlur={() => setFocused(null)}
                      placeholder="Tell me about your project, role, or idea..."
                      rows={5}
                      required
                      style={{ ...inputStyle('message'), resize: 'none' }}
                      aria-required="true"
                    />
                  </div>

                  <motion.button
                    type="submit"
                    className="w-full py-3.5 rounded-xl font-semibold text-sm relative overflow-hidden"
                    style={{
                      background: 'linear-gradient(135deg, #5b9dff, #9d6fff)',
                      color: 'white',
                      opacity: status === 'sending' ? 0.7 : 1,
                    }}
                    whileHover={{ scale: 1.01, boxShadow: '0 10px 35px rgba(91,157,255,0.4)' }}
                    whileTap={{ scale: 0.98 }}
                    disabled={status === 'sending'}
                    data-cursor="hover"
                    aria-label="Send message"
                  >
                    {status === 'sending' ? (
                      <span className="flex items-center justify-center gap-2">
                        <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Opening email client...
                      </span>
                    ) : (
                      'Send Message →'
                    )}
                  </motion.button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </SectionWrapper>
  )
}
