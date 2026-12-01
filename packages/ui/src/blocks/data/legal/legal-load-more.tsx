import { Button } from '@tc96/ui/button'

export function LegalLoadMore({
  error,
  errorLabel,
  hasMore,
  label,
  loading,
  onLoadMore,
}: Readonly<{
  error: boolean
  errorLabel: string
  hasMore: boolean
  label: string
  loading: boolean
  onLoadMore: () => void
}>) {
  if (!hasMore && !error) return null
  return (
    <div
      className="flex flex-col items-center gap-2"
      data-slot="legal-load-more"
    >
      {error ? (
        <p className="text-destructive-foreground text-sm" role="alert">
          {errorLabel}
        </p>
      ) : null}
      {hasMore || error ? (
        <Button
          disabled={loading}
          onClick={onLoadMore}
          size="sm"
          type="button"
          variant="outline"
        >
          {label}
        </Button>
      ) : null}
    </div>
  )
}
