import React from 'react'
import { motion } from 'framer-motion'
import { SectionWrapper, SectionTitle } from '@/components/layout/SectionWrapper'
import { achievements } from '@/data/resume-data'

const achievementColors = [
  '#ff3322',
  '#ff6633',
  '#ffaa44',
  '#ffbe1a',
  '#ff3388',
] as const

export function AchievementsSection() {
  return (
    <SectionWrapper id="achievements" label="Achievements section">
      <div className="container-wide">
        <SectionTitle
          eyebrow="Milestones"
          title="Achievements"
          subtitle="Key accomplishments and recognitions that define my growth as an engineer."
          center
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {achievements.map((achievement, i) => {
            const color = achievementColors[i % achievementColors.length]
            return (
              <motion.div
                key={achievement.id}
                className="relative rounded-2xl p-7 overflow-hidden text-center"
                style={{
                  background: 'rgba(10, 3, 4, 0.55)',
                  border: '1px solid rgba(255, 255, 255, 0.07)',
                  boxShadow: '0 10px 40px rgba(0, 0, 0, 0.55), inset 0 1px 0 rgba(255, 255, 255, 0.08)',
                }}
                initial={{ opacity: 0, y: 30, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.55, delay: i * 0.09, ease: [0.19, 1, 0.22, 1] }}
                viewport={{ once: true }}
                whileHover={{
                  y: -7,
                  borderColor: `${color}45`,
                  boxShadow: `0 25px 60px rgba(0, 0, 0, 0.7), 0 0 35px ${color}10, inset 0 1px 0 rgba(255, 255, 255, 0.15)`,
                  scale: 1.015,
                }}
              >
                {/* Corner glow */}
                <div
                  className="absolute -top-10 -right-10 w-32 h-32 rounded-full opacity-10"
                  style={{ background: `radial-gradient(circle, ${color}, transparent 70%)` }}
                  aria-hidden="true"
                />

                {/* Top border accent */}
                <div
                  className="absolute top-0 left-1/4 right-1/4 h-px"
                  style={{ background: `linear-gradient(90deg, transparent, ${color}60, transparent)` }}
                  aria-hidden="true"
                />

                <div
                  className="text-4xl mb-4"
                  aria-hidden="true"
                  style={{ filter: `drop-shadow(0 0 14px ${color}50)` }}
                >
                  {achievement.icon}
                </div>

                {achievement.metric && (
                  <div
                    className="font-display font-bold mb-2"
                    style={{
                      fontSize: 'clamp(1.8rem, 4vw, 2.5rem)',
                      background: `linear-gradient(135deg, ${color}, white)`,
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      backgroundClip: 'text',
                    }}
                    aria-label={`${achievement.metric} ${achievement.title}`}
                  >
                    {achievement.metric}
                  </div>
                )}

                <h3
                  className="font-display font-semibold mb-3"
                  style={{ color: 'var(--color-text-primary)', fontSize: '0.95rem' }}
                >
                  {achievement.title}
                </h3>

                <p className="text-sm leading-relaxed" style={{ color: 'var(--color-text-muted)' }}>
                  {achievement.description}
                </p>

                <div
                  className="mt-5 h-px"
                  style={{ background: `linear-gradient(90deg, transparent, ${color}40, transparent)` }}
                  aria-hidden="true"
                />
              </motion.div>
            )
          })}
        </div>
      </div>
    </SectionWrapper>
  )
}
