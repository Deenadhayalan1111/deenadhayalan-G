import { useState, useEffect, useCallback } from 'react'

interface GitHubRepo {
  id: number
  name: string
  full_name: string
  html_url: string
  description: string | null
  homepage: string | null
  language: string | null
  stargazers_count: number
  forks_count: number
  updated_at: string
  created_at: string
  topics: string[]
  visibility: string
  size: number
}

interface GitHubUser {
  login: string
  name: string | null
  bio: string | null
  public_repos: number
  followers: number
  following: number
  avatar_url: string
  html_url: string
  created_at: string
}

interface GitHubData {
  user: GitHubUser | null
  repos: GitHubRepo[]
  languages: Record<string, number>
  isLoading: boolean
  error: string | null
}

const GITHUB_USERNAME = 'Deenadhayalan1111'
const CACHE_KEY = 'github_data_cache'
const CACHE_TTL = 1000 * 60 * 30 // 30 minutes

// Fallback static data for when API is rate-limited
const FALLBACK_DATA = {
  repos: [
    { id: 1, name: 'part-ha', full_name: 'Deenadhayalan1111/part-ha', html_url: 'https://github.com/Deenadhayalan1111/part-ha', description: null, homepage: null, language: 'TypeScript', stargazers_count: 0, forks_count: 0, updated_at: '2026-07-26', created_at: '2026-07-26', topics: [], visibility: 'public', size: 34 },
    { id: 2, name: 'party-hall', full_name: 'Deenadhayalan1111/party-hall', html_url: 'https://github.com/Deenadhayalan1111/party-hall', description: null, homepage: null, language: 'TypeScript', stargazers_count: 0, forks_count: 0, updated_at: '2026-07-26', created_at: '2026-07-26', topics: [], visibility: 'public', size: 34 },
    { id: 3, name: 'dominova-portfolio', full_name: 'Deenadhayalan1111/dominova-portfolio', html_url: 'https://github.com/Deenadhayalan1111/dominova-portfolio', description: null, homepage: null, language: null, stargazers_count: 0, forks_count: 0, updated_at: '2026-07-25', created_at: '2026-07-25', topics: [], visibility: 'public', size: 0 },
    { id: 4, name: 'marriage-hall', full_name: 'Deenadhayalan1111/marriage-hall', html_url: 'https://github.com/Deenadhayalan1111/marriage-hall', description: null, homepage: null, language: 'TypeScript', stargazers_count: 0, forks_count: 0, updated_at: '2026-07-24', created_at: '2026-07-24', topics: [], visibility: 'public', size: 24 },
    { id: 5, name: 'dominova-updated-file', full_name: 'Deenadhayalan1111/dominova-updated-file', html_url: 'https://github.com/Deenadhayalan1111/dominova-updated-file', description: null, homepage: 'https://dominova-updated-file.vercel.app', language: 'JavaScript', stargazers_count: 0, forks_count: 0, updated_at: '2026-07-21', created_at: '2026-07-21', topics: [], visibility: 'public', size: 12537 },
    { id: 6, name: 'dominova-', full_name: 'Deenadhayalan1111/dominova-', html_url: 'https://github.com/Deenadhayalan1111/dominova-', description: null, homepage: 'https://dominova-portfolio1.vercel.app', language: 'JavaScript', stargazers_count: 0, forks_count: 0, updated_at: '2026-07-21', created_at: '2026-07-21', topics: [], visibility: 'public', size: 12536 },
  ] as GitHubRepo[],
  languages: { TypeScript: 3, JavaScript: 2 },
}

function getFromCache(): GitHubData | null {
  try {
    const cached = sessionStorage.getItem(CACHE_KEY)
    if (!cached) return null
    const { data, timestamp } = JSON.parse(cached)
    if (Date.now() - timestamp > CACHE_TTL) return null
    return data
  } catch {
    return null
  }
}

function setCache(data: Partial<GitHubData>) {
  try {
    sessionStorage.setItem(CACHE_KEY, JSON.stringify({ data, timestamp: Date.now() }))
  } catch {
    // sessionStorage not available
  }
}

export function useGitHub(): GitHubData {
  const [data, setData] = useState<GitHubData>({
    user: null,
    repos: [],
    languages: {},
    isLoading: true,
    error: null,
  })

  const fetchGitHubData = useCallback(async () => {
    // Check cache first
    const cached = getFromCache()
    if (cached) {
      setData({ ...cached, isLoading: false, error: null })
      return
    }

    try {
      const headers: RequestInit = {
        headers: { 'Accept': 'application/vnd.github.v3+json' },
      }

      const [userRes, reposRes] = await Promise.all([
        fetch(`https://api.github.com/users/${GITHUB_USERNAME}`, headers),
        fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=30`, headers),
      ])

      // Handle rate limiting gracefully
      if (userRes.status === 403 || reposRes.status === 403) {
        setData(prev => ({
          ...prev,
          ...FALLBACK_DATA,
          isLoading: false,
          error: 'rate_limited',
        }))
        return
      }

      if (!userRes.ok || !reposRes.ok) {
        throw new Error('GitHub API request failed')
      }

      const user: GitHubUser = await userRes.json()
      const repos: GitHubRepo[] = await reposRes.json()

      // Aggregate languages across repos
      const languageCounts: Record<string, number> = {}
      repos.forEach(repo => {
        if (repo.language) {
          languageCounts[repo.language] = (languageCounts[repo.language] || 0) + 1
        }
      })

      const result = { user, repos, languages: languageCounts, isLoading: false, error: null }
      setCache(result)
      setData(result)
    } catch {
      // Fall back to static data
      setData({
        user: null,
        repos: FALLBACK_DATA.repos,
        languages: FALLBACK_DATA.languages,
        isLoading: false,
        error: 'network_error',
      })
    }
  }, [])

  useEffect(() => {
    fetchGitHubData()
  }, [fetchGitHubData])

  return data
}
