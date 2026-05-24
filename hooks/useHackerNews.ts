import { fetchHNStories } from '@/lib/api/hackernews'
import { useQuery } from '@tanstack/react-query'


export function useHNStories(page = 0) {
  return useQuery({
    queryKey: ['hn', 'stories', page],
    queryFn: () => fetchHNStories(page),
    placeholderData: (prev) => prev, // keep old data visible while new page loads
  })
}