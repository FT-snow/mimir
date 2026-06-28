"use client"

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <div className="min-h-screen bg-bg-primary flex items-center justify-center">
      <div className="text-center max-w-md">
        <h1 className="font-serif text-xl text-text-primary mb-2">Something went wrong</h1>
        <p className="text-sm text-text-muted mb-6">An unexpected error occurred. Try refreshing the page.</p>
        <button
          onClick={() => reset()}
          className="text-xs uppercase tracking-widest px-4 py-2 border border-border text-text-muted hover:text-text-primary transition-all"
        >
          Try again
        </button>
      </div>
    </div>
  )
}
