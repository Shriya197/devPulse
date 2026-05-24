
import Link from 'next/link'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-base text-primary flex flex-col items-center justify-center px-4">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Mono:wght@300;400;500&display=swap');
      `}</style>

      {/* Ambient background glow */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-accent/[0.03] rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-lg w-full text-center">
        {/* Logo / wordmark */}
        <div className="inline-flex items-center gap-2 mb-8">
          <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
          <span className="text-accent text-xs tracking-[0.3em] uppercase font-mono">DevPulse</span>
        </div>

        <h1
          className="text-5xl font-extrabold text-primary leading-[1.1] mb-4"
          style={{ fontFamily: "'Syne', sans-serif" }}
        >
          Your developer
          <br />
          <span className="text-secondary">feed, unified.</span>
        </h1>

        <p className="text-secondary text-sm leading-relaxed mb-12 max-w-sm mx-auto">
          Explore GitHub profiles, browse Hacker News — all in one place.
        </p>

        {/* Navigation cards */}
        <div className="grid grid-cols-2 gap-3">
          <NavCard
            href="/github"
            icon="⌥"
            title="GitHub Explorer"
            description="Search profiles & repos"
            accent="amber"
          />
          <NavCard
            href="/news"
            icon="◈"
            title="HN Feed"
            description="Front page stories"
            accent="zinc"
          />
        </div>

      </div>
    </div>
  )
}

function NavCard({
  href,
  icon,
  title,
  description,
  accent,
}: {
  href: string
  icon: string
  title: string
  description: string
  accent: 'amber' | 'zinc'
}) {
  return (
    <Link
      href={href}
      className="
        group relative overflow-hidden
        border border-border rounded-lg
        bg-surface/40 hover:bg-surface
        hover:border-border-strong
        p-5 text-left
        transition-all duration-200
      "
      style={{ fontFamily: "'DM Mono', monospace" }}
    >
      <div className={`text-2xl mb-3 ${accent === 'amber' ? 'text-accent' : 'text-secondary'}`}>
        {icon}
      </div>
      <p className="text-zinc-200 text-sm font-medium mb-0.5" style={{ fontFamily: "'Syne', sans-serif" }}>
        {title}
      </p>
      <p className="text-muted text-xs">{description}</p>

      {/* Hover arrow */}
      <span className="
        absolute bottom-4 right-4
        text-muted text-xs
        group-hover:text-accent group-hover:translate-x-0.5
        transition-all duration-200
      ">→</span>
    </Link>
  )
}
