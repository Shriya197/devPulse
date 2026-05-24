'use client'

import { useHNStories } from '@/hooks/useHackerNews'
import { Spinner } from '@/components/ui/Spinner'
import { ErrorMessage } from '../ui/ErrorMessage'


type StoryListProps = {
  page: number
  onPageChange: (page: number) => void
}

export function StoryList({ page, onPageChange }: StoryListProps) {
  // isFetching: true when any background fetch is happening (including pagination)
  // isLoading: true only on the very first fetch for this query key
  const {
    data,
    isLoading,
    isFetching,
    isError,
    error,
    refetch,
  } = useHNStories(page)

  if (isLoading) {
    return (
      <div className="flex justify-center py-16">
        <Spinner size="lg" label="Loading stories..." />
      </div>
    )
  }

  if (isError) {
    return <ErrorMessage error={error as Error} retry={refetch} />
  }

  if (!data) return null

  const { hits: stories, nbPages } = data

  return (
    <div>
      {/* Header row with subtle fetching indicator */}
      <div className="flex items-center justify-between mb-5">
        <h3 className="text-secondary text-xs tracking-[0.2em] uppercase font-mono">
          Front Page
        </h3>
        {/* 
          isFetching shows a spinner even when we HAVE cached data.
          This is the subtle "refreshing in background" indicator.
          It only appears during pagination or background refetches —
          not during the initial load (Spinner handles that above).
        */}
        {isFetching && !isLoading && (
          <div className="flex items-center gap-2">
            <Spinner size="sm" />
            <span className="text-muted text-xs font-mono">updating</span>
          </div>
        )}
      </div>

      {/* Story list */}
      <ol className="space-y-px">
        {stories.map((story, index) => (
          <li key={story.objectID}>
            <a
              href={story.url ?? `https://news.ycombinator.com/item?id=${story.objectID}`}
              target="_blank"
              rel="noopener noreferrer"
              className="
                group flex items-start gap-4 py-3.5 px-1
                border-b border-border/60 last:border-0
                hover:bg-surface/40 rounded-sm
                transition-colors duration-150
              "
            >
              {/* Story index number */}
              <span className="
                flex-shrink-0 w-6 text-right
                text-muted text-xs font-mono mt-0.5
              ">
                {page * 30 + index + 1}
              </span>

              <div className="flex-1 min-w-0">
                {/* Title */}
                <p className="
                  text-zinc-200 text-sm leading-snug
                  group-hover:text-accent
                  transition-colors duration-150
                " style={{ fontFamily: "'Syne', sans-serif" }}>
                  {story.title}
                </p>

                {/* Meta row */}
                <div className="mt-1.5 flex items-center gap-3 flex-wrap">
                  <MetaBit>▲ {story.points ?? 0}</MetaBit>
                  <MetaBit>💬 {story.num_comments ?? 0}</MetaBit>
                  <MetaBit>by {story.author}</MetaBit>
                  <MetaBit>{formatTime(story.created_at)}</MetaBit>
                  {story.url && (
                    <MetaBit>{getDomain(story.url)}</MetaBit>
                  )}
                </div>
              </div>
            </a>
          </li>
        ))}
      </ol>

      {/* Pagination */}
      <div className="mt-8 flex items-center justify-between">
        <button
          onClick={() => onPageChange(Math.max(0, page - 1))}
          disabled={page === 0}
          className="
            px-4 py-2 text-xs font-mono tracking-widest uppercase
            border border-border text-secondary
            hover:border-amber-400/50 hover:text-accent
            disabled:opacity-30 disabled:cursor-not-allowed
            transition-colors duration-200 rounded-sm
          "
        >
          ← Prev
        </button>

        <div className="flex items-center gap-1.5">
          {getPaginationRange(page, nbPages).map((p, i) =>
            p === '...' ? (
              <span key={`ellipsis-${i}`} className="text-muted text-xs font-mono px-1">…</span>
            ) : (
              <button
                key={p}
                onClick={() => onPageChange(Number(p))}
                className={`
                  w-7 h-7 text-xs font-mono rounded-sm
                  transition-colors duration-150
                  ${page === p
                    ? 'bg-accent text-zinc-900 font-semibold'
                    : 'text-secondary hover:text-zinc-300 border border-border hover:border-zinc-600'}
                `}
              >
                {Number(p) + 1}
              </button>
            )
          )}
        </div>

        <button
          onClick={() => onPageChange(Math.min(nbPages - 1, page + 1))}
          disabled={page >= nbPages - 1}
          className="
            px-4 py-2 text-xs font-mono tracking-widest uppercase
            border border-border text-secondary
            hover:border-amber-400/50 hover:text-accent
            disabled:opacity-30 disabled:cursor-not-allowed
            transition-colors duration-200 rounded-sm
          "
        >
          Next →
        </button>
      </div>
    </div>
  )
}

// Tiny inline component for meta bits
function MetaBit({ children }: { children: React.ReactNode }) {
  return (
    <span className="text-muted text-[11px] font-mono">{children}</span>
  )
}

function formatTime(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime()
  const hrs = Math.floor(diff / 36e5)
  if (hrs < 1) return `${Math.floor(diff / 6e4)}m ago`
  if (hrs < 24) return `${hrs}h ago`
  return `${Math.floor(hrs / 24)}d ago`
}

function getDomain(url: string): string {
  try {
    return new URL(url).hostname.replace('www.', '')
  } catch {
    return ''
  }
}

// Build a smart pagination range: [0,1,2,...,last] with ellipsis
function getPaginationRange(current: number, total: number): (number | '...')[] {
  const pages: (number | '...')[] = []
  const maxVisible = 5
  if (total <= maxVisible + 2) {
    return Array.from({ length: total }, (_, i) => i)
  }
  pages.push(0)
  if (current > 2) pages.push('...')
  for (let i = Math.max(1, current - 1); i <= Math.min(total - 2, current + 1); i++) {
    pages.push(i)
  }
  if (current < total - 3) pages.push('...')
  pages.push(total - 1)
  return pages
}