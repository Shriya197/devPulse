'use client'
import { useGithubRepos } from '@/hooks/useGithub'
import { Spinner } from '@/components/ui/Spinner'
import { ErrorMessage } from '@/components/ui/ErrorMessage'

type RepoListProps = {
  username: string
}

// Language color map — purely cosmetic, add more as needed
const LANG_COLORS: Record<string, string> = {
  TypeScript: '#3178c6',
  JavaScript: '#f1e05a',
  Python: '#3572A5',
  Rust: '#dea584',
  Go: '#00ADD8',
  C: '#555555',
  'C++': '#f34b7d',
  Ruby: '#701516',
  Java: '#b07219',
  Swift: '#F05138',
}

export function RepoList({ username }: RepoListProps) {
  const { data: repos, isLoading, isError, error, refetch } = useGithubRepos(username)

  if (isLoading) {
    return (
      <div className="flex justify-center py-12">
        <Spinner size="lg" label="Loading repositories..." />
      </div>
    )
  }

  if (isError) {
    return <ErrorMessage error={error as Error} retry={refetch} />
  }

  if (!repos || repos.length === 0) {
    return (
      <div className="text-center py-12 text-muted font-mono text-sm">
        No repositories found.
      </div>
    )
  }

  return (
    <div className="space-y-2">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-secondary text-xs tracking-[0.2em] uppercase font-mono">
          Repositories
        </h3>
        <span className="text-muted text-xs font-mono">{repos.length} shown</span>
      </div>

      <div className="grid gap-2">
        {repos.map((repo) => (
          <a
            key={repo.id}
            href={repo.html_url}
            target="_blank"
            rel="noopener noreferrer"
            className="
              group block
              border border-border/80 rounded-md
              bg-surface/40 hover:bg-surface/80
              hover:border-border-strong
              p-4
              transition-all duration-200
            "
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex-1 min-w-0">
                {/* Repo name */}
                <p className="
                  text-zinc-200 text-sm font-mono font-medium
                  group-hover:text-accent
                  transition-colors duration-200
                  truncate
                ">
                  {repo.name}
                </p>

                {/* Description */}
                {repo.description && (
                  <p className="mt-1 text-secondary text-xs leading-relaxed line-clamp-1">
                    {repo.description}
                  </p>
                )}
              </div>

              {/* Stars */}
              {repo.stargazers_count > 0 && (
                <div className="flex items-center gap-1 flex-shrink-0">
                  <span className="text-accent/60 text-xs">★</span>
                  <span className="text-secondary text-xs font-mono">
                    {formatStars(repo.stargazers_count)}
                  </span>
                </div>
              )}
            </div>

            {/* Footer: language + updated */}
            <div className="mt-2.5 flex items-center gap-3">
              {repo.language && (
                <div className="flex items-center gap-1.5">
                  <span
                    className="w-2 h-2 rounded-full flex-shrink-0"
                    style={{ backgroundColor: LANG_COLORS[repo.language] ?? '#888' }}
                  />
                  <span className="text-muted text-[11px] font-mono">{repo.language}</span>
                </div>
              )}
              <span className="text-muted text-[11px] font-mono ml-auto">
                {formatDate(repo.updated_at)}
              </span>
            </div>
          </a>
        ))}
      </div>
    </div>
  )
}

function formatStars(n: number): string {
  if (n >= 1000) return `${(n / 1000).toFixed(1)}k`
  return String(n)
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
}