import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { SectionWrapper, SectionTitle } from '@/components/layout/SectionWrapper'

export function ResumeSection() {
  const [isModalOpen, setIsModalOpen] = useState(false)

  return (
    <>
      <SectionWrapper id="resume" label="Resume section">
        <div className="container-narrow text-center">
          <SectionTitle
            eyebrow="My CV"
            title="Resume"
            subtitle="Download or preview my resume to see my full experience and qualifications."
            center
          />

          <motion.div
            className="glass rounded-3xl p-10 md:p-16 border-gradient mx-auto max-w-lg"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            {/* PDF icon */}
            <div
              className="w-20 h-20 rounded-2xl mx-auto mb-6 flex items-center justify-center text-3xl"
              style={{
                background: 'linear-gradient(135deg, rgba(79,139,255,0.2), rgba(139,92,246,0.2))',
                border: '1px solid rgba(79,139,255,0.3)',
              }}
              aria-hidden="true"
            >
              📄
            </div>

            <h3
              className="font-display font-bold text-xl mb-2"
              style={{ color: 'var(--color-text-primary)' }}
            >
              G DEENADHAYALAN
            </h3>
            <p className="text-sm mb-8" style={{ color: 'var(--color-text-muted)' }}>
              Full Stack Engineer · Chennai, India
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                onClick={() => setIsModalOpen(true)}
                className="px-6 py-3 rounded-xl text-sm font-semibold"
                style={{
                  background: 'rgba(79,139,255,0.1)',
                  border: '1px solid rgba(79,139,255,0.3)',
                  color: 'white',
                }}
                whileHover={{ background: 'rgba(79,139,255,0.2)', scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                data-cursor="hover"
                aria-label="Preview resume"
              >
                👁️ Preview
              </motion.button>

              <motion.a
                href="/resume.pdf"
                download="G_DEENADHAYALAN_Resume.pdf"
                className="px-6 py-3 rounded-xl text-sm font-semibold inline-flex items-center justify-center gap-2"
                style={{
                  background: 'linear-gradient(135deg, #4f8bff, #8b5cf6)',
                  color: 'white',
                  textDecoration: 'none',
                }}
                whileHover={{ scale: 1.02, boxShadow: '0 10px 30px rgba(79,139,255,0.4)' }}
                whileTap={{ scale: 0.97 }}
                data-cursor="hover"
                aria-label="Download resume PDF"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                Download PDF
              </motion.a>
            </div>
          </motion.div>
        </div>
      </SectionWrapper>

      {/* Resume Preview Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <>
            <motion.div
              className="fixed inset-0 z-50"
              style={{ background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(8px)' }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
            />
            <motion.div
              className="fixed inset-4 md:inset-8 z-50 rounded-2xl overflow-hidden"
              style={{ background: 'rgba(15,15,30,0.98)', border: '1px solid rgba(79,139,255,0.2)' }}
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ type: 'spring', stiffness: 300, damping: 28 }}
            >
              <div className="flex items-center justify-between p-4 border-b" style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
                <span className="font-display font-semibold" style={{ color: 'var(--color-text-primary)' }}>
                  G Deenadhayalan — Resume
                </span>
                <div className="flex items-center gap-3">
                  <a
                    href="/resume.pdf"
                    download="G_DEENADHAYALAN_Resume.pdf"
                    className="px-4 py-1.5 rounded-lg text-sm font-medium"
                    style={{
                      background: 'linear-gradient(135deg, #4f8bff, #8b5cf6)',
                      color: 'white',
                      textDecoration: 'none',
                    }}
                    aria-label="Download resume"
                  >
                    Download
                  </a>
                  <button
                    onClick={() => setIsModalOpen(false)}
                    className="p-2 rounded-lg"
                    style={{ background: 'rgba(255,255,255,0.06)', color: 'white' }}
                    aria-label="Close resume preview"
                  >
                    ✕
                  </button>
                </div>
              </div>
              <iframe
                src="/resume.pdf"
                className="w-full"
                style={{ height: 'calc(100% - 60px)', border: 'none' }}
                title="G Deenadhayalan Resume"
                aria-label="Resume PDF preview"
              />
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
