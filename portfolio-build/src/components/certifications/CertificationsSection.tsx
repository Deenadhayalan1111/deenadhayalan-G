import React from 'react'
import { motion } from 'framer-motion'
import { SectionWrapper, SectionTitle } from '@/components/layout/SectionWrapper'
import { certifications } from '@/data/resume-data'

export function CertificationsSection() {
  return (
    <SectionWrapper id="certifications" label="Certifications section">
      <div className="container-wide">
        <SectionTitle
          eyebrow="Credentials"
          title="Certifications"
          subtitle="Validated knowledge and professional development milestones."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((cert, i) => (
            <motion.div
              key={cert.id}
              className="card-premium rounded-2xl p-6 border-gradient"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.55, delay: i * 0.1, ease: [0.19, 1, 0.22, 1] }}
              viewport={{ once: true }}
              whileHover={{ y: -6, scale: 1.015 }}
            >
              {/* Icon + Type */}
              <div className="flex items-center justify-between mb-4">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
                  style={{
                    background: 'rgba(255, 255, 255, 0.02)',
                    border: '1px solid rgba(255, 255, 255, 0.08)',
                  }}
                  aria-hidden="true"
                >
                  {cert.icon}
                </div>
                <span
                  className="px-3 py-1 rounded-full text-xs font-medium"
                  style={{
                    background: 'rgba(255, 190, 26, 0.05)',
                    border: '1px solid rgba(255, 190, 26, 0.2)',
                    color: 'var(--color-emerald)',
                  }}
                >
                  {cert.type}
                </span>
              </div>

              <h3
                className="font-display font-semibold mb-2"
                style={{ color: 'var(--color-text-primary)' }}
              >
                {cert.title}
              </h3>
              <p className="text-sm" style={{ color: 'var(--color-text-muted)' }}>
                {cert.issuer}
              </p>
              {'description' in cert && cert.description && (
                <p className="text-xs mt-1" style={{ color: 'var(--color-text-ghost)' }}>
                  {cert.description}
                </p>
              )}

              {/* Verified badge */}
              <div
                className="mt-4 flex items-center gap-2 pt-4"
                style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}
              >
                <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true" style={{ color: 'var(--color-emerald)' }}>
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span className="text-xs" style={{ color: 'rgba(255, 190, 26, 0.8)' }}>Certified</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  )
}
