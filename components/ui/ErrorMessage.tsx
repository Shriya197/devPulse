
type ErrorMessageProps = {
  error: Error | null
  retry?: () => void
}

export function ErrorMessage({ error, retry }: ErrorMessageProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-4 py-16 px-6 text-center">
      {/* Icon */}
      <div className="w-12 h-12 rounded-full bg-red-500/10 border border-red-500/20 flex items-center justify-center">
        <span className="text-red-400 text-xl">!</span>
      </div>

      {/* Message */}
      <div className="space-y-1">
        <p className="text-zinc-200 font-mono text-sm font-medium">
          Something went wrong
        </p>
        {error?.message && (
          <p className="text-secondary text-xs font-mono max-w-xs">
            {error.message}
          </p>
        )}
      </div>

      {/* Retry button — calls refetch() from TanStack Query */}
      {retry && (
        <button
          onClick={retry}
          className="
            mt-2 px-4 py-2 text-xs font-mono tracking-widest uppercase
            border border-border-strongtext-secondary
            hover:border-amber-400/50 hover:text-accent
            transition-colors duration-200 rounded-sm
          "
        >
          Try again
        </button>
      )}
    </div>
  )
}