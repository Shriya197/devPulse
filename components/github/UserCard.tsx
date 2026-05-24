'use client'

import Image from 'next/image'
import { useGithubUser } from '@/hooks/useGithub'
import { Spinner } from '@/components/ui/Spinner'
import { ErrorMessage } from '../ui/ErrorMessage'


type UserCardProps = {
  username: string
}

export function UserCard({ username }: UserCardProps) {
  const { data: user, isLoading, isError, error, refetch } = useGithubUser(username)

  // Loading state: first fetch, no cached data
  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-48">
        <Spinner size="lg" label="Fetching profile..." />
      </div>
    )
  }

  // Error state: network failure or 404
  if (isError) {
    return <ErrorMessage error={error as Error} retry={refetch} />
  }

  // No data guard 
  if (!user) return null

  return (
    <div className="
      relative overflow-hidden
      border border-border rounded-lg
      bg-surface/60 backdrop-blur-sm
      p-6
      transition-all duration-300
      hover:border-border-strong
    ">
      {/* Subtle top accent line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-400/40 to-transparent" />

      <div className="flex items-start gap-5">
        {/* Avatar */}
        <div className="relative flex-shrink-0">
          <Image
            src={user.avatar_url}
            alt={user.login}
            width={72}
            height={72}
            className="rounded-lg grayscale hover:grayscale-0 transition-all duration-500"
          />
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-baseline gap-2 flex-wrap">
            <h2 className="text-primary font-semibold text-lg leading-tight truncate" style={{ fontFamily: "'Syne', sans-serif" }}>
              {user.name || user.login}
            </h2>
            <span className="text-secondary text-sm font-mono">@{user.login}</span>
          </div>

          {user.bio && (
            <p className="mt-1.5 text-secondary text-sm leading-relaxed line-clamp-2">
              {user.bio}
            </p>
          )}

          {/* Stats row */}
          <div className="mt-4 flex items-center gap-5">
            <Stat label="Repos" value={user.public_repos} />
            <div className="w-px h-6 bg-zinc-800" />
            <Stat label="Followers" value={formatNum(user.followers)} />
          </div>
        </div>
      </div>
    </div>
  )
}

// Small inline stat component — no need for its own file
function Stat({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="flex flex-col gap-0.5">
      <span className="text-primary text-base font-mono font-semibold">{value}</span>
      <span className="text-muted text-[10px] tracking-widest uppercase">{label}</span>
    </div>
  )
}

function formatNum(n: number): string {
  if (n >= 1000) return `${(n / 1000).toFixed(1)}k`
  return String(n)
}