import { Button } from '@tc96/ui/button'
import type { LegalRecordAction } from './types'

export function LegalRecordActions({
  actions,
  label,
}: Readonly<{ actions: readonly LegalRecordAction[]; label: string }>) {
  if (actions.length === 0) return null
  return (
    <fieldset
      aria-label={label}
      className="m-0 flex min-w-0 gap-2 border-0 p-0"
      data-slot="legal-record-actions"
    >
      {actions.map((action, index) => (
        <Button
          disabled={action.disabled}
          key={action.id}
          onClick={action.onSelect}
          size="sm"
          type="button"
          variant={
            action.variant === 'destructive'
              ? 'destructive-outline'
              : index === 0
                ? 'outline'
                : 'ghost'
          }
        >
          {action.label}
        </Button>
      ))}
    </fieldset>
  )
}
