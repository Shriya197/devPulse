const BASE = 'https://hn.algolia.com/api/v1'

export type HNStory = {
  objectID: string
  title: string
  url: string | null
  author: string
  points: number
  num_comments: number
  created_at: string
}

export type HNResponse = {
  hits: HNStory[]
  nbPages: number
}

export async function fetchHNStories(page = 0): Promise<HNResponse> {
  const res = await fetch(`${BASE}/search?tags=front_page&page=${page}`)
  if (!res.ok) throw new Error('Failed to fetch stories')
  return res.json()
}