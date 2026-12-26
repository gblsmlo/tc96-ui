import { Card } from '@tc96/primitives/card'
import { cn } from '@tc96/utils'
import { type ReactElement, useId } from 'react'
import type { SettingsSectionProps } from '../../core'
import { SettingsSectionTitleIdContext } from './settings-section-context'

/**
 * A divided card of rows. With a `header` it is a `section` named by its `SettingsSectionTitle`; without one it is a plain `div` with no heading and no landmark.
 */
export function SettingsSection({
  children,
  className,
  header,
}: Readonly<SettingsSectionProps>): ReactElement {
  const titleId = `settings-section-title-${useId()}`
  const card = (
    <Card>
      <div
        className="divide-y px-6 py-3 has-[[data-slot=record-group]]:p-0 has-[[data-slot=record-group]]:px-4 has-[[data-slot=settings-collapsed]]:p-0 has-[[data-slot=settings-collapsed]]:px-4 [&_:is([data-slot=table-head],[data-slot=table-cell]):first-child]:ps-0 [&_:is([data-slot=table-head],[data-slot=table-cell]):last-child]:pe-0"
        data-slot="settings-section-rows"
      >
        {children}
      </div>
    </Card>
  )

  if (!header) {
    return (
      <div className={className} data-slot="settings-section">
        {card}
      </div>
    )
  }

  return (
    <section
      aria-labelledby={titleId}
      className={cn('flex flex-col gap-3', className)}
      data-slot="settings-section"
    >
      <SettingsSectionTitleIdContext.Provider value={titleId}>
        {header}
      </SettingsSectionTitleIdContext.Provider>
      {card}
    </section>
  )
}
