import React from 'react'
import { motion } from 'framer-motion'
import { SectionWrapper, SectionTitle } from '@/components/layout/SectionWrapper'
import { useGitHub } from '@/hooks/useGitHub'

const LANGUAGE_COLORS: Record<string, string> = {
  TypeScript: '#3178c6',
  JavaScript: '#f1e05a',
  Java: '#b07219',
  Python: '#3572A5',
  HTML: '#e34c26',
  CSS: '#563d7c',
  default: '#6e7681',
}

export function GitHubSection() {
  const { user, repos, languages, isLoading, error } = useGitHub()

  const topRepos = repos.filter(r => r.size > 0 || r.language).slice(0, 6)
  const totalLanguages = Object.keys(languages).length

  return (
    <SectionWrapper id="github" label="GitHub section">
      <div className="container-wide">
        <SectionTitle
          eyebrow="Open Source"
          title="GitHub Activity"
          subtitle="Live data from my GitHub profile — always up to date."
        />

        {/* Stats bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {[
            { label: 'Public Repos', value: user?.public_repos ?? repos.length, icon: '📦' },
            { label: 'Languages', value: totalLanguages, icon: '💻' },
            { label: 'Followers', value: user?.followers ?? 0, icon: '👥' },
            { label: 'Member Since', value: user ? new Date(user.created_at).getFullYear() : 2025, icon: '📅' },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              className="glass rounded-2xl p-5 text-center border-gradient"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              viewport={{ once: true }}
            >
              <div className="text-2xl mb-2" aria-hidden="true">{stat.icon}</div>
              <div className="text-2xl font-display font-bold gradient-text-blue-purple">{stat.value}</div>
              <div className="text-xs mt-1" style={{ color: 'var(--color-text-muted)' }}>{stat.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Language distribution */}
        {Object.keys(languages).length > 0 && (
          <motion.div
            className="glass rounded-2xl p-6 mb-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="font-display font-semibold mb-5 text-sm" style={{ color: 'var(--color-text-secondary)' }}>
              Language Distribution
            </h3>
            <div className="space-y-3">
              {Object.entries(languages).map(([lang, count]) => {
                const total = Object.values(languages).reduce((a, b) => a + b, 0)
                const pct = Math.round((count / total) * 100)
                const color = LANGUAGE_COLORS[lang] || LANGUAGE_COLORS.default

                return (
                  <div key={lang} className="flex items-center gap-4">
                    <div
                      className="w-3 h-3 rounded-full flex-shrink-0"
                      style={{ background: color }}
                      aria-hidden="true"
                    />
                    <span className="text-sm w-24 flex-shrink-0 font-mono" style={{ color: 'var(--color-text-secondary)' }}>
                      {lang}
                    </span>
                    <div
                      className="flex-1 h-2 rounded-full overflow-hidden"
                      style={{ background: 'rgba(255,255,255,0.06)' }}
                      role="progressbar"
                      aria-valuenow={pct}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-label={`${lang}: ${pct}%`}
                    >
                      <motion.div
                        className="h-full rounded-full"
                        style={{ background: color }}
                        initial={{ width: 0 }}
                        whileInView={{ width: `${pct}%` }}
                        transition={{ duration: 1, ease: 'easeOut', delay: 0.2 }}
                        viewport={{ once: true }}
                      />
                    </div>
                    <span className="text-xs font-mono flex-shrink-0" style={{ color: 'var(--color-text-muted)' }}>
                      {pct}%
                    </span>
                  </div>
                )
              })}
            </div>
          </motion.div>
        )}

        {/* Repositories grid */}
        <div>
          <h3 className="font-display font-semibold mb-6 text-lg" style={{ color: 'var(--color-text-secondary)' }}>
            Recent Repositories
          </h3>
          {isLoading ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="glass rounded-2xl p-5 h-32 animate-pulse" />
              ))}
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {(topRepos.length > 0 ? topRepos : repos.slice(0, 6)).map((repo, i) => (
                <motion.a
                  key={repo.id}
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass rounded-xl p-5 glass-hover no-underline block"
                  style={{ textDecoration: 'none' }}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.06 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -3 }}
                  data-cursor="hover"
                  aria-label={`View ${repo.name} repository on GitHub`}
                >
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <h4
                      className="font-mono font-semibold text-sm truncate"
                      style={{ color: 'var(--color-electric)' }}
                    >
                      {repo.name}
                    </h4>
                    <svg className="w-4 h-4 flex-shrink-0 opacity-40" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </div>
                  {repo.description && (
                    <p className="text-xs mb-3 line-clamp-2" style={{ color: 'var(--color-text-muted)' }}>
                      {repo.description}
                    </p>
                  )}
                  <div className="flex items-center gap-3">
                    {repo.language && (
                      <div className="flex items-center gap-1.5">
                        <div
                          className="w-2.5 h-2.5 rounded-full"
                          style={{ background: LANGUAGE_COLORS[repo.language] || LANGUAGE_COLORS.default }}
                          aria-hidden="true"
                        />
                        <span className="text-xs font-mono" style={{ color: 'var(--color-text-muted)' }}>
                          {repo.language}
                        </span>
                      </div>
                    )}
                    <span className="text-xs" style={{ color: 'var(--color-text-ghost)' }}>
                      {new Date(repo.updated_at).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
                    </span>
                  </div>
                </motion.a>
              ))}
            </div>
          )}
          {error === 'rate_limited' && (
            <p className="text-center mt-4 text-xs" style={{ color: 'var(--color-text-ghost)' }}>
              Showing cached data — GitHub API rate limit reached
            </p>
          )}
        </div>

        <motion.div
          className="mt-10 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <a
            href="https://github.com/Deenadhayalan1111"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold"
            style={{
              background: 'linear-gradient(135deg, #4f8bff, #8b5cf6)',
              color: 'white',
              textDecoration: 'none',
            }}
            data-cursor="hover"
            aria-label="View full GitHub profile"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
            </svg>
            View Full GitHub Profile
          </a>
        </motion.div>
      </div>
    </SectionWrapper>
  )
}
