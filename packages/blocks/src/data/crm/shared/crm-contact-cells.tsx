import { TextProperty } from '@tc96/patterns/properties/display/text/text-property'

/** The name of a person or a company, with a mark when it is archived. */
export function CrmContactName({
  archived,
  archivedLabel,
  name,
}: Readonly<{ archived: boolean; archivedLabel: string; name: string }>) {
  return (
    <span className="flex min-w-0 items-center gap-2">
      <span className="min-w-0 truncate font-medium">{name}</span>
      {archived ? (
        <span className="shrink-0 text-muted-foreground">{archivedLabel}</span>
      ) : null}
    </span>
  )
}

/** One text of a person or a company, or `fallback`; with `copyLabel` a button copies it. */
export function CrmContactText({
  ariaLabel,
  copyLabel,
  fallback,
  value,
}: Readonly<{
  ariaLabel: string
  copyLabel?: string
  fallback: string
  value: string | null
}>) {
  return (
    <TextProperty
      ariaLabel={ariaLabel}
      copyable={copyLabel !== undefined}
      labels={{ copy: copyLabel, fallback }}
      value={value}
      variant="plain"
    />
  )
}
