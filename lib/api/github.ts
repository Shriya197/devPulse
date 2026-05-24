const BASE = 'https://api.github.com'

export type GithubUser = {
  login: string
  name: string
  avatar_url: string
  bio: string
  public_repos: number
  followers: number
}

export type GithubRepo = {
  id: number
  name: string
  description: string | null
  stargazers_count: number
  language: string | null
  html_url: string
  updated_at: string
}

export async function fetchGithubUser(username: string): Promise<GithubUser> {
  const res = await fetch(`${BASE}/users/${username}`)
  if (!res.ok) throw new Error(`User "${username}" not found`)
  return res.json()
}

export async function fetchGithubRepos(username: string): Promise<GithubRepo[]> {
  const res = await fetch(`${BASE}/users/${username}/repos?per_page=30&sort=updated`)
  if (!res.ok) throw new Error('Failed to fetch repos')
  return res.json()
}