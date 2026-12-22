import { DownloadSimpleIcon } from '@phosphor-icons/react'
import { Button } from '@tc96/primitives/button'
import { Input } from '@tc96/primitives/input'
import type { CollectionSlotProps } from '@tc96/patterns/collection/parts'
import { ToolbarButton } from '@tc96/primitives/toolbar'
import type { marketing1Definition } from './marketing-1-definition'
import type { MarketingPartsOptions } from './types'

type MarketingSlotProps = CollectionSlotProps<
  typeof marketing1Definition,
  MarketingPartsOptions
>

/** The search field of the toolbar, drawn only when `options.search` is set: it shows that text and reports the `search` event on every keystroke. */
export function MarketingSearch({
  options,
  report,
  texts,
}: MarketingSlotProps) {
  if (options.search === undefined) return null
  return (
    <Input
      aria-label={texts.search}
      className="w-40 max-w-64 sm:w-64"
      data-slot="marketing-search"
      onChange={(event) =>
        report({ event: 'search', payload: event.target.value, type: 'event' })
      }
      placeholder={texts.search}
      type="search"
      value={options.search}
    />
  )
}

/** Exportar at the end of the toolbar: reports the `export` event. */
export function MarketingExportButton({ report, texts }: MarketingSlotProps) {
  return (
    <ToolbarButton
      onClick={() => report({ event: 'export', payload: null, type: 'event' })}
      render={<Button type="button" variant="outline" />}
    >
      <DownloadSimpleIcon aria-hidden="true" />
      {texts.export}
    </ToolbarButton>
  )
}
