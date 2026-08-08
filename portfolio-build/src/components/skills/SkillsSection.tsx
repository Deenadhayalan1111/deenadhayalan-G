import React from 'react'
import { motion, useMotionTemplate, useMotionValue } from 'framer-motion'
import { SectionWrapper, SectionTitle } from '@/components/layout/SectionWrapper'
import { skills } from '@/data/resume-data'

const categoryConfig = {
  programming: { label: 'Programming Languages', color: '#ff3322', icon: '⌨️', desc: 'Core languages' },
  frontend: { label: 'Frontend Development', color: '#ff6633', icon: '🎨', desc: 'UI & visual layer' },
  backend: { label: 'Backend & APIs', color: '#ffaa44', icon: '⚙️', desc: 'Server & data layer' },
  database: { label: 'Databases', color: '#ffbe1a', icon: '🗄️', desc: 'Data persistence' },
  tools: { label: 'Tools & Platforms', color: '#ff7744', icon: '🛠️', desc: 'Dev toolchain' },
  versionControl: { label: 'Version Control', color: '#ff3388', icon: '🔀', desc: 'Collaboration' },
} as const

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.04,
    },
  },
}

const badgeVariants = {
  hidden: { opacity: 0, scale: 0.8, y: 10 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      type: 'spring',
      stiffness: 260,
      damping: 18,
    },
  },
}

function SkillBadge({ name, color }: { name: string; color: string }) {
  return (
    <motion.div
      className="relative px-3.5 py-2 rounded-xl text-sm font-medium overflow-hidden cursor-default transition-colors duration-300"
      style={{
        background: 'rgba(255, 255, 255, 0.02)',
        border: '1px solid rgba(255, 255, 255, 0.06)',
        color: 'rgba(248, 250, 252, 0.65)',
        fontFamily: "'Space Mono', monospace",
        fontSize: '0.75rem',
      }}
      variants={badgeVariants}
      whileHover={{
        scale: 1.05,
        background: `${color}18`,
        borderColor: `${color}60`,
        color: '#ffffff',
        y: -3,
        boxShadow: `0 8px 24px ${color}25, inset 0 1px 0 rgba(255, 255, 255, 0.12)`,
      }}
      transition={{ type: 'spring', stiffness: 400, damping: 20 }}
      data-cursor="hover"
    >
      <span className="relative z-10">{name}</span>
    </motion.div>
  )
}

function SkillCategory({
  categoryKey,
  items,
  index,
}: {
  categoryKey: keyof typeof categoryConfig
  items: readonly string[]
  index: number
}) {
  const config = categoryConfig[categoryKey]
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  function handleMouseMove({ currentTarget, clientX, clientY }: React.MouseEvent) {
    const { left, top } = currentTarget.getBoundingClientRect()
    mouseX.set(clientX - left)
    mouseY.set(clientY - top)
  }

  return (
    <motion.div
      className="relative rounded-2xl p-6 overflow-hidden group"
      style={{
        background: 'rgba(10, 3, 4, 0.55)',
        border: '1px solid rgba(255, 255, 255, 0.07)',
        backdropFilter: 'blur(24px)',
        boxShadow: '0 10px 40px rgba(0, 0, 0, 0.55), inset 0 1px 0 rgba(255, 255, 255, 0.08)',
      }}
      onMouseMove={handleMouseMove}
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.19, 1, 0.22, 1] }}
      viewport={{ once: true, margin: '-5%' }}
      whileHover={{
        borderColor: `${config.color}45`,
        boxShadow: `0 25px 60px rgba(0, 0, 0, 0.7), 0 0 35px ${config.color}08, inset 0 1px 0 rgba(255, 255, 255, 0.15)`,
        y: -5,
      }}
    >
      {/* Spotlight cursor tracking glow */}
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition duration-300 group-hover:opacity-100"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              250px circle at ${mouseX}px ${mouseY}px,
              ${config.color}15,
              transparent 80%
            )
          `,
        }}
      />

      {/* Corner accent */}
      <div
        className="absolute top-0 right-0 w-20 h-20 opacity-15"
        style={{
          background: `radial-gradient(circle at top right, ${config.color}, transparent 70%)`,
        }}
        aria-hidden="true"
      />

      {/* Header */}
      <div className="flex items-center gap-3 mb-5 relative z-10">
        <div
          className="w-11 h-11 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
          style={{
            background: `${config.color}15`,
            border: `1px solid ${config.color}25`,
            boxShadow: `0 0 20px ${config.color}15`,
          }}
          aria-hidden="true"
        >
          {config.icon}
        </div>
        <div>
          <h3 className="font-display font-semibold text-sm" style={{ color: 'var(--color-text-primary)' }}>
            {config.label}
          </h3>
          <p className="text-xs mt-0.5 font-mono" style={{ color: `${config.color}aa` }}>
            {config.desc} · {items.length} {items.length === 1 ? 'skill' : 'skills'}
          </p>
        </div>
      </div>

      {/* Skills */}
      <motion.div
        className="flex flex-wrap gap-2 relative z-10"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-5%' }}
      >
        {items.map((skill) => (
          <SkillBadge key={skill} name={skill} color={config.color} />
        ))}
      </motion.div>

      {/* Bottom gradient line */}
      <div
        className="mt-5 h-px rounded-full relative z-10"
        style={{ background: `linear-gradient(90deg, ${config.color}50, transparent)` }}
        aria-hidden="true"
      />
    </motion.div>
  )
}

export function SkillsSection() {
  return (
    <SectionWrapper id="skills" label="Skills section">
      <div className="container-wide">
        <SectionTitle
          eyebrow="Technical Arsenal"
          title="Skills & Technologies"
          subtitle="Every tool and technology I've mastered to build premium digital experiences."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {(Object.keys(skills) as (keyof typeof skills)[]).map((key, i) => (
            <SkillCategory
              key={String(key)}
              categoryKey={key}
              items={skills[key]}
              index={i}
            />
          ))}
        </div>

        {/* Total skills count */}
        <motion.div
          className="mt-10 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          viewport={{ once: true }}
        >
          <p className="text-sm font-mono" style={{ color: 'var(--color-text-ghost)' }}>
            {Object.values(skills).flat().length} skills across {Object.keys(skills).length} categories
          </p>
        </motion.div>
      </div>
    </SectionWrapper>
  )
}
