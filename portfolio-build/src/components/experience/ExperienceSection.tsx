import React from 'react'
import { motion } from 'framer-motion'
import { SectionWrapper, SectionTitle } from '@/components/layout/SectionWrapper'
import { internships } from '@/data/resume-data'

export function ExperienceSection() {
  return (
    <SectionWrapper id="experience" label="Experience section">
      <div className="container-narrow">
        <SectionTitle
          eyebrow="Work Experience"
          title="Internship"
          subtitle="Real-world engineering experience building production applications."
        />

        <div className="relative">
          {internships.map((intern, i) => (
            <motion.div
              key={intern.id}
              className="relative pl-8 md:pl-16"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: i * 0.1 }}
              viewport={{ once: true }}
            >
              {/* Timeline dot */}
              <div
                className="absolute left-0 top-6 w-4 h-4 rounded-full"
                style={{
                  background: 'linear-gradient(135deg, #4f8bff, #8b5cf6)',
                  boxShadow: '0 0 20px rgba(79,139,255,0.5)',
                }}
                aria-hidden="true"
              />

              {/* Card */}
              <div className="glass rounded-2xl p-8 border-gradient">
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-6">
                  <div>
                    <h3
                      className="text-xl font-display font-bold mb-1"
                      style={{ color: 'var(--color-text-primary)' }}
                    >
                      {intern.role}
                    </h3>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span
                        className="text-lg font-semibold gradient-text-blue-purple font-display"
                      >
                        {intern.company}
                      </span>
                      <span
                        className="px-2 py-0.5 rounded-full text-xs font-medium"
                        style={{
                          background: 'rgba(79,139,255,0.1)',
                          border: '1px solid rgba(79,139,255,0.2)',
                          color: 'var(--color-electric)',
                        }}
                      >
                        {intern.type}
                      </span>
                    </div>
                  </div>
                  <span
                    className="text-sm font-mono px-3 py-1.5 rounded-lg flex-shrink-0"
                    style={{
                      background: 'rgba(255,255,255,0.04)',
                      border: '1px solid rgba(255,255,255,0.08)',
                      color: 'var(--color-text-muted)',
                    }}
                  >
                    {intern.period}
                  </span>
                </div>

                {/* Responsibilities */}
                <div className="mb-6">
                  <h4 className="text-xs font-mono uppercase tracking-widest mb-4" style={{ color: 'var(--color-electric)' }}>
                    Key Responsibilities
                  </h4>
                  <ul className="space-y-3" role="list">
                    {intern.responsibilities.map((resp, j) => (
                      <motion.li
                        key={j}
                        className="flex gap-3 text-sm leading-relaxed"
                        style={{ color: 'var(--color-text-secondary)' }}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: j * 0.06 }}
                        viewport={{ once: true }}
                      >
                        <span
                          className="flex-shrink-0 w-1.5 h-1.5 rounded-full mt-2"
                          style={{ background: 'var(--color-electric)' }}
                          aria-hidden="true"
                        />
                        {resp}
                      </motion.li>
                    ))}
                  </ul>
                </div>

                {/* Tech Stack */}
                <div>
                  <h4 className="text-xs font-mono uppercase tracking-widest mb-3" style={{ color: 'var(--color-electric)' }}>
                    Technology Stack
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {intern.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 rounded-lg text-xs font-medium font-mono"
                        style={{
                          background: 'rgba(79,139,255,0.08)',
                          border: '1px solid rgba(79,139,255,0.2)',
                          color: 'var(--color-electric)',
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  )
}
