import React, { useRef } from 'react'
import { motion } from 'framer-motion'
import { SectionWrapper, SectionTitle } from '@/components/layout/SectionWrapper'
import { professionalSummary, education, stats } from '@/data/resume-data'
import { useCounterAnimation } from '@/hooks/useScrollAnimation'

function StatCard({ label, value, suffix }: { label: string; value: number; suffix: string }) {
  const { ref, count } = useCounterAnimation(value, 2)
  return (
    <motion.div
      ref={ref as React.RefObject<HTMLDivElement>}
      className="relative rounded-2xl p-6 text-center overflow-hidden group"
      style={{
        background: 'rgba(10, 3, 4, 0.55)',
        border: '1px solid rgba(255, 255, 255, 0.07)',
        boxShadow: '0 10px 30px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.08)',
      }}
      whileHover={{ 
        y: -6, 
        borderColor: 'rgba(255, 102, 51, 0.45)', 
        boxShadow: '0 20px 45px rgba(0, 0, 0, 0.75), 0 0 25px rgba(255, 51, 34, 0.08)',
      }}
      transition={{ duration: 0.4, ease: [0.19, 1, 0.22, 1] }}
    >
      {/* Background Gradient Hover Overlay */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          background: 'radial-gradient(circle at center, rgba(255, 51, 34, 0.04) 0%, rgba(255, 102, 51, 0.01) 100%)'
        }}
      />

      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent 10%, rgba(255, 102, 51, 0.65) 50%, transparent 90%)' }}
        aria-hidden="true"
      />
      <div
        className="font-display font-bold mb-1.5 gradient-text-blue-purple transition-transform duration-500 group-hover:scale-105"
        style={{ fontSize: 'clamp(2rem, 4vw, 2.8rem)', display: 'inline-block' }}
        aria-label={`${value}${suffix} ${label}`}
      >
        {count}{suffix}
      </div>
      <div className="text-sm font-mono" style={{ color: 'var(--color-text-muted)' }}>{label}</div>
    </motion.div>
  )
}

const timelineItems = [
  { year: '2023', title: 'Started B.E. CSE', desc: 'RRASE College of Engineering, Chennai', icon: '🎓', color: '#ff3322' },
  { year: '2024', title: 'Built First Projects', desc: 'Developed RRASE College Website & Personal Portfolio', icon: '🚀', color: '#ff6633' },
  { year: '2025', title: 'Expanded Stack', desc: 'Mastered Java, REST APIs, Supabase & PostgreSQL', icon: '⚡', color: '#ffaa44' },
  { year: '2026', title: 'DOMINOVA Internship', desc: 'Full Stack Dev Intern — real-world client projects', icon: '💼', color: '#ffbe1a' },
] as const

