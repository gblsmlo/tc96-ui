import { Skeleton } from '@tc96/primitives/skeleton'
import { Text } from '@tc96/primitives/text'

/** The title of the record, with a skeleton while it loads. */
export function RecordSingleTitle({
  loadingLabel,
  pending,
  title,
}: Readonly<{ loadingLabel: string; pending: boolean; title?: string }>) {
  return pending ? (
    <output aria-busy="true" aria-label={loadingLabel}>
      <Skeleton className="h-8 w-2/3" />
    </output>
  ) : (
    <Text
      family="heading"
      render={<h1>{title}</h1>}
      size="2xl"
      tracking="tight"
      weight="semibold"
    />
  )
}
