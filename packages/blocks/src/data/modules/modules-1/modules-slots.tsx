import type { CollectionSlotProps } from '@tc96/patterns/collection/parts'
import { Input } from '@tc96/primitives/input'
import type { modules1Definition } from './modules-1-definition'
import type { ModulePartsOptions } from './types'

/** The search field of the toolbar, drawn only when `options.search` is set: it shows that text and reports the `search` event on every keystroke. */
export function ModuleSearch({
  options,
  report,
  texts,
}: CollectionSlotProps<typeof modules1Definition, ModulePartsOptions>) {
  if (options.search === undefined) return null
  return (
    <Input
      aria-label={texts.search}
      className="w-40 max-w-64 sm:w-64"
      data-slot="module-search"
      onChange={(event) =>
        report({ event: 'search', payload: event.target.value, type: 'event' })
      }
      placeholder={texts.search}
      type="search"
      value={options.search}
    />
  )
}
