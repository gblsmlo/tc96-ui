import { Text } from '@tc96/ui/web'
import { formatCents } from '../../domain/format.ts'
import type { Cents } from '../../domain/types.ts'

/** A negative balance says so in words, beside the sign and the color. */
export function Amount({
  cents,
  size,
}: Readonly<{ cents: Cents; size: '2xl' | 'base' }>) {
  const negative = cents < 0
  return (
    <>
      <Text
        className="tabular-nums"
        foreground={negative ? 'destructive' : 'base'}
        render={<p />}
        size={size}
        weight="semibold"
      >
        {formatCents(cents)}
      </Text>
      {negative ? (
        <Text foreground="destructive" render={<p />} size="xs">
          Negativo
        </Text>
      ) : null}
    </>
  )
}
