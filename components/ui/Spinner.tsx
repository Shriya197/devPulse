

type SpinnerProps = {
  size?: 'sm' | 'md' | 'lg'
  label?: string
}

const sizeMap = {
  sm: 'h-4 w-4 border-2',
  md: 'h-8 w-8 border-2',
  lg: 'h-12 w-12 border-[3px]',
}

export function Spinner({ size = 'md', label = 'Loading...' }: SpinnerProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-3" role="status" aria-label={label}>
      <div
        className={`
          ${sizeMap[size]}
          rounded-full
          border-border animate-spin
        `}
        style={{ borderTopColor: 'var(--accent)' }}
      />
      {size === 'lg' && (
        <p className="text-xs tracking-[0.2em] uppercase text-secondary font-mono">{label}</p>
      )}
    </div>
  )
}