export function AboutSection() {
  return (
    <SectionWrapper id="about" label="About section">
      <div className="container-wide">
        <SectionTitle
          eyebrow="My Story"
          title="About Me"
          subtitle="A passionate engineer building remarkable digital experiences."
        />

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left — Summary + Education */}
          <div className="space-y-6">
            <motion.div
              className="relative rounded-2xl p-8 overflow-hidden"
              style={{
                background: 'rgba(10, 3, 4, 0.55)',
                border: '1px solid rgba(255, 255, 255, 0.075)',
                boxShadow: '0 10px 40px rgba(0, 0, 0, 0.55), inset 0 1px 0 rgba(255, 255, 255, 0.08)',
              }}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, ease: [0.19, 1, 0.22, 1] }}
              viewport={{ once: true }}
            >
              {/* Top glow line */}
              <div
                className="absolute top-0 left-0 right-0 h-px"
                style={{ background: 'linear-gradient(90deg, transparent, rgba(255, 51, 34, 0.4), rgba(255, 102, 51, 0.4), transparent)' }}
                aria-hidden="true"
              />
              {/* Quote marks */}
              <div
                className="absolute top-4 right-6 font-display font-bold opacity-05 select-none"
                style={{ fontSize: '6rem', color: 'var(--color-electric)', lineHeight: 1, opacity: 0.06 }}
                aria-hidden="true"
              >
                &ldquo;
              </div>
              <p
                className="leading-relaxed relative z-10"
                style={{
                  color: 'var(--color-text-secondary)',
                  fontSize: 'clamp(0.9rem, 1.3vw, 1.02rem)',
                  lineHeight: 1.9,
                }}
                data-cursor="text"
              >
                {professionalSummary}
              </p>
            </motion.div>

            {/* Education card */}
            <motion.div
              className="rounded-2xl p-6"
              style={{
                background: 'rgba(10, 3, 4, 0.55)',
                border: '1px solid rgba(255, 255, 255, 0.075)',
                boxShadow: '0 10px 40px rgba(0, 0, 0, 0.55), inset 0 1px 0 rgba(255, 255, 255, 0.08)',
              }}
              whileHover={{ y: -3, borderColor: 'rgba(255, 102, 51, 0.45)', boxShadow: '0 20px 45px rgba(0,0,0,0.7), inset 0 1px 0 rgba(255,255,255,0.15)' }}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center gap-3 mb-4">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center text-xl"
                  style={{ background: 'rgba(255, 255, 255, 0.02)', border: '1px solid rgba(255, 255, 255, 0.08)' }}
                  aria-hidden="true"
                >
                  🎓
                </div>
                <h3 className="font-display font-semibold text-sm uppercase tracking-widest" style={{ color: 'var(--color-electric)' }}>
                  Education
                </h3>
              </div>
              {education.map((edu) => (
                <div key={edu.id}>
                  <div className="font-display font-bold text-lg mb-1" style={{ color: 'var(--color-text-primary)' }}>
                    {edu.degree}
                  </div>
                  <div className="font-medium" style={{ color: 'var(--color-purple)' }}>
                    {edu.field}
                  </div>
                  <div className="mt-2 text-sm" style={{ color: 'var(--color-text-muted)' }}>
                    {edu.institution}
                  </div>
                  <div className="text-xs mt-1 font-mono" style={{ color: 'var(--color-text-ghost)' }}>
                    {edu.period}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right — Journey timeline */}
          <div>
            <h3 className="font-display font-semibold text-lg mb-8" style={{ color: 'var(--color-text-secondary)' }}>
              Journey
            </h3>

            <div className="relative pl-6">
              {/* Vertical line */}
              <div
                className="absolute left-2 top-3 bottom-3 w-px"
                style={{ background: 'linear-gradient(to bottom, var(--color-electric), var(--color-purple), var(--color-cyan), transparent)' }}
                aria-hidden="true"
              />

              <div className="space-y-6">
                {timelineItems.map((item, i) => (
                  <motion.div
                    key={item.year}
                    className="relative"
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: i * 0.1 }}
                    viewport={{ once: true }}
                  >
                    {/* Timeline dot */}
                    <div
                      className="absolute -left-6 w-4 h-4 rounded-full border-2 flex items-center justify-center"
                      style={{
                        background: `${item.color}30`,
                        borderColor: item.color,
                        boxShadow: `0 0 12px ${item.color}50`,
                        top: '0.75rem',
                        marginLeft: '-0.5rem',
                      }}
                      aria-hidden="true"
                    >
                      <div
                        className="w-1.5 h-1.5 rounded-full"
                        style={{ background: item.color }}
                      />
                    </div>

                    <motion.div
                      className="rounded-xl p-4 ml-4"
                      style={{
                        background: 'rgba(255, 255, 255, 0.015)',
                        border: '1px solid rgba(255, 255, 255, 0.05)',
                        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.35), inset 0 1px 0 rgba(255, 255, 255, 0.05)',
                      }}
                      whileHover={{
                        background: `${item.color}0c`,
                        borderColor: `${item.color}45`,
                        x: 6,
                        boxShadow: `0 12px 30px rgba(0, 0, 0, 0.55), inset 0 1px 0 rgba(255, 255, 255, 0.1)`,
                      }}
                      transition={{ duration: 0.35, ease: [0.19, 1, 0.22, 1] }}
                    >
                      <div className="flex items-center gap-2 mb-1.5">
                        <span className="text-lg" aria-hidden="true">{item.icon}</span>
                        <span
                          className="font-mono text-xs tracking-widest"
                          style={{ color: item.color }}
                        >
                          {item.year}
                        </span>
                      </div>
                      <div className="font-display font-semibold text-sm mb-1" style={{ color: 'var(--color-text-primary)' }}>
                        {item.title}
                      </div>
                      <div className="text-xs leading-relaxed" style={{ color: 'var(--color-text-muted)' }}>
                        {item.desc}
                      </div>
                    </motion.div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16">
          {stats.map((stat) => (
            <StatCard key={stat.label} label={stat.label} value={stat.value} suffix={stat.suffix} />
          ))}
        </div>
      </div>
    </SectionWrapper>
  )
}
