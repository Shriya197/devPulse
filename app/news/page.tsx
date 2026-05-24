'use client'

import { useState } from 'react'
import { StoryList } from '@/components/news/StoryList'

export default function NewsPage() {
  // page is 0-indexed to match HN Algolia API's ?page= param
  const [page, setPage] = useState(0)

  // Scroll to top smoothly when page changes
  function handlePageChange(newPage: number) {
    setPage(newPage)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="min-h-screen bg-base text-primary px-4 py-12" style={{ fontFamily: "'DM Mono', monospace" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Mono:wght@300;400;500&display=swap');
      `}</style>

      <div className="max-w-2xl mx-auto">

        {/* Page header */}
        <div className="mb-10">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-accent text-xs font-mono tracking-widest uppercase">DevPulse</span>
            <span className="text-muted text-xs font-mono">/</span>
            <span className="text-secondary text-xs font-mono">news</span>
          </div>
          <div className="flex items-end justify-between">
            <div>
              <h1 className="text-3xl font-bold text-primary leading-tight" style={{ fontFamily: "'Syne', sans-serif" }}>
                Hacker News
              </h1>
              <p className="mt-1.5 text-secondary text-sm">
                Front page stories, live from the Algolia HN API.
              </p>
            </div>
            {/* Page badge */}
            <span className="text-muted text-xs font-mono mb-1">
              page {page + 1}
            </span>
          </div>
        </div>

        {/* StoryList handles all query state internally */}
        <StoryList page={page} onPageChange={handlePageChange} />

      </div>
    </div>
  )
}