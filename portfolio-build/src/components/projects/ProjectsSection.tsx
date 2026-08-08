import React from 'react'
import { motion } from 'framer-motion'
import { SectionWrapper, SectionTitle } from '@/components/layout/SectionWrapper'
import { projects } from '@/data/resume-data'

import rraseWebsiteImg from '@/assets/rrase_college_website.png'
import personalPortfolioImg from '@/assets/personal_portfolio.png'
import fullStackWebAppImg from '@/assets/full_stack_web_app.png'

const projectImages: Record<string, string> = {
  'rrase-college-website': rraseWebsiteImg,
  'personal-portfolio': personalPortfolioImg,
  'fullstack-web-app': fullStackWebAppImg,
}

const projectColors = [
  { bg: 'linear-gradient(135deg, #3b0712 0%, #58081a 50%, #760921 100%)', accent: '#ff3322' },
  { bg: 'linear-gradient(135deg, #58081a 0%, #7c2d12 50%, #9a3412 100%)', accent: '#ff6633' },
  { bg: 'linear-gradient(135deg, #7c2d12 0%, #9a3412 50%, #b45309 100%)', accent: '#ffaa44' },
]

function ProjectCard({ project, index }: { project: typeof projects[number]; index: number }) {
  const color = projectColors[index % projectColors.length]
  const imageSrc = projectImages[project.id]

  return (
    <motion.article
      className="card-premium group relative overflow-hidden flex flex-col h-full"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.12, ease: [0.19, 1, 0.22, 1] }}
      viewport={{ once: true, margin: '-5%' }}
      aria-label={`Project: ${project.title}`}
    >
      {/* Project preview area */}
      <div className="relative overflow-hidden" style={{ height: '200px' }}>
        {/* Background Image / Gradient fallback */}
        {imageSrc ? (
          <motion.img
            src={imageSrc}
            alt={project.title}
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
            style={{ filter: 'brightness(0.7) contrast(1.1)' }}
          />
        ) : (
          <div
            className="absolute inset-0"
            style={{ background: color.bg }}
          />
        )}

        {/* Ambient Dark Overlay */}
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(to bottom, rgba(3,0,1,0) 30%, rgba(3,0,1,0.85) 100%)',
          }}
          aria-hidden="true"
        />

        {/* Animated shimmer glow on hover */}
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700"
          style={{
            background: `radial-gradient(circle at center, ${color.accent}22 0%, transparent 70%)`,
          }}
          aria-hidden="true"
        />

        {/* Category badge */}
        <div className="absolute top-5 left-5 z-10">
          <span
            className="px-3 py-1.5 rounded-full text-xs font-semibold font-mono"
            style={{
              background: 'rgba(6,1,1,0.75)',
              backdropFilter: 'blur(10px)',
              border: `1px solid rgba(255,255,255,0.12)`,
              color: 'rgba(255,255,255,0.95)',
              letterSpacing: '0.05em',
            }}
          >
            {project.category}
          </span>
        </div>

        {/* Index number */}
        <div
          className="absolute top-4 right-5 font-mono font-bold opacity-30 z-10"
          style={{ fontSize: '3rem', color: 'white', lineHeight: 1 }}
          aria-hidden="true"
        >
          0{index + 1}
        </div>
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-grow">
        <h3
          className="font-display font-bold text-lg mb-2 transition-colors duration-300 group-hover:text-white"
          style={{ color: 'var(--color-text-primary)' }}
        >
          {project.title}
        </h3>
        <p
          className="text-sm leading-relaxed mb-5"
          style={{ color: 'var(--color-text-muted)', minHeight: '3.5rem' }}
        >
          {project.description}
        </p>

        {/* Tech stack */}
        <div className="flex flex-wrap gap-1.5 mb-6 mt-auto">
          {project.techStack.map((tech) => (
            <motion.span
              key={tech}
              className="px-2.5 py-1 rounded-lg text-xs font-mono font-medium"
              style={{
                background: 'rgba(255, 255, 255, 0.02)',
                border: '1px solid rgba(255, 255, 255, 0.06)',
                color: 'rgba(248, 250, 252, 0.75)',
              }}
              whileHover={{
                background: `${color.accent}15`,
                borderColor: `${color.accent}40`,
                color: '#ffffff',
                y: -1,
              }}
              transition={{ duration: 0.2 }}
            >
              {tech}
            </motion.span>
          ))}
        </div>

        {/* Action buttons */}
        <div
          className="flex gap-3 pt-4"
          style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}
        >
          <motion.a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-medium transition-all"
            style={{
              background: 'rgba(255, 255, 255, 0.02)',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              color: 'rgba(248, 250, 252, 0.7)',
              textDecoration: 'none',
            }}
            whileHover={{ 
              background: 'rgba(255, 255, 255, 0.05)', 
              color: '#ffffff', 
              borderColor: 'rgba(255, 255, 255, 0.16)',
              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.2)'
            }}
            whileTap={{ scale: 0.97 }}
            data-cursor="hover"
            aria-label={`View ${project.title} source on GitHub`}
          >
            <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
            </svg>
            Source
          </motion.a>

          {project.liveUrl ? (
            <motion.a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold"
              style={{
                background: `linear-gradient(135deg, ${color.accent}, #ff5a1f)`,
                color: 'white',
                textDecoration: 'none',
              }}
              whileHover={{ 
                scale: 1.03, 
                boxShadow: `0 8px 25px ${color.accent}45, 0 0 15px ${color.accent}20` 
              }}
              whileTap={{ scale: 0.97 }}
              data-cursor="hover"
              aria-label={`View live demo of ${project.title}`}
            >
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
              Live Demo
            </motion.a>
          ) : (
            <div
              className="flex-1 flex items-center justify-center py-2.5 rounded-xl text-xs font-mono"
              style={{ background: 'rgba(255,255,255,0.02)', color: 'rgba(255,255,255,0.2)', border: '1px solid rgba(255,255,255,0.06)' }}
            >
              Coming Soon
            </div>
          )}
        </div>
      </div>
    </motion.article>
  )
}

export function ProjectsSection() {
  return (
    <SectionWrapper id="projects" label="Projects section">
      <div className="container-wide">
        <SectionTitle
          eyebrow="Featured Work"
          title="Projects"
          subtitle="Real-world applications I've engineered — from responsive frontends to full stack systems."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>

        <motion.div
          className="mt-12 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          viewport={{ once: true }}
        >
          <motion.a
            href="https://github.com/Deenadhayalan1111"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-7 py-3 rounded-xl text-sm font-medium"
            style={{
              background: 'rgba(91,157,255,0.07)',
              border: '1px solid rgba(91,157,255,0.2)',
              color: 'rgba(255,255,255,0.6)',
              textDecoration: 'none',
            }}
            whileHover={{
              background: 'rgba(91,157,255,0.14)',
              borderColor: 'rgba(91,157,255,0.4)',
              color: 'white',
              scale: 1.02,
            }}
            whileTap={{ scale: 0.97 }}
            data-cursor="hover"
            aria-label="View all repositories on GitHub"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
            </svg>
            View all repos on GitHub →
          </motion.a>
        </motion.div>
      </div>
    </SectionWrapper>
  )
}
