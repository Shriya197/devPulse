import { fetchGithubRepos, fetchGithubUser } from '@/lib/api/github'
import { useQuery } from '@tanstack/react-query'



export function useGithubUser(username: string) {
  return useQuery({
    queryKey: ['github', 'user', username],  // ← cache key
    queryFn: () => fetchGithubUser(username),
    enabled: !!username,  // don't run if username is empty
  })
}

export function useGithubRepos(username: string) {
  return useQuery({
    queryKey: ['github', 'repos', username],
    queryFn: () => fetchGithubRepos(username),
    enabled: !!username,
  })
}